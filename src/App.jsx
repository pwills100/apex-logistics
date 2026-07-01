// src/App.jsx
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Products from './pages/Products';
import Contact from './pages/Contact';

function App() {
    const [currentPage, setCurrentPage] = useState('home');

    const renderPage = () => {
        switch (currentPage) {
            case 'home': return <Home setPage={setCurrentPage} />;
            case 'about': return <About />;
            case 'services': return <Services />;
            case 'products': return <Products />;
            case 'contact': return <Contact />;
            default: return <Home setPage={setCurrentPage} />;
        }
    };

    return (
        <>
            <Navbar currentPage={currentPage} setPage={setCurrentPage} />
            <main>{renderPage()}</main>
            <Footer />
        </>
    );
}

export default App;