import React, { useEffect, useState, useCallback } from 'react';
import FilterBar from '../components/FilterBar';
import ExpenseTable from '../components/ExpenseTable';
import Pagination from '../components/Pagination';
import Spinner from '../components/Spinner';
import { fetchExpenses } from '../services/expenseService';
import { useAppContext } from '../context/AppContext';
import './ExpenseList.css';

const initialFilters = { search: '', category: '', startDate: '', endDate: '' };

const ExpenseList = () => {
  const { triggerRefresh } = useAppContext();
  const [filters, setFilters] = useState(initialFilters);
  const [page, setPage] = useState(1);
  const [expenses, setExpenses] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadExpenses = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchExpenses({
        ...filters,
        page,
        limit: 15,
        sort: '-date',
      });
      setExpenses(result.data);
      setTotalPages(result.totalPages);
      setTotal(result.total);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    loadExpenses();
  }, [loadExpenses]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const handleReset = () => {
    setFilters(initialFilters);
    setPage(1);
  };

  const handleChanged = () => {
    loadExpenses();
    triggerRefresh(); // so dashboard reflects the change next time it's visited
  };

  return (
    <div className="expense-list-page">
      <header className="page-header">
        <div>
          <h1>All Entries</h1>
          <p className="page-subtitle">
            {loading ? 'Loading…' : `${total} entr${total === 1 ? 'y' : 'ies'} found`}
          </p>
        </div>
      </header>

      <FilterBar filters={filters} onChange={handleFilterChange} onReset={handleReset} />

      {loading ? (
        <Spinner label="Loading entries…" />
      ) : error ? (
        <div className="dashboard-error">Couldn't load entries: {error}</div>
      ) : (
        <>
          <ExpenseTable expenses={expenses} onChanged={handleChanged} />
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  );
};

export default ExpenseList;
