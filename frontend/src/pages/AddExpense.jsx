import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ExpenseForm from '../components/ExpenseForm';
import { createExpense } from '../services/expenseService';
import { useAppContext } from '../context/AppContext';
import './FormPage.css';

const AddExpense = () => {
  const navigate = useNavigate();
  const { showToast, triggerRefresh } = useAppContext();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    try {
      await createExpense(payload);
      showToast('Expense added successfully', 'success');
      triggerRefresh();
      navigate('/expenses');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-page">
      <header className="page-header">
        <div>
          <h1>New Entry</h1>
          <p className="page-subtitle">Log an expense to keep your ledger accurate.</p>
        </div>
      </header>
      <div className="card form-card">
        <ExpenseForm onSubmit={handleSubmit} submitting={submitting} submitLabel="Add Expense" />
      </div>
    </div>
  );
};

export default AddExpense;
