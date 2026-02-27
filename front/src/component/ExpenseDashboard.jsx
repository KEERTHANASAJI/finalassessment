import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ExpenseForm from './ExpenseForm';
import Expense from './Expense';
import './ExpenseDashboard.css';

const ExpenseDashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [editingExpense, setEditingExpense] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);

  const API_URL = 'http://localhost:3000';

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/view`);
      setExpenses(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch expenses');
      console.error('Error fetching expenses:', err);
    } finally {
      setLoading(false);
    }
  };

  const addExpense = async (expenseData) => {
    try {
      const response = await axios.post(`${API_URL}/add`, expenseData);
      console.log('Add response:', response.data);
      await fetchExpenses();
      setShowForm(false);
      setError('');
    } catch (err) {
      setError('Failed to add expense');
      console.error('Error adding expense:', err);
    }
  };

  const updateExpense = async (id, expenseData) => {
    try {
      const response = await axios.put(`${API_URL}/update/${id}`, expenseData);
      console.log('Update response:', response.data);
      await fetchExpenses();
      setEditingExpense(null);
      setShowForm(false);
      setError('');
    } catch (err) {
      setError('Failed to update expense');
      console.error('Error updating expense:', err);
    }
  };

  const deleteExpense = async (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        await axios.delete(`${API_URL}/delete/${id}`);
        console.log('Delete successful');
        await fetchExpenses();
        setError('');
      } catch (err) {
        setError('Failed to delete expense');
        console.error('Error deleting expense:', err);
      }
    }
  };

  const handleSubmit = (formData) => {
    if (editingExpense) {
      updateExpense(editingExpense._id, formData);
    } else {
      addExpense(formData);
    }
  };

  // Filter expenses
  const filteredExpenses = expenses.filter(expense => {
    const matchesSearch = expense.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || expense.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Calculate statistics
  const totalExpenses = filteredExpenses.length;
  const totalAmount = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  const averageAmount = totalExpenses > 0 ? (totalAmount / totalExpenses).toFixed(2) : 0;

  // Get unique categories
  const categories = ['All', ...new Set(expenses.map(exp => exp.category))];

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <h1>💰 Expense Tracker</h1>
        <p>Manage your expenses efficiently</p>
      </div>

      {/* Statistics */}
      <div className="stats-container">
        <div className="stat-box">
          <div className="label">Total Expenses</div>
          <div className="value">{totalExpenses}</div>
        </div>
        <div className="stat-box">
          <div className="label">Total Amount</div>
          <div className="value">${totalAmount.toFixed(2)}</div>
        </div>
        <div className="stat-box">
          <div className="label">Average</div>
          <div className="value">${averageAmount}</div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="action-buttons">
        <button 
          className="btn-action primary"
          onClick={() => {
            setEditingExpense(null);
            setShowForm(!showForm);
          }}
        >
          {showForm ? '− Hide Form' : '+ Add Expense'}
        </button>
        <button className="btn-action" onClick={fetchExpenses}>
          ↻ Refresh
        </button>
      </div>

      {/* Search and Filter */}
      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder="Search expenses..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select 
          className="filter-select"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Error Message */}
      {error && <div className="error-message">⚠️ {error}</div>}
      
      {/* Expense Form */}
      {showForm && (
        <ExpenseForm 
          onSubmit={handleSubmit}
          editingExpense={editingExpense}
          setEditingExpense={setEditingExpense}
        />
      )}

      {/* Expense List */}
      {loading ? (
        <div className="loading">Loading expenses...</div>
      ) : (
        <Expense 
          expenses={filteredExpenses}
          onEdit={(expense) => {
            setEditingExpense(expense);
            setShowForm(true);
          }}
          onDelete={deleteExpense}
        />
      )}
    </div>
  );
};

export default ExpenseDashboard;