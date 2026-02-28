import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Search, LogIn, UserPlus } from 'lucide-react';
import AuthModal from '../components/AuthModal';
import './LandingPage.css';

const LandingPage = () => {
    const [authModalOpen, setAuthModalOpen] = useState(false);
    const [initialMode, setInitialMode] = useState('buyer');

    const openAuth = (mode) => {
        setInitialMode(mode);
        setAuthModalOpen(true);
    };

    return (
        <div className="landing-container">
            {/* Navigation */}
            <nav className="navbar container">
                <div className="logo">
                    <BookOpen className="logo-icon" size={28} />
                    <h1>Buybook</h1>
                </div>
                <div className="nav-actions">
                    <Link to="/about" className="nav-btn">About Us</Link>
                    <button className="nav-btn" onClick={() => openAuth('buyer')}>Log In</button>
                    <button className="btn-primary" onClick={() => openAuth('buyer')}>Sign Up</button>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="hero-section container">
                <div className="hero-content">
                    <div className="badge">Sri Lanka's #1 Book Marketplace</div>
                    <h1 className="hero-title">
                        Discover, Buy & Sell <br />
                        <span className="gradient-text">Amazing Books</span>
                    </h1>
                    <p className="hero-subtitle">
                        Find your next favorite story or turn your old books into cash. Start exploring the most vibrant community of readers today.
                    </p>

                    <div className="hero-actions">
                        <button className="action-card glass-panel" onClick={() => openAuth('buyer')}>
                            <div className="icon-wrapper primary-bg">
                                <Search size={24} color="white" />
                            </div>
                            <div className="action-text">
                                <h3>I want to Buy</h3>
                                <p>Find new & used books</p>
                            </div>
                        </button>

                        <button className="action-card glass-panel" onClick={() => openAuth('seller')}>
                            <div className="icon-wrapper secondary-bg">
                                <UserPlus size={24} color="white" />
                            </div>
                            <div className="action-text">
                                <h3>I want to Sell</h3>
                                <p>List your books for free</p>
                            </div>
                        </button>
                    </div>
                </div>

                <div className="hero-image-wrapper">
                    <div className="image-decoration"></div>
                    <img src="/hero2.png" alt="Sri Lankan Bookstore concept" className="hero-image" />
                </div>
            </section>

            <AuthModal
                isOpen={authModalOpen}
                onClose={() => setAuthModalOpen(false)}
                initialMode={initialMode}
            />
        </div>
    );
};

export default LandingPage;
