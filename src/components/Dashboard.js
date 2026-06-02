import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = ['#2c3e50', '#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6'];

function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [aiInsight, setAiInsight] = useState('');
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/expenses');
      setExpenses(response.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const getCategoryData = () => {
    const categoryMap = {};
    expenses.forEach(exp => {
      categoryMap[exp.category] = (categoryMap[exp.category] || 0) + exp.amount;
    });
    return Object.entries(categoryMap).map(([name, value]) => ({ name, value }));
  };

  const totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const thisMonth = expenses.filter(exp => 
    new Date(exp.date).getMonth() === new Date().getMonth()
  );
  const monthTotal = thisMonth.reduce((sum, exp) => sum + exp.amount, 0);

  const getAiInsight = async () => {
    setLoadingAi(true);
    try {
      const categoryData = getCategoryData();
      const prompt = `I spent total ₹${totalAmount} on expenses. Category wise: ${categoryData.map(c => `${c.name}: ₹${c.value}`).join(', ')}. Give me 3 short smart money saving tips based on this spending pattern. Keep it simple and practical.`;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.REACT_APP_GEMINI_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        }
      );
      const data = await response.json();
      console.log('Gemini response:', data);
      if(data.candidates) {
        setAiInsight(data.candidates[0].content.parts[0].text);
      } else {
        setAiInsight('Error: ' + JSON.stringify(data));
      }
    } catch (error) {
      console.error(error);
      setAiInsight('❌ Error: ' + error.message);
    }
    setLoadingAi(false);
  };

  return (
    <div style={{ padding: '30px' }}>
      <h2 style={{ color: '#2c3e50', marginBottom: '25px' }}>📊 Dashboard</h2>

      {/* Stats Cards */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '30px', flexWrap: 'wrap' }}>
        <div style={cardStyle('#2c3e50')}>
          <p style={{ margin: 0, color: '#fff', opacity: 0.8 }}>Total Expenses</p>
          <h2 style={{ margin: '5px 0', color: '#fff' }}>₹{totalAmount.toFixed(2)}</h2>
        </div>
        <div style={cardStyle('#e74c3c')}>
          <p style={{ margin: 0, color: '#fff', opacity: 0.8 }}>This Month</p>
          <h2 style={{ margin: '5px 0', color: '#fff' }}>₹{monthTotal.toFixed(2)}</h2>
        </div>
        <div style={cardStyle('#3498db')}>
          <p style={{ margin: 0, color: '#fff', opacity: 0.8 }}>Total Transactions</p>
          <h2 style={{ margin: '5px 0', color: '#fff' }}>{expenses.length}</h2>
        </div>
      </div>

      {/* Pie Chart */}
      {getCategoryData().length > 0 && (
        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '10px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)', marginBottom: '30px' }}>
          <h3 style={{ color: '#2c3e50', marginBottom: '15px' }}>Spending by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={getCategoryData()} cx="50%" cy="50%" outerRadius={100}
                dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {getCategoryData().map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `₹${value}`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* AI Insight */}
      <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h3 style={{ color: '#2c3e50', marginBottom: '15px' }}>🤖 AI Spending Insights</h3>
        <button onClick={getAiInsight} disabled={loadingAi} style={{
          backgroundColor: '#2c3e50', color: '#fff', border: 'none',
          padding: '10px 20px', borderRadius: '5px', cursor: 'pointer',
          fontSize: '14px', marginBottom: '15px'
        }}>
          {loadingAi ? '⏳ Analyzing...' : '✨ Get AI Insights'}
        </button>
        {aiInsight && (
          <div style={{ backgroundColor: '#f8f9fa', padding: '15px',
            borderRadius: '8px', whiteSpace: 'pre-wrap', color: '#2c3e50' }}>
            {aiInsight}
          </div>
        )}
      </div>
    </div>
  );
}

const cardStyle = (bg) => ({
  backgroundColor: bg, padding: '20px 25px', borderRadius: '10px',
  minWidth: '180px', flex: 1
});

export default Dashboard;