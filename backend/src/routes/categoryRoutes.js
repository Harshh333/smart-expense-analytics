const express = require('express');
const router = express.Router();
const { CATEGORIES, PAYMENT_METHODS } = require('../config/categories');

/**
 * @desc    Get the list of valid categories and payment methods
 * @route   GET /api/categories
 * This keeps the frontend dropdowns in sync with backend validation
 * without hardcoding the list in two places.
 */
router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    data: { categories: CATEGORIES, paymentMethods: PAYMENT_METHODS },
  });
});

module.exports = router;
