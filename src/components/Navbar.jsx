// src/components/Navbar.jsx
import React from 'react';

const Navbar = ({ currentPage, setPage }) => {
    // Internal object styles combined with modern CSS layout variables
    const navStyles = {
        background: '#0f172a',
        padding: '20px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
    };

    return (
        <nav style={navStyles}>
            <div style={{ color: '#ffffff', fontSize: '1.6rem', fontWeight: 'bold', letterSpacing: '1px' }}>
                APEX <span style={{ color: '#2563eb' }}>GLOBAL</span>
            </div>
            <ul style={{ display: 'flex', listStyle: 'none', gap: '30px', margin: 0, padding: 0 }}>
                {['home', 'about', 'services', 'products', 'contact'].map((page) => (
                    <li key={page}>
                        <button
                            onClick={() => setPage(page)}
                            style={{
                                background: 'none',
                                border: 'none',
                                textTransform: 'uppercase',
                                fontSize: '0.9rem',
                                fontWeight: '600',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                // Dynamic inline rendering based on active application routing state
                                color: currentPage === page ? '#2563eb' : '#cbd5e1',
                                borderBottom: currentPage === page ? '2px solid #2563eb' : '2px solid transparent',
                                paddingBottom: '4px'
                            }}
                        >
                            {page === 'home' ? 'Home' : page.replace('-', ' ')}
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default Navbar;