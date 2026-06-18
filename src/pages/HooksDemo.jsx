import { useEffect, useState } from 'react';

function HooksDemo() {
  // State values for hook demos on this page.
  const [count, setCount] = useState(0);
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  const [name, setName] = useState(() => localStorage.getItem('hookName') || '');
  const [color, setColor] = useState(() => localStorage.getItem('hookColor') || '#2563eb');
  const [showInfo, setShowInfo] = useState(false);
  const [message, setMessage] = useState('React hooks make websites interactive.');

  // Start a live clock when the component loads.
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Save dark or light mode preference in localStorage.
  useEffect(() => {
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    document.body.className = darkMode ? 'dark' : '';
  }, [darkMode]);

  // Save name and color so they stay after refresh.
  useEffect(() => {
    localStorage.setItem('hookName', name);
    localStorage.setItem('hookColor', color);
  }, [name, color]);

  // Summary cards are rendered using map().
  const hookCards = [
    {
      title: 'useState',
      icon: '🪝',
      text: 'Stores data such as counter, name, color and message inside this component.'
    },
    {
      title: 'useEffect',
      icon: '⏱️',
      text: 'Runs side effects such as live clock, localStorage saving and page updates.'
    },
    {
      title: 'localStorage',
      icon: '💾',
      text: 'Saves selected theme, name and color even after refreshing the browser.'
    }
  ];

  return (
    <section className="hooks-premium-page">
      <div
        className="hooks-premium-hero"
        style={{
          background: `radial-gradient(circle at top left, ${color}, #020617 55%)`
        }}
      >
        <div className="hooks-hero-content">
          <p className="hooks-premium-badge">React Hooks Practice</p>

          <h1>Interactive Hooks Demo</h1>

          <p>
            This page demonstrates useState, useEffect, localStorage, controlled
            input, button click events, live clock, theme color change, dark mode,
            conditional rendering and list rendering.
          </p>

          <div className="hooks-hero-buttons">
            <button
              style={{ backgroundColor: color }}
              onClick={() => setCount(count + 1)}
            >
              Try Counter
            </button>

            <button
              className="dark-toggle-btn"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </button>
          </div>
        </div>

        <div className="hooks-live-panel">
          <h2>Live Status</h2>

          <div className="status-row">
            <span>Counter</span>
            <strong>{count}</strong>
          </div>

          <div className="status-row">
            <span>Time</span>
            <strong>{time}</strong>
          </div>

          <div className="status-row">
            <span>Theme</span>
            <strong>{darkMode ? 'Dark' : 'Light'}</strong>
          </div>

          <div className="status-row">
            <span>Color</span>
            <strong style={{ color }}>{color}</strong>
          </div>
        </div>
      </div>

      <div className="hooks-summary-grid">
        {/* Display hook summary cards dynamically. */}
        {hookCards.map((item, index) => (
          <div className="hooks-mini-card" key={index}>
            <div className="hooks-mini-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>

      <div className="hooks-main-grid">
        <div className="premium-hook-card counter-card">
          <div className="card-top">
            <span className="card-icon">🔢</span>
            <div>
              <h2>useState Counter</h2>
              <p>Click buttons to update state instantly.</p>
            </div>
          </div>

          <div className="counter-display" style={{ color }}>
            {count}
          </div>

          <div className="premium-button-row">
            <button style={{ backgroundColor: color }} onClick={() => setCount(count + 1)}>
              Increase
            </button>
            <button onClick={() => setCount(count - 1)}>
              Decrease
            </button>
            <button onClick={() => setCount(0)}>
              Reset
            </button>
          </div>
        </div>

        <div className="premium-hook-card clock-card">
          <div className="card-top">
            <span className="card-icon">⏰</span>
            <div>
              <h2>useEffect Clock</h2>
              <p>Time updates every second using useEffect.</p>
            </div>
          </div>

          <div
            className="premium-clock"
            style={{ borderColor: color }}
          >
            {time}
          </div>

          <p className="small-note">
            useEffect starts the timer and cleanup removes it when component unloads.
          </p>
        </div>

        <div className="premium-hook-card input-card">
          <div className="card-top">
            <span className="card-icon">⌨️</span>
            <div>
              <h2>Controlled Input</h2>
              <p>Input value is stored in useState.</p>
            </div>
          </div>

          <input
            className="premium-input"
            type="text"
            placeholder="Type your name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <h3>
            Hello, <span style={{ color }}>{name || 'Student'}</span>
          </h3>
        </div>

        <div className="premium-hook-card color-card">
          <div className="card-top">
            <span className="card-icon">🎨</span>
            <div>
              <h2>Theme Color</h2>
              <p>Change page color dynamically.</p>
            </div>
          </div>

          <div className="premium-color-row">
            <button onClick={() => setColor('#2563eb')} style={{ backgroundColor: '#2563eb' }}>Blue</button>
            <button onClick={() => setColor('#16a34a')} style={{ backgroundColor: '#16a34a' }}>Green</button>
            <button onClick={() => setColor('#dc2626')} style={{ backgroundColor: '#dc2626' }}>Red</button>
            <button onClick={() => setColor('#9333ea')} style={{ backgroundColor: '#9333ea' }}>Purple</button>
            <button onClick={() => setColor('#ea580c')} style={{ backgroundColor: '#ea580c' }}>Orange</button>
          </div>

          <p>
            Current Color: <strong style={{ color }}>{color}</strong>
          </p>
        </div>

        <div className="premium-hook-card message-card">
          <div className="card-top">
            <span className="card-icon">💬</span>
            <div>
              <h2>Message State</h2>
              <p>Another example of useState with text.</p>
            </div>
          </div>

          <textarea
            className="premium-textarea"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <div className="message-preview">
            <strong>Preview:</strong>
            <p>{message}</p>
          </div>
        </div>

        <div className="premium-hook-card explain-card">
          <div className="card-top">
            <span className="card-icon">📘</span>
            <div>
              <h2>Hook Explanation</h2>
              <p>Conditional rendering using useState.</p>
            </div>
          </div>

          <button
            className="full-btn"
            style={{ backgroundColor: color }}
            onClick={() => setShowInfo(!showInfo)}
          >
            {showInfo ? 'Hide Explanation' : 'Show Explanation'}
          </button>

          {showInfo && (
            <div className="premium-info-box">
              <p><strong>useState:</strong> stores changing data in a component.</p>
              <p><strong>useEffect:</strong> runs code after render or when values change.</p>
              <p><strong>localStorage:</strong> saves data in the browser permanently.</p>
              <p><strong>Conditional Rendering:</strong> displays content only when condition is true.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default HooksDemo;