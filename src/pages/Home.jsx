// src/pages/Home.jsx
import React from 'react';
import HeroSlider from '../components/HeroSlider';

const Home = ({ setPage }) => {
    return (
        <div>
            <HeroSlider />
            <div class="page-container">
                <h2 class="section-title">Global Operations Matrix</h2>
                <p class="subtitle">High-performance delivery networks engineered for modern supply frameworks.</p>
                
                <div class="grid-3">
                    <div class="card">
                        <h3 style={{ marginBottom: '15px', color: '#0f172a' }}>Intermodal Freighting</h3>
                        <p>Optimized land, rail, and sea transport networks designed for high efficiency and volume.</p>
                    </div>
                    <div class="card">
                        <h3 style={{ marginBottom: '15px', color: '#0f172a' }}>Strategic Warehousing</h3>
                        <p>Climate-controlled, fully secure hubs positioned near primary trade gateways.</p>
                    </div>
                    <div class="card">
                        <h3 style={{ marginBottom: '15px', color: '#0f172a' }}>Customs Clearence</h3>
                        <p>Automated digital clearance systems ensuring cross-border regulatory compliance.</p>
                    </div>
                </div>

                {/* Call To Action Banner */}
                <div style={{ marginTop: '60px', background: 'linear-gradient(to right, #2563eb, #1e40af)', color: 'white', padding: '40px', borderRadius: '8px', textAlign: 'center' }}>
                    <h2 style={{ color: 'white', marginBottom: '15px' }}>Optimize Your Supply Network Today</h2>
                    <p style={{ marginBottom: '25px', color: '#e2e8f0' }}>Connect with our global solutions architecture desk for a free operations audit.</p>
                    <button onClick={() => setPage('contact')} class="btn-primary" style={{ backgroundColor: '#0f172a' }}>Establish Setup</button>
                </div>
            </div>
        </div>
    );
};

export default Home;