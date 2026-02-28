import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import { ArrowLeft, Upload, Info } from 'lucide-react';
import './AddBookPage.css';

const AddBookPage = () => {
    const { sellerStats, setMyListings } = useContext(UserContext);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        type: 'New',
        condition: 'Like New',
        price: '',
        discount: 0
    });

    // Protect route
    if (sellerStats.isSuspended || sellerStats.isRestricted) {
        return (
            <div className="container item-not-found">
                <h2>Action Restricted</h2>
                <p>Your account is currently restricted from adding new books due to outstanding commission balances.</p>
                <Link to="/profile/seller/me" className="btn-primary mt-6 inline-block">Go to Dashboard</Link>
            </div>
        );
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const finalPrice = formData.price - (formData.price * (formData.discount / 100));
    const commission = finalPrice * 0.05;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.title || !formData.price || formData.price <= 0) return;

        const newBook = {
            id: Date.now(),
            title: formData.title,
            price: finalPrice,
            condition: formData.type === 'Used' ? `Used - ${formData.condition}` : 'New',
            status: 'Active'
        };

        setMyListings(prev => [newBook, ...prev]);
        alert('Book successfully listed on Buybook!');
        navigate('/profile/seller/me');
    };

    return (
        <div className="add-book-container container">
            <header className="add-book-header">
                <Link to="/feed" className="back-link">
                    <ArrowLeft size={20} /> Back to Dashboard
                </Link>
                <h1>List a New Book</h1>
            </header>

            <form className="add-book-form glass-panel" onSubmit={handleSubmit}>
                <div className="form-layout">
                    <div className="form-left">
                        <div className="form-group">
                            <label>Book Title</label>
                            <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="e.g. Madol Doova" required />
                        </div>

                        <div className="form-group">
                            <label>Description</label>
                            <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Describe the book's content and physical state..." rows="5" required></textarea>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Condition Type</label>
                                <select name="type" value={formData.type} onChange={handleChange}>
                                    <option value="New">Brand New</option>
                                    <option value="Used">Used</option>
                                </select>
                            </div>

                            {formData.type === 'Used' && (
                                <div className="form-group">
                                    <label>Specific Condition</label>
                                    <select name="condition" value={formData.condition} onChange={handleChange}>
                                        <option value="Like New">Like New</option>
                                        <option value="Very Good">Very Good</option>
                                        <option value="Good">Good</option>
                                        <option value="Acceptable">Acceptable</option>
                                    </select>
                                </div>
                            )}
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Price (LKR)</label>
                                <input type="number" name="price" value={formData.price} onChange={handleChange} min="1" required />
                            </div>
                            <div className="form-group">
                                <label>Discount (%)</label>
                                <input type="number" name="discount" value={formData.discount} onChange={handleChange} min="0" max="99" />
                            </div>
                        </div>
                    </div>

                    <div className="form-right">
                        <div className="image-upload-box">
                            <Upload size={32} className="upload-icon" />
                            <p>Drag & drop book cover image here</p>
                            <span>or click to browse</span>
                        </div>

                        <div className="price-summary glass-panel">
                            <h3>Listing Summary</h3>
                            <div className="summary-row">
                                <span>Listing Price:</span>
                                <span>LKR {Number(formData.price || 0).toLocaleString()}</span>
                            </div>
                            {formData.discount > 0 && (
                                <div className="summary-row discount-row">
                                    <span>Discount ({formData.discount}%):</span>
                                    <span>- LKR {(formData.price * (formData.discount / 100)).toLocaleString()}</span>
                                </div>
                            )}
                            <div className="summary-row final-total">
                                <span>Buyer Pays:</span>
                                <span>LKR {finalPrice.toLocaleString()}</span>
                            </div>

                            <div className="commission-notice">
                                <Info size={16} />
                                <p><strong>Transparent 5% Commission:</strong> Buybook charges a 5% platform fee (LKR {commission.toLocaleString()}) on completed sales only. This will be added to your outstanding balance.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="form-actions">
                    <Link to="/feed" className="btn-secondary">Cancel</Link>
                    <button type="submit" className="btn-primary">Publish Listing</button>
                </div>
            </form>
        </div>
    );
};

export default AddBookPage;
