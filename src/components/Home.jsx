import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="home-hero">
      <h2>Welcome to Bank Customer Management</h2>
      <p>Manage customers, transactions, and loan approvals in one place.</p>
      <div className="home-cards">
        <Link to="/register" className="home-card"><span>📝</span>Register Customer</Link>
        <Link to="/customers" className="home-card"><span>👥</span>View Customers</Link>
        <Link to="/transactions" className="home-card"><span>💸</span>Transactions</Link>
        <Link to="/loan" className="home-card"><span>🏠</span>Loan Approval</Link>
      </div>
    </div>
  );
}
