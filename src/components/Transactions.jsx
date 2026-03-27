import React, { useState, useEffect } from 'react';

export default function Transactions() {
  const [customers, setCustomers] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [amount, setAmount] = useState('');
  const [amountErr, setAmountErr] = useState('');
  const [message, setMessage] = useState(null);

  useEffect(() => {
    setCustomers(JSON.parse(localStorage.getItem('customers') || '[]'));
  }, []);

  const selected = customers.find(c => c.id === Number(selectedId));

  const process = (type) => {
    setMessage(null);
    const amt = parseFloat(amount);
    if (!selectedId) { setAmountErr('Please select a customer.'); return; }
    if (!amount || isNaN(amt) || amt <= 0) { setAmountErr('Enter a valid amount greater than 0.'); return; }
    if (type === 'withdraw' && amt > selected.balance) {
      setAmountErr('Insufficient balance for withdrawal.');
      return;
    }
    setAmountErr('');

    const updated = customers.map(c => {
      if (c.id !== Number(selectedId)) return c;
      return { ...c, balance: type === 'deposit' ? c.balance + amt : c.balance - amt };
    });

    localStorage.setItem('customers', JSON.stringify(updated));
    setCustomers(updated);
    setMessage({ type: 'success', text: `${type === 'deposit' ? 'Deposited' : 'Withdrawn'} ₹${amt.toLocaleString('en-IN')} successfully.` });
    setAmount('');
  };

  return (
    <div className="card">
      <h2>💸 Customer Transactions</h2>
      <div className="form-group">
        <label>Select Customer</label>
        <select className="select-customer" value={selectedId} onChange={e => { setSelectedId(e.target.value); setMessage(null); setAmountErr(''); }}>
          <option value="">-- Select Customer --</option>
          {customers.map(c => <option key={c.id} value={c.id}>{c.name} ({c.email})</option>)}
        </select>
      </div>

      {selected && (
        <div className="balance-display">
          Current Balance: ₹{selected.balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
        </div>
      )}

      {message && <div className={`alert alert-${message.type}`}>{message.text}</div>}

      <div className="inline-group">
        <div className="form-group">
          <label>Amount (₹)</label>
          <input
            type="number"
            min="1"
            value={amount}
            onChange={e => { setAmount(e.target.value); setAmountErr(''); }}
            placeholder="Enter amount"
          />
          {amountErr && <p className="error">{amountErr}</p>}
        </div>
        <button className="btn btn-success" style={{ marginBottom: amountErr ? '22px' : '16px' }} onClick={() => process('deposit')}>Deposit</button>
        <button className="btn btn-danger" style={{ marginBottom: amountErr ? '22px' : '16px' }} onClick={() => process('withdraw')}>Withdraw</button>
      </div>
    </div>
  );
}
