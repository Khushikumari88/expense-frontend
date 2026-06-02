import React, { useState, useEffect } from 'react';
import axios from 'axios';

function ExpenseList() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/expenses');
      setExpenses(response.data);
    } catch (error) {
      console.error('Error fetching expenses:', error);
    }
  };

  const deleteExpense = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/expenses/${id}`);
      fetchExpenses();
    } catch (error) {
      console.error('Error deleting expense:', error);
    }
  };

  const totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div style={{ padding: '30px' }}>
      <h2 style={{ color: '#2c3e50', marginBottom: '20px' }}>All Expenses</h2>
      <div style={{ backgroundColor: '#2c3e50', color: '#fff', padding: '15px 20px',
        borderRadius: '10px', marginBottom: '20px', fontSize: '18px' }}>
        💰 Total Spent: ₹{totalAmount.toFixed(2)}
      </div>
      {expenses.length === 0 ? (
        <p style={{ color: '#888' }}>No expenses added yet!</p>
      ) : (
        expenses.map(exp => (
          <div key={exp.id} style={{
            backgroundColor: '#fff', padding: '15px 20px', marginBottom: '10px',
            borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center'
          }}>
            <div>
              <h4 style={{ margin: 0, color: '#2c3e50' }}>{exp.title}</h4>
              <p style={{ margin: '4px 0', color: '#888', fontSize: '13px' }}>
                {exp.category} • {exp.date}
              </p>
              {exp.description && (
                <p style={{ margin: 0, color: '#aaa', fontSize: '12px' }}>{exp.description}</p>
              )}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#e74c3c' }}>
                ₹{exp.amount}
              </span>
              <button onClick={() => deleteExpense(exp.id)} style={{
                backgroundColor: '#e74c3c', color: '#fff', border: 'none',
                padding: '6px 12px', borderRadius: '5px', cursor: 'pointer'
              }}>Delete</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ExpenseList;