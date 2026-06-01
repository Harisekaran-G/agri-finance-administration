import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { LayoutDashboard, Receipt, PieChart, Settings, Plus } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Ledger from './pages/Ledger';
import Analytics from './pages/Analytics';
import SettingsPage from './pages/Settings';
import QuickAddModal from './components/QuickAddModal';
import { seedCategories } from './db';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLargeText, setIsLargeText] = useState(false);
  const [showQuickAdd, setShowQuickAdd] = useState(false);

  useEffect(() => {
    if (isDarkMode) document.documentElement.classList.add('dark-mode');
    else document.documentElement.classList.remove('dark-mode');

    if (isLargeText) document.documentElement.classList.add('large-text');
    else document.documentElement.classList.remove('large-text');
  }, [isDarkMode, isLargeText]);

  useEffect(() => {
    seedCategories();
  }, []);

  return (
    <BrowserRouter>
      <div className="app-container">
        <nav className="sidebar">
          <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>🌾 Ledger</h2>
          <NavLink to="/" className={({isActive}) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <LayoutDashboard /> <span>Dashboard</span>
          </NavLink>
          <NavLink to="/ledger" className={({isActive}) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <Receipt /> <span>Ledger</span>
          </NavLink>
          <NavLink to="/analytics" className={({isActive}) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <PieChart /> <span>Analytics</span>
          </NavLink>
          <NavLink to="/settings" className={({isActive}) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <Settings /> <span>Settings</span>
          </NavLink>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/ledger" element={<Ledger />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={
              <SettingsPage 
                isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode}
                isLargeText={isLargeText} setIsLargeText={setIsLargeText}
              />
            } />
          </Routes>
        </main>

        <button className="fab" onClick={() => setShowQuickAdd(true)}>
          <Plus size={36} />
        </button>

        {showQuickAdd && <QuickAddModal onClose={() => setShowQuickAdd(false)} />}
      </div>
    </BrowserRouter>
  );
}

export default App;
