import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, Instagram, BookOpen } from 'lucide-react';
import './AboutUsPage.css';

const AboutUsPage = () => {
    return (
        <div className="about-container container">
            <header className="about-header">
                <Link to="/" className="back-link">
                    <ArrowLeft size={20} /> Back to Home
                </Link>
            </header>

            <div className="about-content glass-panel">
                <div className="about-brand">
                    <div className="logo-large">
                        <BookOpen size={48} className="logo-icon-large" />
                    </div>
                    <h1>About Buybook</h1>
                    <div className="badge primary-badge">Sri Lanka's Premier Book Marketplace</div>
                </div>

                <section className="about-section">
                    <h2>Our Story</h2>
                    <p>
                        Buybook was created with a simple mission: to make reading more accessible across Sri Lanka.
                        Whether you are a student looking for discounted past papers, an avid reader searching for
                        rare classics, or someone wanting to declutter their bookshelves by selling pre-loved novels,
                        Buybook connects book lovers nationwide. We provide a beautiful, seamless, and secure platform
                        to buy and sell both new and second-hand books.
                    </p>
                </section>

                <section className="about-section contact-section">
                    <h2>Get in Touch</h2>
                    <p className="contact-subtitle">Have questions or suggestions? We'd love to hear from you!</p>

                    <div className="contact-cards">
                        <a href="https://wa.me/94727043532" target="_blank" rel="noopener noreferrer" className="contact-card whatsapp">
                            <Phone size={24} />
                            <div className="contact-info">
                                <span>WhatsApp</span>
                                <strong>072 704 3532</strong>
                            </div>
                        </a>

                        <a href="mailto:isalashinsa@icloud.com" className="contact-card email">
                            <Mail size={24} />
                            <div className="contact-info">
                                <span>Email</span>
                                <strong>isalashinsa@icloud.com</strong>
                            </div>
                        </a>

                        <a href="https://instagram.com/buybook.sl" target="_blank" rel="noopener noreferrer" className="contact-card instagram">
                            <Instagram size={24} />
                            <div className="contact-info">
                                <span>Instagram</span>
                                <strong>@buybook.sl</strong>
                            </div>
                        </a>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default AboutUsPage;
