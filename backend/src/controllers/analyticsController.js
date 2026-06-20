const Expense = require('../models/Expense');
const asyncHandler = require('../middleware/asyncHandler');

/**
 * @desc    Get summary totals: total spent, count, average, this month vs last month
 * @route   GET /api/analytics/summary
 */
const getSummary = asyncHandler(async (req, res) => {
  const now = new Date();
  const startOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);

  const [overall, thisMonthAgg, lastMonthAgg] = await Promise.all([
    Expense.aggregate([
      {
        $group: {
          _id: null,
          totalSpent: { $sum: '$amount' },
          totalCount: { $sum: 1 },
          averageExpense: { $avg: '$amount' },
          maxExpense: { $max: '$amount' },
        },
      },
    ]),
    Expense.aggregate([
      { $match: { date: { $gte: startOfThisMonth } } },
      { $group: { _id: null, total: { $sum: '$amount' }, count: { $sum: 1 } } },
    ]),
    Expense.aggregate([
      { $match: { date: { $gte: startOfLastMonth, $lte: endOfLastMonth } } },
      { $group: { _id: null, total: { $sum: '$amount' }, count: { $sum: 1 } } },
    ]),
  ]);

  const totals = overall[0] || { totalSpent: 0, totalCount: 0, averageExpense: 0, maxExpense: 0 };
  const thisMonth = thisMonthAgg[0] || { total: 0, count: 0 };
  const lastMonth = lastMonthAgg[0] || { total: 0, count: 0 };

  const percentChange =
    lastMonth.total > 0
      ? (((thisMonth.total - lastMonth.total) / lastMonth.total) * 100).toFixed(1)
      : null;

  res.status(200).json({
    success: true,
    data: {
      totalSpent: Math.round(totals.totalSpent * 100) / 100,
      totalCount: totals.totalCount,
      averageExpense: Math.round((totals.averageExpense || 0) * 100) / 100,
      maxExpense: totals.maxExpense || 0,
      thisMonth: { total: thisMonth.total, count: thisMonth.count },
      lastMonth: { total: lastMonth.total, count: lastMonth.count },
      percentChangeFromLastMonth: percentChange === null ? null : Number(percentChange),
    },
  });
});

/**
 * @desc    Get total spend grouped by category (for pie/bar charts)
 * @route   GET /api/analytics/by-category
 * Query params: startDate, endDate (optional range filter)
 */
const getByCategory = asyncHandler(async (req, res) => {
  const { startDate, endDate } = req.query;
  const match = {};
  if (startDate || endDate) {
    match.date = {};
    if (startDate) match.date.$gte = new Date(startDate);
    if (endDate) match.date.$lte = new Date(endDate);
  }

  const result = await Expense.aggregate([
    ...(Object.keys(match).length ? [{ $match: match }] : []),
    {
      $group: {
        _id: '$category',
        total: { $sum: '$amount' },
        count: { $sum: 1 },
      },
    },
    { $sort: { total: -1 } },
    {
      $project: {
        _id: 0,
        category: '$_id',
        total: { $round: ['$total', 2] },
        count: 1,
      },
    },
  ]);

  res.status(200).json({ success: true, data: result });
});

/**
 * @desc    Get monthly spend trend for the last N months (default 6)
 * @route   GET /api/analytics/monthly-trend
 * Query params: months (default 6)
 */
const getMonthlyTrend = asyncHandler(async (req, res) => {
  const months = parseInt(req.query.months, 10) || 6;
  const now = new Date();
  const startDate = new Date(now.getFullYear(), now.getMonth() - (months - 1), 1);

  const result = await Expense.aggregate([
    { $match: { date: { $gte: startDate } } },
    {
      $group: {
        _id: { year: { $year: '$date' }, month: { $month: '$date' } },
        total: { $sum: '$amount' },
        count: { $sum: 1 },
      },
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
    {
      $project: {
        _id: 0,
        year: '$_id.year',
        month: '$_id.month',
        total: { $round: ['$total', 2] },
        count: 1,
      },
    },
  ]);

  // Fill in months with zero expenses so the trend line/chart has no gaps
  const monthNames = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  const filled = [];
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const year = d.getFullYear();
    const month = d.getMonth() + 1;
    const found = result.find((r) => r.year === year && r.month === month);
    filled.push({
      label: `${monthNames[month - 1]} ${year}`,
      year,
      month,
      total: found ? found.total : 0,
      count: found ? found.count : 0,
    });
  }

  res.status(200).json({ success: true, data: filled });
});

/**
 * @desc    Get spend grouped by day of week (helps spot weekend overspending etc.)
 * @route   GET /api/analytics/by-day-of-week
 */
const getByDayOfWeek = asyncHandler(async (req, res) => {
  const result = await Expense.aggregate([
    {
      $group: {
        _id: { $dayOfWeek: '$date' }, // 1 = Sunday ... 7 = Saturday
        total: { $sum: '$amount' },
        count: { $sum: 1 },
      },
    },
  ]);

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const filled = dayNames.map((label, idx) => {
    const found = result.find((r) => r._id === idx + 1);
    return {
      day: label,
      total: found ? Math.round(found.total * 100) / 100 : 0,
      count: found ? found.count : 0,
    };
  });

  res.status(200).json({ success: true, data: filled });
});

/**
 * @desc    Get top N most expensive single transactions
 * @route   GET /api/analytics/top-expenses
 * Query params: limit (default 5)
 */
const getTopExpenses = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit, 10) || 5;
  const result = await Expense.find().sort('-amount').limit(limit);
  res.status(200).json({ success: true, data: result });
});

module.exports = {
  getSummary,
  getByCategory,
  getMonthlyTrend,
  getByDayOfWeek,
  getTopExpenses,
};
