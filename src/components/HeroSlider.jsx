// src/components/HeroSlider.jsx
import React, { useState } from 'react';

const HeroSlider = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            title: "Global Supply Chain Infrastructure Elevated",
            subtitle: "Delivering asset-based intermodal supply freight networks across 6 continents.",
            bg: "#1e293b",
            accent: "#2563eb"
        },
        {
            title: "Next-Gen AI Fleet Logistics Optimization",
            subtitle: "Real-time satellite cargo tracking matrices minimizing carbon overages.",
            bg: "#0f172a",
            accent: "#16a34a"
        },
        {
            title: "Customs Compliance & Ocean Security Processing",
            subtitle: "Securing customs clearances smoothly across global economic entry zones.",
            bg: "#1e3a8a",
            accent: "#ea580c"
        }
    ];

    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

    return (
        <div style={{
            backgroundColor: slides[currentSlide].bg,
            color: '#ffffff',
            padding: '100px 40px',
            position: 'relative',
            textAlign: 'center',
            transition: 'all 0.5s ease-in-out',
            minHeight: '420px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            <h1 style={{ fontSize: '3.2rem', marginBottom: '20px', maxWidth: '900px', lineHeight: '1.2' }}>
                {slides[currentSlide].title}
            </h1>
            <p style={{ fontSize: '1.3rem', color: '#cbd5e1', marginBottom: '40px', maxWidth: '700px' }}>
                {slides[currentSlide].subtitle}
            </p>
            
            <div style={{ display: 'flex', gap: '20px' }}>
                <button className="btn-primary" style={{ backgroundColor: slides[currentSlide].accent }}>
                    Initialize Operations
                </button>
                <button style={{
                    background: 'transparent',
                    color: '#fff',
                    border: '2px solid #ffffff',
                    padding: '12px 28px',
                    fontWeight: '600',
                    borderRadius: '4px',
                    cursor: 'pointer'
                }}>
                    Review Audits
                </button>
            </div>

            {/* Slide Navigation Controls */}
            <button onClick={prevSlide} style={{ position: 'absolute', left: '20px', top: '50%', background: 'none', border: 'none', color: 'white', fontSize: '2.5rem', cursor: 'pointer' }}>❮</button>
            <button onClick={nextSlide} style={{ position: 'absolute', right: '20px', top: '50%', background: 'none', border: 'none', color: 'white', fontSize: '2.5rem', cursor: 'pointer' }}>❯</button>
        </div>
    );
};

export default HeroSlider;