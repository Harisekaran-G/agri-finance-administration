import React, { useState } from 'react';
import { X } from 'lucide-react';
import { db } from '../db';
import { useLiveQuery } from 'dexie-react-hooks';

function QuickAddModal({ onClose }) {
  const categories = useLiveQuery(() => db.categories.toArray()) || [];
  const [amount, setAmount] = useState('');
  const [notes, setNotes] = useState('');
  const [ledgerType, setLedgerType] = useState('farm');

  const handleAdd = async (category) => {
    if (!amount || isNaN(amount)) {
      alert("Please enter a valid amount");
      return;
    }
    
    await db.transactions.add({
      amount: parseFloat(amount),
      type: category.type,
      category: category.name,
      date: new Date().toISOString(),
      notes: notes,
      isDeleted: false,
      ledgerType: ledgerType
    });
    
    setAmount('');
    setNotes('');
    onClose();
  };

  const filteredCategories = categories.filter(c => c.ledgerType === ledgerType);
  const expenses = filteredCategories.filter(c => c.type === 'expense');
  const incomes = filteredCategories.filter(c => c.type === 'income');

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="header">
          <h2>Quick Add Transaction</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-main)' }}>
            <X size={24} />
          </button>
        </div>

        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <button 
            className={`btn ${ledgerType === 'farm' ? 'btn-primary' : ''}`} 
            style={{ flex: 1, backgroundColor: ledgerType === 'farm' ? 'var(--primary)' : 'var(--bg-color)', color: ledgerType === 'farm' ? 'white' : 'var(--text-main)', border: '1px solid var(--border)' }}
            onClick={() => setLedgerType('farm')}
          >
            🌾 Farm
          </button>
          <button 
            className={`btn ${ledgerType === 'family' ? 'btn-primary' : ''}`} 
            style={{ flex: 1, backgroundColor: ledgerType === 'family' ? 'var(--primary)' : 'var(--bg-color)', color: ledgerType === 'family' ? 'white' : 'var(--text-main)', border: '1px solid var(--border)' }}
            onClick={() => setLedgerType('family')}
          >
            🏠 Family
          </button>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <input 
            type="number" 
            placeholder="Amount (₹)" 
            value={amount}
            onChange={e => setAmount(e.target.value)}
            style={{ width: '100%', padding: '15px', fontSize: '1.5rem', borderRadius: '12px', border: '1px solid var(--border)', background: 'var(--bg-color)', color: 'var(--text-main)' }}
          />
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <input 
            type="text" 
            placeholder="Optional Notes" 
            value={notes}
            onChange={e => setNotes(e.target.value)}
            style={{ width: '100%', padding: '15px', fontSize: '1rem', borderRadius: '12px', border: '1px solid var(--border)', background: 'var(--bg-color)', color: 'var(--text-main)' }}
          />
        </div>

        <h3 className="text-danger">Expenses</h3>
        <div className="category-grid">
          {expenses.map(c => (
            <button key={c.id} className="category-btn expense" onClick={() => handleAdd(c)}>
              <span>{c.name}</span>
            </button>
          ))}
        </div>

        <h3 className="text-success" style={{ marginTop: '30px' }}>Income</h3>
        <div className="category-grid">
          {incomes.map(c => (
            <button key={c.id} className="category-btn" onClick={() => handleAdd(c)}>
              <span>{c.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default QuickAddModal;
