import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <div className="navbar">
      <h1>🏦 BankMS</h1>
      <nav>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/register">Register</NavLink>
        <NavLink to="/customers">Customers</NavLink>
        <NavLink to="/transactions">Transactions</NavLink>
        <NavLink to="/loan">Loan</NavLink>
      </nav>
    </div>
  );
}
