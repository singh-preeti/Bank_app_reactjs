import React, { useState, useEffect } from 'react';

const BADGE = { Savings: 'badge-savings', Current: 'badge-current', 'Fixed Deposit': 'badge-fixed' };

export default function CustomerList() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    setCustomers(JSON.parse(localStorage.getItem('customers') || '[]'));
  }, []);

  const handleDelete = (id) => {
    if (!window.confirm('Delete this customer?')) return;
    const updated = customers.filter(c => c.id !== id);
    localStorage.setItem('customers', JSON.stringify(updated));
    setCustomers(updated);
  };

  return (
    <div className="card">
      <h2>👥 Registered Customers</h2>
      {customers.length === 0 ? (
        <div className="alert alert-info">No customers registered yet.</div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>#</th><th>Name</th><th>Email</th><th>Account Type</th><th>Balance (₹)</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c, i) => (
              <tr key={c.id}>
                <td>{i + 1}</td>
                <td>{c.name}</td>
                <td>{c.email}</td>
                <td><span className={`badge ${BADGE[c.accountType]}`}>{c.accountType}</span></td>
                <td>₹{c.balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                <td>
                  <button className="btn btn-danger" style={{ padding: '5px 12px', fontSize: '0.8rem' }} onClick={() => handleDelete(c.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
