import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            backgroundColor: '#ffffff',
            color: '#94a3b8',
            padding: '3rem 2rem',
            textAlign: 'center',
            marginTop: 'auto',
            borderTop: '1px solid #f1f5f9'
        }}>
            <p style={{ margin: 0, fontWeight: '500' }}>© 2026 Startup Insight AI.</p>
            <div style={{ marginTop: '1rem', fontSize: '0.85rem' }}>
                <span style={{ margin: '0 1rem', cursor: 'pointer' }}>Privacy Policy</span>
                <span style={{ margin: '0 1rem', cursor: 'pointer' }}>Terms of Service</span>
            </div>
        </footer>
    );
};

export default Footer;
