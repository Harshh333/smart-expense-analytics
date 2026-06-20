import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { toInputDate } from '../utils/formatters';
import './ExpenseForm.css';

const emptyForm = {
  title: '',
  amount: '',
  category: '',
  paymentMethod: 'Cash',
  date: toInputDate(new Date()),
  notes: '',
  isRecurring: false,
};

/**
 * Shared form for both creating a new expense and editing an existing one.
 * @param {Object} initialData - existing expense data (for edit mode)
 * @param {Function} onSubmit - called with the cleaned form payload
 * @param {Boolean} submitting - disables the submit button while a request is in flight
 * @param {String} submitLabel - text on the submit button
 */
const ExpenseForm = ({ initialData = null, onSubmit, submitting = false, submitLabel = 'Save Entry' }) => {
  const { categories, paymentMethods } = useAppContext();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title || '',
        amount: initialData.amount ?? '',
        category: initialData.category || '',
        paymentMethod: initialData.paymentMethod || 'Cash',
        date: toInputDate(initialData.date) || toInputDate(new Date()),
        notes: initialData.notes || '',
        isRecurring: Boolean(initialData.isRecurring),
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = 'Title is required';
    if (!form.amount || Number(form.amount) <= 0) newErrors.amount = 'Enter an amount greater than 0';
    if (!form.category) newErrors.category = 'Pick a category';
    if (!form.date) newErrors.date = 'Pick a date';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...form,
      amount: Number(form.amount),
    });
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          placeholder="e.g. Lunch at cafe"
          value={form.title}
          onChange={handleChange}
          maxLength={100}
        />
        {errors.title && <span className="form-error">{errors.title}</span>}
      </div>

      <div className="form-row-group">
        <div className="form-row">
          <label htmlFor="amount">Amount (₹)</label>
          <input
            id="amount"
            name="amount"
            type="number"
            step="0.01"
            min="0.01"
            placeholder="0.00"
            value={form.amount}
            onChange={handleChange}
            className="mono"
          />
          {errors.amount && <span className="form-error">{errors.amount}</span>}
        </div>

        <div className="form-row">
          <label htmlFor="date">Date</label>
          <input id="date" name="date" type="date" value={form.date} onChange={handleChange} />
          {errors.date && <span className="form-error">{errors.date}</span>}
        </div>
      </div>

      <div className="form-row-group">
        <div className="form-row">
          <label htmlFor="category">Category</label>
          <select id="category" name="category" value={form.category} onChange={handleChange}>
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && <span className="form-error">{errors.category}</span>}
        </div>

        <div className="form-row">
          <label htmlFor="paymentMethod">Payment Method</label>
          <select
            id="paymentMethod"
            name="paymentMethod"
            value={form.paymentMethod}
            onChange={handleChange}
          >
            {paymentMethods.map((pm) => (
              <option key={pm} value={pm}>
                {pm}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-row">
        <label htmlFor="notes">Notes (optional)</label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          placeholder="Any extra detail you want to remember..."
          value={form.notes}
          onChange={handleChange}
          maxLength={500}
        />
      </div>

      <label className="form-checkbox-row">
        <input
          type="checkbox"
          name="isRecurring"
          checked={form.isRecurring}
          onChange={handleChange}
        />
        <span>This is a recurring expense</span>
      </label>

      <button type="submit" className="btn-primary" disabled={submitting}>
        {submitting ? 'Saving…' : submitLabel}
      </button>
    </form>
  );
};

export default ExpenseForm;
