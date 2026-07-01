// src/pages/Products.jsx
import React from 'react';

const Products = () => {
    const systems = [
        { title: "Apex Nexus Link", tag: "Enterprise Software", price: "$1,450/mo", detail: "Centralized tracking dashboard that aggregates status metrics from ocean, rail, and air carriers into a single feed." },
        { title: "Smart-Tag Asset Trackers", tag: "Hardware Array", price: "$45/unit", detail: "Hardware trackers that monitor location, temperature, and movement updates via secure global cellular networks." },
        { title: "Customs Clear AI Engine", tag: "Automation Tool", price: "$850/mo", detail: "Automated document screening system that checks custom declaration papers for compliance before final submission." }
    ];

    return (
        <div class="page-container">
            <h2 class="section-title">Proprietary Logistics Systems</h2>
            <p class="subtitle">Internal tracking tech and automated tools built to optimize real-time supply chains.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {systems.map((sys, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'white', padding: '30px', borderRadius: '8px', borderLeft: '5px solid #2563eb', boxShadow: '0 2px 4px rgba(0,0,0,0.02)', flexWrap: 'wrap', gap: '20px' }}>
                        <div style={{ flex: '1', minWidth: '250px' }}>
                            <span style={{ background: '#e2e8f0', padding: '4px 10px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 'bold' }}>{sys.tag}</span>
                            <h3 style={{ marginTop: '10px', color: '#0f172a' }}>{sys.title}</h3>
                            <p style={{ color: '#64748b', fontSize: '0.95rem', marginTop: '5px' }}>{sys.detail}</p>
                        </div>
                        <div style={{ textAlign: 'right', minWidth: '120px' }}>
                            <div style={{ fontSize: '1.4rem', fontWeight: 'bold', color: '#0f172a' }}>{sys.price}</div>
                            <button class="btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem', marginTop: '10px' }}>License Setup</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Products;