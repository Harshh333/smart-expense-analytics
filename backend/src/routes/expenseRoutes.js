const express = require('express');
const router = express.Router();
const {
  getExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense,
  deleteAllExpenses,
} = require('../controllers/expenseController');
const { validate, expenseValidationRules, idValidationRule } = require('../middleware/validators');

router
  .route('/')
  .get(getExpenses)
  .post(expenseValidationRules, validate, createExpense)
  .delete(deleteAllExpenses);

router
  .route('/:id')
  .get(idValidationRule, validate, getExpenseById)
  .put(idValidationRule, expenseValidationRules, validate, updateExpense)
  .delete(idValidationRule, validate, deleteExpense);

module.exports = router;
