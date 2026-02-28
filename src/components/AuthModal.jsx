import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Mail, Lock, User, Store } from 'lucide-react';
import './AuthModal.css';

const AuthModal = ({ isOpen, onClose, initialMode = 'buyer' }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [userMode, setUserMode] = useState(initialMode); // 'buyer' or 'seller'
    const navigate = useNavigate();

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate login/signup
        if (userMode === 'buyer') {
            navigate('/feed');
        } else {
            navigate('/profile/seller/me');
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content glass-panel">
                <button className="close-btn" onClick={onClose}><X size={20} /></button>

                <div className="modal-header">
                    <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
                    <p>{isLogin ? 'Login to continue to Buybook.' : 'Join Sri Lanka\'s best book marketplace.'}</p>
                </div>

                <div className="mode-toggle">
                    <button
                        className={`toggle-btn ${userMode === 'buyer' ? 'active' : ''}`}
                        onClick={() => setUserMode('buyer')}
                    >
                        <User size={18} /> I'm a Buyer
                    </button>
                    <button
                        className={`toggle-btn ${userMode === 'seller' ? 'active' : ''}`}
                        onClick={() => setUserMode('seller')}
                    >
                        <Store size={18} /> I'm a Seller
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    {!isLogin && (
                        <div className="form-group">
                            <User className="input-icon" size={18} />
                            <input type="text" placeholder={userMode === 'seller' ? "Store Name" : "Full Name"} required />
                        </div>
                    )}
                    <div className="form-group">
                        <Mail className="input-icon" size={18} />
                        <input type="email" placeholder="Email Address" required />
                    </div>
                    <div className="form-group">
                        <Lock className="input-icon" size={18} />
                        <input type="password" placeholder="Password" required />
                    </div>

                    <button type="submit" className="submit-btn btn-primary">
                        {isLogin ? 'Sign In' : 'Sign Up'}
                    </button>
                </form>

                <div className="modal-footer">
                    <p>
                        {isLogin ? "Don't have an account?" : "Already have an account?"}
                        <button className="switch-text" onClick={() => setIsLogin(!isLogin)}>
                            {isLogin ? 'Sign up' : 'Log in'}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AuthModal;
