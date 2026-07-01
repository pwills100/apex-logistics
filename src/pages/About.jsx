// src/pages/About.jsx
import React from 'react';

const About = () => {
    return (
        <div class="page-container">
            <h2 class="section-title">Our Corporate Heritage</h2>
            <p class="subtitle">Delivering reliability across global trade routes for over 25 years.</p>
            <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', marginTop: '30px' }}>
                <div style={{ flex: '1', minWidth: '300px' }}>
                    <h3 style={{ color: '#2563eb', marginBottom: '15px' }}>Architectural Legacy</h3>
                    <p style={{ marginBottom: '20px' }}>Founded with a clear purpose, Apex Global Logix has evolved from a regional shipping carrier into an asset-based supply chain infrastructure giant. We build connections that keep global commerce moving smoothly.</p>
                    <p>Our teams run complex physical networks combined with smart tracking tech, keeping cargo clear, safe, and on time across any border.</p>
                </div>
                <div style={{ flex: '1', minWidth: '300px', background: '#e2e8f0', padding: '30px', borderRadius: '8px', borderLeft: '6px solid #2563eb' }}>
                    <h3 style={{ marginBottom: '10px' }}>Our Core Operational Metrics</h3>
                    <ul style={{ listStyleType: 'square' }}>
                        <li><b>145+</b> Sovereign Sovereign Trade Hubs</li>
                        <li><b>1,200+</b> Intermodal Transport Vehicles</li>
                        <li><b>99.4%</b> Customs Clearance Success Index</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default About;