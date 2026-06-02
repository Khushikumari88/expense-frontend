import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={{
      backgroundColor: '#2c3e50',
      padding: '15px 30px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <h2 style={{ color: '#fff', margin: 0 }}>💰 Expense Tracker</h2>
      <div style={{ display: 'flex', gap: '20px' }}>
        <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontSize: '16px' }}>Dashboard</Link>
        <Link to="/expenses" style={{ color: '#fff', textDecoration: 'none', fontSize: '16px' }}>Expenses</Link>
        <Link to="/add" style={{ color: '#fff', textDecoration: 'none', fontSize: '16px' }}>Add Expense</Link>
      </div>
    </nav>
  );
}

export default Navbar;