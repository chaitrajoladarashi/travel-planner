import React, { useState, useEffect } from 'react';

const Expenses = () => {
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');
  const [expenses, setExpenses] = useState([]);
  const [editingIdx, setEditingIdx] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('expenses') || '[]');
    setExpenses(data);
  }, []);

  const handleSaveExpense = (e) => {
    e.preventDefault();
    if (!amount || !reason) return;
    
    const updated = [...expenses];
    if (editingIdx !== null) {
      updated[editingIdx] = { 
        ...updated[editingIdx], 
        amount: parseFloat(amount), 
        reason 
      };
      setEditingIdx(null);
    } else {
      updated.push({ 
        amount: parseFloat(amount), 
        reason, 
        date: new Date().toLocaleString() 
      });
    }
    
    setExpenses(updated);
    localStorage.setItem('expenses', JSON.stringify(updated));
    setAmount('');
    setReason('');
  };

  const handleEdit = (idx) => {
    const exp = expenses[idx];
    setAmount(exp.amount);
    setReason(exp.reason);
    setEditingIdx(idx);
  };

  const handleDelete = (idx) => {
    const updated = [...expenses];
    updated.splice(idx, 1);
    setExpenses(updated);
    localStorage.setItem('expenses', JSON.stringify(updated));
    if (editingIdx === idx) {
      setEditingIdx(null);
      setAmount('');
      setReason('');
    }
  };

  const handleCancelEdit = () => {
    setEditingIdx(null);
    setAmount('');
    setReason('');
  };

  const total = expenses.reduce((sum, exp) => sum + (exp.amount || 0), 0);

  return (
    <div className="glass-panel" style={{ maxWidth: 500, margin: '4rem auto', padding: '3rem 2.5rem', textAlign: 'center', animation: 'fadeUp 0.6s ease-out' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '2rem', fontFamily: 'var(--font-display)' }}>Expenses Tracker</h2>
      <form onSubmit={handleSaveExpense} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginBottom: '2.5rem' }}>
        <input
          type="number"
          min="0"
          step="0.01"
          placeholder="Amount"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          style={{ padding: '0.8rem 1.2rem', borderRadius: 'var(--radius-md)', background: 'rgba(13, 36, 58, 0.6)', border: '1px solid var(--surface-border)', color: 'var(--text-main)', fontSize: '1rem', outline: 'none' }}
          required
        />
        <input
          type="text"
          placeholder="Reason"
          value={reason}
          onChange={e => setReason(e.target.value)}
          style={{ padding: '0.8rem 1.2rem', borderRadius: 'var(--radius-md)', background: 'rgba(13, 36, 58, 0.6)', border: '1px solid var(--surface-border)', color: 'var(--text-main)', fontSize: '1rem', outline: 'none' }}
          required
        />
        <div style={{ width: '100%', display: 'flex', gap: '1rem', justifyContent: 'center', margin: '0.5rem 0' }}>
          {editingIdx !== null && (
            <button type="button" onClick={handleCancelEdit} style={{ flex: 1, padding: '1rem', background: 'transparent', color: 'var(--text-main)', border: '1px solid var(--surface-border)', borderRadius: 'var(--radius-full)', cursor: 'pointer', fontWeight: 600, transition: 'all 0.3s' }}>Cancel</button>
          )}
          <button type="submit" className="btn gradient" style={{ flex: 2, padding: '1rem' }}>
            {editingIdx !== null ? 'Update Expense' : 'Add Expense'}
          </button>
        </div>
      </form>
      
      <h3 style={{ color: 'var(--text-main)', marginBottom: '1.5rem', textAlign: 'left' }}>Recent Expenses</h3>
      {expenses.length === 0 ? (
        <div style={{ color: 'var(--text-muted)' }}>No expenses yet. Start tracking!</div>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, textAlign: 'left', maxHeight: '300px', overflowY: 'auto' }}>
          {expenses.map((exp, idx) => (
            <li key={idx} style={{ marginBottom: '1rem', background: 'rgba(13, 36, 58, 0.4)', borderRadius: 'var(--radius-md)', padding: '1rem', border: '1px solid var(--surface-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '1.1rem', marginBottom: '0.3rem' }}>₹{Number(exp.amount).toFixed(2)}</div>
                <div style={{ color: 'var(--text-main)', marginBottom: '0.2rem' }}>{exp.reason}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{exp.date}</div>
              </div>
              <div style={{ display: 'flex', gap: '0.8rem', padding: '0.2rem' }}>
                <button onClick={() => handleEdit(idx)} style={{ background: 'transparent', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem', padding: 0, transition: 'color 0.2s' }}>Edit</button>
                <button onClick={() => handleDelete(idx)} style={{ background: 'transparent', border: 'none', color: 'var(--danger)', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem', padding: 0, transition: 'color 0.2s' }}>Del</button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--surface-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0, color: 'var(--text-muted)' }}>Total Spent</h3>
        <h2 style={{ margin: 0, color: 'var(--accent)', fontSize: '2rem', fontWeight: 800 }}>₹{total.toFixed(2)}</h2>
      </div>
    </div>
  );
};

export default Expenses;