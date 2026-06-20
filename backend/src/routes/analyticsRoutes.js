const express = require('express');
const router = express.Router();
const {
  getSummary,
  getByCategory,
  getMonthlyTrend,
  getByDayOfWeek,
  getTopExpenses,
} = require('../controllers/analyticsController');

router.get('/summary', getSummary);
router.get('/by-category', getByCategory);
router.get('/monthly-trend', getMonthlyTrend);
router.get('/by-day-of-week', getByDayOfWeek);
router.get('/top-expenses', getTopExpenses);

module.exports = router;
