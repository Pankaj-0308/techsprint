
import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header style={{
      background: 'rgba(255, 255, 255, 0.8)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(0,0,0,0.05)',
      padding: '1rem 3rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div style={{ fontSize: '1.25rem', fontWeight: '800', letterSpacing: '-0.02em' }}>
        <Link to="/" style={{ color: '#0f172a', textDecoration: 'none' }}>
          <span style={{ color: '#2563eb' }}>Startup</span>Insight AI
        </Link>
      </div>
      <nav>
        <Link
          to="/"
          style={{
            color: '#64748b',
            textDecoration: 'none',
            marginRight: '2rem',
            fontWeight: '500',
            fontSize: '0.95rem',
            transition: 'color 0.2s'
          }}
        >
          Home
        </Link>
        <a href="#" style={{ color: '#64748b', textDecoration: 'none', fontWeight: '500', fontSize: '0.95rem' }}>About</a>
      </nav>
    </header>
  );
};

export default Header;

