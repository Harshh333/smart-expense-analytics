import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ExpenseForm from '../components/ExpenseForm';
import Spinner from '../components/Spinner';
import { fetchExpenseById, updateExpense } from '../services/expenseService';
import { useAppContext } from '../context/AppContext';
import './FormPage.css';

const EditExpense = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast, triggerRefresh } = useAppContext();
  const [expense, setExpense] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await fetchExpenseById(id);
        setExpense(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    try {
      await updateExpense(id, payload);
      showToast('Expense updated successfully', 'success');
      triggerRefresh();
      navigate('/expenses');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Spinner label="Loading entry…" />;
  if (error) return <div className="dashboard-error">Couldn't load this entry: {error}</div>;

  return (
    <div className="form-page">
      <header className="page-header">
        <div>
          <h1>Edit Entry</h1>
          <p className="page-subtitle">Update the details for this expense.</p>
        </div>
      </header>
      <div className="card form-card">
        <ExpenseForm
          initialData={expense}
          onSubmit={handleSubmit}
          submitting={submitting}
          submitLabel="Save Changes"
        />
      </div>
    </div>
  );
};

export default EditExpense;
