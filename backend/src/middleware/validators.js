const { body, param, validationResult } = require('express-validator');
const { CATEGORIES, PAYMENT_METHODS } = require('../config/categories');

/**
 * Runs after the validation chains below and converts any errors
 * into a clean 400 response instead of letting bad data reach the DB.
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: errors.array().map((e) => e.msg).join(', '),
    });
  }
  next();
};

const expenseValidationRules = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ max: 100 })
    .withMessage('Title cannot exceed 100 characters'),

  body('amount')
    .notEmpty()
    .withMessage('Amount is required')
    .isFloat({ gt: 0 })
    .withMessage('Amount must be a number greater than 0'),

  body('category')
    .notEmpty()
    .withMessage('Category is required')
    .isIn(CATEGORIES)
    .withMessage(`Category must be one of: ${CATEGORIES.join(', ')}`),

  body('paymentMethod')
    .optional()
    .isIn(PAYMENT_METHODS)
    .withMessage(`Payment method must be one of: ${PAYMENT_METHODS.join(', ')}`),

  body('date')
    .optional()
    .isISO8601()
    .withMessage('Date must be a valid date (YYYY-MM-DD)'),

  body('notes')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Notes cannot exceed 500 characters'),

  body('isRecurring').optional().isBoolean().withMessage('isRecurring must be true or false'),

  body('tags').optional().isArray().withMessage('Tags must be an array of strings'),
];

const idValidationRule = [
  param('id').isMongoId().withMessage('Invalid expense id'),
];

module.exports = { validate, expenseValidationRules, idValidationRule };
