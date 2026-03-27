import React, { useState, useEffect } from 'react';

const MIN_BALANCE_FOR_LOAN = 5000;
const MAX_LOAN_MULTIPLIER = 5;

export default function LoanApproval() {
  const [customers, setCustomers] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [loanAmount, setLoanAmount] = useState('');
  const [loanErr, setLoanErr] = useState('');
  const [result, setResult] = useState(null);

  useEffect(() => {
    setCustomers(JSON.parse(localStorage.getItem('customers') || '[]'));
  }, []);

  const selected = customers.find(c => c.id === Number(selectedId));

  const checkLoan = () => {
    setResult(null);
    const amt = parseFloat(loanAmount);
    if (!selectedId) { setLoanErr('Please select a customer.'); return; }
    if (!loanAmount || isNaN(amt) || amt <= 0) { setLoanErr('Enter a valid loan amount.'); return; }
    setLoanErr('');

    const reasons = [];
    if (selected.balance < MIN_BALANCE_FOR_LOAN)
      reasons.push(`Minimum balance of ₹${MIN_BALANCE_FOR_LOAN.toLocaleString('en-IN')} required (current: ₹${selected.balance.toLocaleString('en-IN')}).`);
    if (amt > selected.balance * MAX_LOAN_MULTIPLIER)
      reasons.push(`Loan amount cannot exceed ${MAX_LOAN_MULTIPLIER}× your balance (max: ₹${(selected.balance * MAX_LOAN_MULTIPLIER).toLocaleString('en-IN')}).`);
    if (selected.accountType === 'Fixed Deposit')
      reasons.push('Fixed Deposit accounts are not eligible for loans.');

    setResult(reasons.length === 0
      ? { approved: true, msg: `Loan of ₹${amt.toLocaleString('en-IN')} approved for ${selected.name}! 🎉` }
      : { approved: false, reasons }
    );
  };

  return (
    <div className="card">
      <h2>🏠 Loan Approval</h2>
      <div className="alert alert-info" style={{ marginBottom: 20 }}>
        Eligibility: Min balance ₹5,000 · Loan ≤ 5× balance · Savings/Current accounts only
      </div>

      <div className="form-group">
        <label>Select Customer</label>
        <select className="select-customer" value={selectedId} onChange={e => { setSelectedId(e.target.value); setResult(null); }}>
          <option value="">-- Select Customer --</option>
          {customers.map(c => <option key={c.id} value={c.id}>{c.name} — {c.accountType} (₹{c.balance.toLocaleString('en-IN')})</option>)}
        </select>
      </div>

      <div className="form-group">
        <label>Loan Amount (₹)</label>
        <input
          type="number"
          min="1"
          value={loanAmount}
          onChange={e => { setLoanAmount(e.target.value); setLoanErr(''); setResult(null); }}
          placeholder="Enter requested loan amount"
        />
        {loanErr && <p className="error">{loanErr}</p>}
      </div>

      <button className="btn btn-warning" onClick={checkLoan}>Check Eligibility</button>

      {result && (
        <div className={`loan-status ${result.approved ? 'loan-approved' : 'loan-rejected'}`}>
          {result.approved ? result.msg : (
            <>
              ❌ Loan Rejected
              <ul style={{ marginTop: 8, textAlign: 'left', fontWeight: 400, fontSize: '0.88rem' }}>
                {result.reasons.map((r, i) => <li key={i}>{r}</li>)}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}
