import React, { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';
import { startOfDay, startOfMonth, startOfYear } from 'date-fns';

function Dashboard() {
  const [ledgerView, setLedgerView] = useState('farm');
  const [seasonStart, setSeasonStart] = useState('');
  const [seasonEnd, setSeasonEnd] = useState('');
  
  const allTransactions = useLiveQuery(() => db.transactions.filter(t => !t.isDeleted).toArray()) || [];
  const transactions = allTransactions.filter(t => (t.ledgerType || 'farm') === ledgerView);

  const now = new Date();
  const startDay = startOfDay(now);
  const startMonth = startOfMonth(now);
  const startYear = startOfYear(now);

  const calculateSummary = (txns) => {
    return txns.reduce((acc, t) => {
      if (t.type === 'income') acc.income += t.amount;
      if (t.type === 'expense') acc.expense += t.amount;
      return acc;
    }, { income: 0, expense: 0 });
  };

  const todayTxns = transactions.filter(t => new Date(t.date) >= startDay);
  const monthTxns = transactions.filter(t => new Date(t.date) >= startMonth);
  const yearTxns = transactions.filter(t => new Date(t.date) >= startYear);

  let seasonTxns = [];
  if (seasonStart && seasonEnd) {
    const sDate = new Date(seasonStart);
    const eDate = new Date(seasonEnd);
    eDate.setHours(23, 59, 59, 999);
    seasonTxns = transactions.filter(t => {
      const d = new Date(t.date);
      return d >= sDate && d <= eDate;
    });
  }

  const today = calculateSummary(todayTxns);
  const month = calculateSummary(monthTxns);
  const year = calculateSummary(yearTxns);
  const lifetime = calculateSummary(transactions);
  const season = calculateSummary(seasonTxns);

  const SummaryCard = ({ title, data }) => {
    const profit = data.income - data.expense;
    return (
      <div className="card">
        <h3>{title}</h3>
        <hr style={{ margin: '15px 0', borderColor: 'var(--border)' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div>
            <div className="text-muted">Income</div>
            <div className="summary-amount text-success">₹{data.income}</div>
          </div>
          <div>
            <div className="text-muted">Expense</div>
            <div className="summary-amount text-danger">₹{data.expense}</div>
          </div>
          <div>
            <div className="text-muted">Profit</div>
            <div className={`summary-amount ${profit >= 0 ? 'text-success' : 'text-danger'}`}>
              ₹{profit}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      <div className="header">
        <h1>Dashboard</h1>
        <div style={{ display: 'flex', gap: '10px', background: 'var(--surface)', padding: '5px', borderRadius: '12px', border: '1px solid var(--border)' }}>
          <button 
            onClick={() => setLedgerView('farm')}
            style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: ledgerView === 'farm' ? 'var(--primary)' : 'transparent', color: ledgerView === 'farm' ? 'white' : 'var(--text-main)', cursor: 'pointer', fontWeight: 600 }}
          >
            🌾 Farm
          </button>
          <button 
            onClick={() => setLedgerView('family')}
            style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: ledgerView === 'family' ? 'var(--primary)' : 'transparent', color: ledgerView === 'family' ? 'white' : 'var(--text-main)', cursor: 'pointer', fontWeight: 600 }}
          >
            🏠 Family
          </button>
        </div>
      </div>
      <div className="grid-3">
        <SummaryCard title="Today" data={today} />
        <SummaryCard title="This Month" data={month} />
        <SummaryCard title="This Year" data={year} />
        <SummaryCard title="Lifetime" data={lifetime} />
      </div>

      {ledgerView === 'farm' && (
        <div style={{ marginTop: '40px' }}>
          <h2>🌾 Crop Season Analysis</h2>
          <p className="text-muted" style={{ marginBottom: '20px' }}>Select a custom date range to analyze profit for a specific crop season.</p>
          <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '200px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Season Start</label>
              <input type="date" value={seasonStart} onChange={e => setSeasonStart(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg-color)', color: 'var(--text-main)' }} />
            </div>
            <div style={{ flex: 1, minWidth: '200px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Season End</label>
              <input type="date" value={seasonEnd} onChange={e => setSeasonEnd(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg-color)', color: 'var(--text-main)' }} />
            </div>
          </div>
          {seasonStart && seasonEnd ? (
            <SummaryCard title={`Season Profit (${seasonStart} to ${seasonEnd})`} data={season} />
          ) : (
            <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
              <p className="text-muted">Please select a Start and End date to view season analytics.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
