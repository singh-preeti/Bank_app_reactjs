import React, { useState } from 'react';

const INIT = { name: '', email: '', accountType: 'Savings', balance: '' };

function validate(form) {
  const errs = {};
  if (!form.name.trim()) errs.name = 'Name is required.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Valid email required.';
  if (!form.balance || isNaN(form.balance) || Number(form.balance) < 0)
    errs.balance = 'Enter a valid initial balance (≥ 0).';
  return errs;
}

export default function CustomerRegistration() {
  const [form, setForm] = useState(INIT);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
    setSuccess('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }

    const customers = JSON.parse(localStorage.getItem('customers') || '[]');
    if (customers.find(c => c.email === form.email)) {
      setErrors({ email: 'Email already registered.' });
      return;
    }

    const newCustomer = {
      id: Date.now(),
      name: form.name.trim(),
      email: form.email.trim(),
      accountType: form.accountType,
      balance: parseFloat(form.balance),
    };

    localStorage.setItem('customers', JSON.stringify([...customers, newCustomer]));
    setSuccess(`Customer "${newCustomer.name}" registered successfully!`);
    setForm(INIT);
  };

  return (
    <div className="card">
      <h2> Customer Registration</h2>
      {success && <div className="alert alert-success">{success}</div>}
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label>Full Name</label>
          <input name="name" value={form.name} onChange={handleChange} placeholder="John Doe" />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>
        <div className="form-group">
          <label>Email Address</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="john@example.com" />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>
        <div className="form-group">
          <label>Account Type</label>
          <select name="accountType" value={form.accountType} onChange={handleChange}>
            <option>Savings</option>
            <option>Current</option>
            <option>Fixed Deposit</option>
          </select>
        </div>
        <div className="form-group">
          <label>Initial Balance (₹)</label>
          <input name="balance" type="number" min="0" value={form.balance} onChange={handleChange} placeholder="5000" />
          {errors.balance && <p className="error">{errors.balance}</p>}
        </div>
        <button type="submit" className="btn btn-primary">Register Customer</button>
      </form>
    </div>
  );
}
