// src/pages/Contact.jsx
import React from 'react';

const Contact = () => {
    return (
        <div class="page-container">
            <h2 class="section-title">Secure Intake Gateway</h2>
            <p class="subtitle">Initiate connection workflows directly with our international routing desks.</p>
            <div style={{ maxWidth: '600px', margin: '0 auto', background: 'white', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                <form onSubmit={(e) => { e.preventDefault(); alert('Transmission Authenticated.'); }}>
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Corporate Email Endpoint</label>
                        <input type="email" required style={{ width: '100%', padding: '12px', borderRadius: '4px', border: '1px solid #cbd5e1' }} />
                    </div>
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Operational Sector</label>
                        <select style={{ width: '100%', padding: '12px', borderRadius: '4px', border: '1px solid #cbd5e1' }}>
                            <option>Commercial Ocean Routing</option>
                            <option>Air Freight Systems</option>
                            <option>Customs & Regulatory Clearances</option>
                        </select>
                    </div>
                    <div style={{ marginBottom: '25px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Manifest/Project Scope Description</label>
                        <textarea rows="5" required style={{ width: '100%', padding: '12px', borderRadius: '4px', border: '1px solid #cbd5e1' }}></textarea>
                    </div>
                    <button type="submit" class="btn-primary" style={{ width: '100%' }}>Transmit Dispatch</button>
                </form>
            </div>
        </div>
    );
};

export default Contact;