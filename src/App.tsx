import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Orders from './pages/Orders';
import Inventory from './pages/Inventory';
import Reports from './pages/Reports';
import NotificationPanel from './components/NotificationPanel';

function App() {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header 
          onNotificationClick={() => setShowNotifications(!showNotifications)}
          showNotifications={showNotifications}
        />
        
        {showNotifications && (
          <NotificationPanel onClose={() => setShowNotifications(false)} />
        )}
        
        <main className="container mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;