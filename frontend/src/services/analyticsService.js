import api from './api';

export const fetchSummary = async () => {
  const { data } = await api.get('/analytics/summary');
  return data.data;
};

export const fetchByCategory = async (params = {}) => {
  const { data } = await api.get('/analytics/by-category', { params });
  return data.data;
};

export const fetchMonthlyTrend = async (months = 6) => {
  const { data } = await api.get('/analytics/monthly-trend', { params: { months } });
  return data.data;
};

export const fetchByDayOfWeek = async () => {
  const { data } = await api.get('/analytics/by-day-of-week');
  return data.data;
};

export const fetchTopExpenses = async (limit = 5) => {
  const { data } = await api.get('/analytics/top-expenses', { params: { limit } });
  return data.data;
};

export const fetchCategories = async () => {
  const { data } = await api.get('/categories');
  return data.data; // { categories, paymentMethods }
};
