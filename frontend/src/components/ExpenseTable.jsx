import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { formatCurrency, formatDate, truncate } from '../utils/formatters';
import { useAppContext } from '../context/AppContext';
import { deleteExpense } from '../services/expenseService';
import ConfirmModal from './ConfirmModal';
import './ExpenseTable.css';

const ExpenseTable = ({ expenses, onChanged }) => {
  const navigate = useNavigate();
  const { showToast } = useAppContext();
  const [pendingDeleteId, setPendingDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const handleConfirmDelete = async () => {
    if (!pendingDeleteId) return;
    setDeleting(true);
    try {
      await deleteExpense(pendingDeleteId);
      showToast('Entry deleted', 'success');
      setPendingDeleteId(null);
      onChanged?.();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setDeleting(false);
    }
  };

  if (!expenses || expenses.length === 0) {
    return (
      <div className="table-empty">
        <p>No entries match your filters yet.</p>
        <button className="btn-primary" onClick={() => navigate('/add')}>
          Add your first entry
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="expense-table-wrap">
        <table className="expense-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Payment</th>
              <th>Date</th>
              <th className="col-amount">Amount</th>
              <th className="col-actions"></th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((exp) => (
              <tr key={exp._id}>
                <td>
                  <span className="expense-title">{exp.title}</span>
                  {exp.isRecurring && <span className="badge-recurring">recurring</span>}
                  {exp.notes && <div className="expense-notes">{truncate(exp.notes, 60)}</div>}
                </td>
                <td>
                  <span className="category-pill">{exp.category}</span>
                </td>
                <td className="text-muted">{exp.paymentMethod}</td>
                <td className="text-muted">{formatDate(exp.date)}</td>
                <td className="col-amount mono">{formatCurrency(exp.amount)}</td>
                <td className="col-actions">
                  <button
                    className="icon-btn"
                    title="Edit"
                    onClick={() => navigate(`/edit/${exp._id}`)}
                  >
                    ✎
                  </button>
                  <button
                    className="icon-btn icon-btn-danger"
                    title="Delete"
                    onClick={() => setPendingDeleteId(exp._id)}
                  >
                    🗑
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmModal
        open={Boolean(pendingDeleteId)}
        title="Delete this entry?"
        message="This will permanently remove the expense entry. This action cannot be undone."
        confirmLabel={deleting ? 'Deleting…' : 'Delete'}
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDeleteId(null)}
      />
    </>
  );
};

export default ExpenseTable;
