// src/pages/Services.jsx
import React from 'react';

const Services = () => {
    const services = [
        { name: "Ocean Freight Forwarding", code: "OFF-8", desc: "Full-container and part-container ocean distribution setups handling complex global routes." },
        { name: "Expedited Air Cargo", code: "EAC-2", desc: "Time-critical air freight delivery for high-value machinery and priority components." },
        { name: "Over-the-Road Fleet", code: "OR-9", desc: "Cross-continental commercial transport tracking networks with full temperature monitoring." },
        { name: "Industrial Storage Systems", code: "ISS-4", desc: "Secure inventory management, cross-docking, and fulfillment workflows built directly into major trade hubs." }
    ];

    return (
        <div class="page-container">
            <h2 class="section-title">Operational Service Portfolio</h2>
            <p class="subtitle">Industrial solutions structured for consistent, dependable supply chain operations.</p>
            <div class="grid-3">
                {services.map((s, idx) => (
                    <div key={idx} class="card" style={{ backgroundColor: '#ffffff' }}>
                        <span style={{ fontSize: '0.8rem', color: '#2563eb', fontWeight: 'bold' }}>{s.code}</span>
                        <h3 style={{ margin: '5px 0 15px 0', color: '#0f172a' }}>{s.name}</h3>
                        <p style={{ fontSize: '0.95rem' }}>{s.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Services;