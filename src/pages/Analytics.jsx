import React, { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

const COLORS = ['#22c55e', '#ef4444', '#3b82f6', '#f59e0b', '#8b5cf6'];

function Analytics() {
  const [ledgerView, setLedgerView] = useState('farm');
  const allTransactions = useLiveQuery(() => db.transactions.filter(t => !t.isDeleted).toArray()) || [];
  const transactions = allTransactions.filter(t => (t.ledgerType || 'farm') === ledgerView);

  const income = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

  const pieData = [
    { name: 'Income', value: income },
    { name: 'Expense', value: expense }
  ];

  const categoryMap = {};
  transactions.forEach(t => {
    if (!categoryMap[t.category]) categoryMap[t.category] = 0;
    categoryMap[t.category] += t.amount;
  });

  const barData = Object.keys(categoryMap).map(k => ({
    name: k,
    amount: categoryMap[k]
  })).sort((a,b) => b.amount - a.amount).slice(0, 5);

  return (
    <div>
      <div className="header">
        <h1>Analytics</h1>
        <div style={{ display: 'flex', gap: '5px', background: 'var(--surface)', padding: '5px', borderRadius: '12px', border: '1px solid var(--border)' }}>
          <button 
            onClick={() => setLedgerView('farm')}
            style={{ padding: '6px 12px', borderRadius: '8px', border: 'none', background: ledgerView === 'farm' ? 'var(--primary)' : 'transparent', color: ledgerView === 'farm' ? 'white' : 'var(--text-main)', cursor: 'pointer', fontWeight: 600 }}
          >
            🌾 Farm
          </button>
          <button 
            onClick={() => setLedgerView('family')}
            style={{ padding: '6px 12px', borderRadius: '8px', border: 'none', background: ledgerView === 'family' ? 'var(--primary)' : 'transparent', color: ledgerView === 'family' ? 'white' : 'var(--text-main)', cursor: 'pointer', fontWeight: 600 }}
          >
            🏠 Family
          </button>
        </div>
      </div>

      <div className="grid-3">
        <div className="card">
          <h3>Income vs Expense</h3>
          <div style={{ height: 300, marginTop: 20 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? 'var(--primary)' : 'var(--danger)'} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card" style={{ gridColumn: 'span 2' }}>
          <h3>Top Categories</h3>
          <div style={{ height: 300, marginTop: 20 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="name" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" />
                <Tooltip cursor={{ fill: 'rgba(0,0,0,0.1)' }} />
                <Bar dataKey="amount" fill="var(--primary)" radius={[4, 4, 0, 0]}>
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
