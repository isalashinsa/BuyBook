import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Star, ShieldCheck, Truck, ShoppingCart, CreditCard } from 'lucide-react';
import { mockBooks } from '../data/mockBooks';
import './ItemPage.css';

const ItemPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const book = mockBooks.find(b => b.id === parseInt(id));

    const [quantity, setQuantity] = useState(1);

    if (!book) {
        return (
            <div className="container item-not-found">
                <h2>Book not found!</h2>
                <Link to="/feed" className="btn-primary">Back to Feed</Link>
            </div>
        );
    }

    const handleBuyNow = () => {
        navigate(`/checkout/${book.id}`);
    };

    return (
        <div className="item-page-container container">
            <header className="item-header">
                <Link to="/feed" className="back-link">
                    <ArrowLeft size={20} /> Back to Search
                </Link>
            </header>

            <div className="item-layout">
                {/* Gallery */}
                <div className="item-gallery glass-panel">
                    <img src={book.image} alt={book.title} className="main-image" />
                    <div className="thumbnail-strip">
                        <div className="thumbnail active"><img src={book.image} alt="thumb" /></div>
                        <div className="thumbnail"><img src={book.image} alt="thumb 2" style={{ filter: 'grayscale(1)' }} /></div>
                    </div>
                </div>

                {/* Details */}
                <div className="item-main-details">
                    <div className="badge condition-badge large">{book.condition}</div>
                    <h1 className="item-title">{book.title}</h1>
                    <p className="item-author">By: {book.author}</p>

                    <div className="item-price">
                        <span className="currency">LKR</span> {book.price.toLocaleString()}
                    </div>

                    <div className="item-specs glass-panel">
                        <div className="spec-item">
                            <span className="spec-label">Category</span>
                            <span className="spec-value">{book.category}</span>
                        </div>
                        <div className="spec-item">
                            <span className="spec-label">Format</span>
                            <span className="spec-value">Paperback</span>
                        </div>
                        <div className="spec-item">
                            <span className="spec-label">Language</span>
                            <span className="spec-value">English / Sinhala</span>
                        </div>
                    </div>

                    <div className="item-description">
                        <h3>Description</h3>
                        <p>
                            A classic piece of literature that has captivated readers for generations.
                            This copy is in excellent condition with minimal wear on the cover. Pages are crisp and clean without any markings or highlights.
                            Highly recommended for collectors or casual readers alike.
                        </p>
                    </div>
                </div>

                {/* Action Panel */}
                <div className="item-action-panel glass-panel">
                    <div className="seller-card">
                        <div className="seller-avatar">
                            {book.seller.charAt(0)}
                        </div>
                        <div className="seller-info">
                            <h4>{book.seller}</h4>
                            <div className="seller-rating">
                                <Star size={14} color="#f59e0b" fill="#f59e0b" />
                                <span>{book.sellerRating} / 5.0 (42 reviews)</span>
                            </div>
                            <Link to={`/profile/seller/${book.seller}`} className="view-seller-link">View Store</Link>
                        </div>
                    </div>

                    <div className="trust-badges">
                        <div className="trust-badge">
                            <ShieldCheck size={18} className="trust-icon" />
                            <span>Buybook Buyer Protection</span>
                        </div>
                        <div className="trust-badge">
                            <MapPin size={18} className="trust-icon" />
                            <span>Ships from {book.location}</span>
                        </div>
                        <div className="trust-badge">
                            <Truck size={18} className="trust-icon" />
                            <span>Standard Delivery (2-3 Days)</span>
                        </div>
                    </div>

                    <div className="purchase-actions">
                        <div className="quantity-selector">
                            <label>Qty:</label>
                            <select value={quantity} onChange={e => setQuantity(e.target.value)}>
                                <option value="1">1</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                            </select>
                        </div>

                        <button className="btn-primary w-full purchase-btn flex-center gap-2" onClick={handleBuyNow}>
                            <CreditCard size={18} /> Buy It Now
                        </button>
                        <button className="btn-secondary w-full purchase-btn flex-center gap-2 mt-3">
                            <ShoppingCart size={18} /> Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ItemPage;
