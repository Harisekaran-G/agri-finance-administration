import React, { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';
import { Trash2, Edit } from 'lucide-react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

function Ledger() {
  const [ledgerView, setLedgerView] = useState('farm');
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [editAmount, setEditAmount] = useState('');
  const [editNotes, setEditNotes] = useState('');

  const allTransactions = useLiveQuery(() => db.transactions.filter(t => !t.isDeleted).reverse().sortBy('date')) || [];
  const transactions = allTransactions.filter(t => (t.ledgerType || 'farm') === ledgerView);

  const handleDelete = async (id) => {
    if(window.confirm('Delete this transaction?')) {
      await db.transactions.update(id, { isDeleted: true });
    }
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Farmer Ledger - All Transactions", 14, 15);
    
    const tableData = transactions.map(t => [
      new Date(t.date).toLocaleDateString(),
      t.category,
      t.type.toUpperCase(),
      `Rs. ${t.amount}`,
      t.notes || '-'
    ]);

    doc.autoTable({
      head: [['Date', 'Category', 'Type', 'Amount', 'Notes']],
      body: tableData,
      startY: 20,
    });

    doc.save("ledger_report.pdf");
  };

  const handleEditClick = (t) => {
    setEditingTransaction(t);
    setEditAmount(t.amount.toString());
    setEditNotes(t.notes || '');
  };

  const handleSaveEdit = async () => {
    if (!editAmount || isNaN(editAmount)) return alert("Invalid amount");
    await db.transactions.update(editingTransaction.id, {
      amount: parseFloat(editAmount),
      notes: editNotes
    });
    setEditingTransaction(null);
  };

  return (
    <div>
      <div className="header">
        <h1>Ledger</h1>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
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
          <button className="btn btn-primary" onClick={exportPDF}>Export PDF</button>
        </div>
      </div>

      <div className="card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Notes</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(t => (
              <tr key={t.id}>
                <td>{new Date(t.date).toLocaleDateString()}</td>
                <td>{t.category}</td>
                <td className={t.type === 'income' ? 'text-success' : 'text-danger'}>
                  {t.type === 'income' ? '+' : '-'}₹{t.amount}
                </td>
                <td>{t.notes || '-'}</td>
                <td>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={() => handleEditClick(t)} style={{ color: 'var(--primary)', background: 'none', border: 'none', cursor: 'pointer' }}>
                      <Edit size={20} />
                    </button>
                    <button onClick={() => handleDelete(t.id)} style={{ color: 'var(--danger)', background: 'none', border: 'none', cursor: 'pointer' }}>
                      <Trash2 size={20} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {transactions.length === 0 && (
              <tr><td colSpan="5" style={{ textAlign: 'center', padding: '30px' }}>No transactions found. Add some!</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {editingTransaction && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '400px' }}>
            <h2>Edit Transaction</h2>
            <div style={{ marginTop: '20px' }}>
              <label>Amount (₹)</label>
              <input 
                type="number" 
                value={editAmount} 
                onChange={e => setEditAmount(e.target.value)}
                style={{ width: '100%', padding: '10px', marginTop: '5px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg-color)', color: 'var(--text-main)' }}
              />
            </div>
            <div style={{ marginTop: '15px' }}>
              <label>Notes</label>
              <input 
                type="text" 
                value={editNotes} 
                onChange={e => setEditNotes(e.target.value)}
                style={{ width: '100%', padding: '10px', marginTop: '5px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg-color)', color: 'var(--text-main)' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button className="btn" onClick={() => setEditingTransaction(null)} style={{ flex: 1, border: '1px solid var(--border)', background: 'transparent', color: 'var(--text-main)' }}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSaveEdit} style={{ flex: 1 }}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Ledger;
