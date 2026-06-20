/**
 * Centralized list of allowed expense categories.
 * Used in the Mongoose schema (validation) and shared with the frontend
 * via the /api/categories endpoint so both stay in sync.
 */
const CATEGORIES = [
  'Food & Dining',
  'Transportation',
  'Housing & Rent',
  'Utilities',
  'Groceries',
  'Healthcare',
  'Entertainment',
  'Shopping',
  'Education',
  'Travel',
  'Insurance',
  'Investments',
  'Personal Care',
  'Subscriptions',
  'Gifts & Donations',
  'Other',
];

const PAYMENT_METHODS = [
  'Cash',
  'Credit Card',
  'Debit Card',
  'UPI',
  'Net Banking',
  'Wallet',
  'Other',
];

module.exports = { CATEGORIES, PAYMENT_METHODS };
