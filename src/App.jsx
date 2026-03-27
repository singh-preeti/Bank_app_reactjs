import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import CustomerRegistration from './components/CustomerRegistration';
import CustomerList from './components/CustomerList';
import Transactions from './components/Transactions';
import LoanApproval from './components/LoanApproval';

 function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<CustomerRegistration />} />
          <Route path="/customers" element={<CustomerList />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/loan" element={<LoanApproval />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
export default App;
