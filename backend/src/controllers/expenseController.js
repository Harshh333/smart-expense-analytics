const Expense = require('../models/Expense');
const asyncHandler = require('../middleware/asyncHandler');

/**
 * @desc    Get all expenses (supports filtering, sorting, pagination)
 * @route   GET /api/expenses
 * @access  Public (single-user app)
 *
 * Query params supported:
 *   category   - filter by exact category
 *   startDate  - filter expenses on/after this date (YYYY-MM-DD)
 *   endDate    - filter expenses on/before this date (YYYY-MM-DD)
 *   search     - case-insensitive search on title/notes
 *   sort       - field to sort by, prefix with "-" for descending (default "-date")
 *   page       - page number for pagination (default 1)
 *   limit      - results per page (default 20)
 */
const getExpenses = asyncHandler(async (req, res) => {
  const { category, startDate, endDate, search, sort = '-date', page = 1, limit = 20 } = req.query;

  const query = {};

  if (category) {
    query.category = category;
  }

  if (startDate || endDate) {
    query.date = {};
    if (startDate) query.date.$gte = new Date(startDate);
    if (endDate) query.date.$lte = new Date(endDate);
  }

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { notes: { $regex: search, $options: 'i' } },
    ];
  }

  const pageNum = Math.max(parseInt(page, 10) || 1, 1);
  const limitNum = Math.max(parseInt(limit, 10) || 20, 1);
  const skip = (pageNum - 1) * limitNum;

  const [expenses, total] = await Promise.all([
    Expense.find(query).sort(sort).skip(skip).limit(limitNum),
    Expense.countDocuments(query),
  ]);

  res.status(200).json({
    success: true,
    count: expenses.length,
    total,
    page: pageNum,
    totalPages: Math.ceil(total / limitNum),
    data: expenses,
  });
});

/**
 * @desc    Get a single expense by id
 * @route   GET /api/expenses/:id
 */
const getExpenseById = asyncHandler(async (req, res) => {
  const expense = await Expense.findById(req.params.id);

  if (!expense) {
    return res.status(404).json({ success: false, error: 'Expense not found' });
  }

  res.status(200).json({ success: true, data: expense });
});

/**
 * @desc    Create a new expense
 * @route   POST /api/expenses
 */
const createExpense = asyncHandler(async (req, res) => {
  const expense = await Expense.create(req.body);
  res.status(201).json({ success: true, data: expense });
});

/**
 * @desc    Update an existing expense
 * @route   PUT /api/expenses/:id
 */
const updateExpense = asyncHandler(async (req, res) => {
  const expense = await Expense.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!expense) {
    return res.status(404).json({ success: false, error: 'Expense not found' });
  }

  res.status(200).json({ success: true, data: expense });
});

/**
 * @desc    Delete an expense
 * @route   DELETE /api/expenses/:id
 */
const deleteExpense = asyncHandler(async (req, res) => {
  const expense = await Expense.findByIdAndDelete(req.params.id);

  if (!expense) {
    return res.status(404).json({ success: false, error: 'Expense not found' });
  }

  res.status(200).json({ success: true, data: {}, message: 'Expense deleted successfully' });
});

/**
 * @desc    Delete ALL expenses (used by the "reset data" feature)
 * @route   DELETE /api/expenses
 */
const deleteAllExpenses = asyncHandler(async (req, res) => {
  await Expense.deleteMany({});
  res.status(200).json({ success: true, message: 'All expenses deleted successfully' });
});

module.exports = {
  getExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense,
  deleteAllExpenses,
};
