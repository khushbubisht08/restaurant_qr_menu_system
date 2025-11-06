import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Home from './components/Home';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import CustomerMenu from './components/CustomerMenu';
import OrderStatus from './components/OrderStatus';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/menu" element={<CustomerMenu />} />
            <Route path="/order/:orderId" element={<OrderStatus />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;