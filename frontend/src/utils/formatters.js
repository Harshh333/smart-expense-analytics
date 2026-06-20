/**
 * Formats a number as currency (Indian Rupee by default).
 * Falls back gracefully if value is not a finite number.
 */
export const formatCurrency = (value, currency = 'INR') => {
  const num = Number(value);
  if (!Number.isFinite(num)) return '—';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(num);
};

/**
 * Formats a number with thousands separators, no currency symbol.
 */
export const formatNumber = (value) => {
  const num = Number(value);
  if (!Number.isFinite(num)) return '—';
  return new Intl.NumberFormat('en-IN').format(num);
};

/**
 * Formats an ISO date string as a readable date, e.g. "21 Jun 2026".
 */
export const formatDate = (dateString) => {
  if (!dateString) return '—';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

/**
 * Formats a Date object as YYYY-MM-DD for <input type="date">.
 */
export const toInputDate = (date) => {
  const d = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(d.getTime())) return '';
  return d.toISOString().split('T')[0];
};

/**
 * Returns a consistent chart color for a category, cycling through
 * the --cat-1..16 CSS variables so colors stay stable across renders.
 */
const CATEGORY_COLOR_VARS = Array.from({ length: 16 }, (_, i) => `--cat-${i + 1}`);

export const getCategoryColor = (categoryName, allCategories = []) => {
  const index = allCategories.indexOf(categoryName);
  const safeIndex = index === -1 ? 0 : index % CATEGORY_COLOR_VARS.length;
  const varName = CATEGORY_COLOR_VARS[safeIndex];
  if (typeof window !== 'undefined') {
    const val = getComputedStyle(document.documentElement).getPropertyValue(varName);
    if (val) return val.trim();
  }
  return '#f2c744';
};

/**
 * Truncates a string to a max length, adding an ellipsis if needed.
 */
export const truncate = (str, maxLen = 40) => {
  if (!str) return '';
  return str.length > maxLen ? `${str.slice(0, maxLen - 1)}…` : str;
};
