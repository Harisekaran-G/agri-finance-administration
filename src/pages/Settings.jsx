import React from 'react';

function Settings({ isDarkMode, setIsDarkMode, isLargeText, setIsLargeText }) {
  return (
    <div>
      <div className="header">
        <h1>Settings</h1>
      </div>
      
      <div className="card" style={{ maxWidth: '600px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h3>Dark Mode</h3>
            <p className="text-muted">Switch to a dark theme</p>
          </div>
          <input type="checkbox" checked={isDarkMode} onChange={e => setIsDarkMode(e.target.checked)} style={{ width: '20px', height: '20px' }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h3>Large Text</h3>
            <p className="text-muted">Elder-friendly extra large text</p>
          </div>
          <input type="checkbox" checked={isLargeText} onChange={e => setIsLargeText(e.target.checked)} style={{ width: '20px', height: '20px' }} />
        </div>

        <hr style={{ margin: '30px 0', borderColor: 'var(--border)' }} />

        <h3>Data Safety</h3>
        <p className="text-muted" style={{ marginBottom: '15px' }}>Your data is securely stored offline in your browser.</p>
      </div>
    </div>
  );
}

export default Settings;
