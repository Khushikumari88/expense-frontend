import React, { useState } from 'react';
import axios from 'axios';

function AddExpense() {
  const [expense, setExpense] = useState({
    title: '',
    amount: '',
    category: '',
    date: '',
    description: ''
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setExpense({ ...expense, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/api/expenses', expense);
      setMessage('✅ Expense added successfully!');
      setExpense({ title: '', amount: '', category: '', date: '', description: '' });
    } catch (error) {
      setMessage('❌ Error adding expense!');
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', padding: '30px',
      backgroundColor: '#fff', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
      <h2 style={{ marginBottom: '20px', color: '#2c3e50' }}>Add New Expense</h2>
      {message && <p style={{ color: message.includes('✅') ? 'green' : 'red' }}>{message}</p>}
      <div>
        <input name="title" placeholder="Title" value={expense.title}
          onChange={handleChange} style={inputStyle} />
        <input name="amount" type="number" placeholder="Amount" value={expense.amount}
          onChange={handleChange} style={inputStyle} />
        <select name="category" value={expense.category}
          onChange={handleChange} style={inputStyle}>
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Shopping">Shopping</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Health">Health</option>
          <option value="Other">Other</option>
        </select>
        <input name="date" type="date" value={expense.date}
          onChange={handleChange} style={inputStyle} />
        <input name="description" placeholder="Description (optional)" value={expense.description}
          onChange={handleChange} style={inputStyle} />
        <button onClick={handleSubmit} style={buttonStyle}>Add Expense</button>
      </div>
    </div>
  );
}

const inputStyle = {
  width: '100%', padding: '10px', marginBottom: '15px',
  borderRadius: '5px', border: '1px solid #ddd', fontSize: '14px',
  boxSizing: 'border-box'
};

const buttonStyle = {
  width: '100%', padding: '12px', backgroundColor: '#2c3e50',
  color: '#fff', border: 'none', borderRadius: '5px',
  fontSize: '16px', cursor: 'pointer'
};

export default AddExpense;