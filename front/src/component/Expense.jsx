import React from 'react';
import './Expense.css';

const Expense = ({ expenses=[], onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getCategoryColor = (category) => {
    const colors = {
      Food: '#28a745',
      Travel: '#007bff',
      Bills: '#dc3545',
      Shopping: '#ffc107',
      Other: '#6c757d'
    };
    return colors[category] || '#6c757d';
  };

  if (expenses.length === 0) {
    return (
      <div className="no-expenses">
        <p>No expenses found. Add your first expense!</p>
      </div>
    );
  }

  return (
    <div className="expense-list">
      <h2>Expense History</h2>
      <div className="expense-grid">
        {expenses.map((expense) => (
          <div key={expense._id} className="expense-card">
            <div className="expense-header">
              <h3 className="expense-title">{expense.title}</h3>
              <span 
                className="category-badge"
                style={{ backgroundColor: getCategoryColor(expense.category) }}
              >
                {expense.category}
              </span>
            </div>
            
            <div className="expense-details">
              <div className="expense-amount">
                <span className="label">Amount:</span>
                <span className="value">${expense.amount.toFixed(2)}</span>
              </div>
              <div className="expense-date">
                <span className="label">Date:</span>
                <span className="value">{formatDate(expense.date)}</span>
              </div>
            </div>

            <div className="expense-actions">
              <button 
                onClick={() => onEdit(expense)}
                className="btn-edit"
              >
                Edit
              </button>
              <button 
                onClick={() => onDelete(expense._id)}
                className="btn-delete"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Expense;