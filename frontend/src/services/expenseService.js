import api from './api';

/**
 * Fetch a paginated, filterable list of expenses.
 * @param {Object} params - { category, startDate, endDate, search, sort, page, limit }
 */
export const fetchExpenses = async (params = {}) => {
  const { data } = await api.get('/expenses', { params });
  return data; // { success, count, total, page, totalPages, data }
};

export const fetchExpenseById = async (id) => {
  const { data } = await api.get(`/expenses/${id}`);
  return data.data;
};

export const createExpense = async (payload) => {
  const { data } = await api.post('/expenses', payload);
  return data.data;
};

export const updateExpense = async (id, payload) => {
  const { data } = await api.put(`/expenses/${id}`, payload);
  return data.data;
};

export const deleteExpense = async (id) => {
  const { data } = await api.delete(`/expenses/${id}`);
  return data;
};

export const deleteAllExpenses = async () => {
  const { data } = await api.delete('/expenses');
  return data;
};
