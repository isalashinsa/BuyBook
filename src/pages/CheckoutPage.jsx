import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Landmark, Banknote, ShieldCheck } from 'lucide-react';
import { mockBooks } from '../data/mockBooks';
import { UserContext } from '../context/UserContext';
import './CheckoutPage.css';

const CheckoutPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const book = mockBooks.find(b => b.id === parseInt(id)) || mockBooks[0]; // fallback

    const [paymentMethod, setPaymentMethod] = useState('cod');
    const { addOrder } = React.useContext(UserContext);

    const shippingCost = 350;
    const total = book ? book.price + shippingCost : shippingCost;

    const handleCheckout = (e) => {
        e.preventDefault();
        if (book) {
            addOrder(book.price, book.title);
        }
        alert('Payment Successful with Cash on Delivery! Redirecting to your orders...');
        navigate('/profile/buyer/me');
    };

    return (
        <div className="checkout-container container">
            <header className="checkout-header">
                <Link to={`/item/${book.id}`} className="back-link">
                    <ArrowLeft size={20} /> Back to Item
                </Link>
                <h1>Secure Checkout</h1>
            </header>

            <div className="checkout-layout">
                <form className="checkout-form" onSubmit={handleCheckout}>
                    <section className="checkout-section glass-panel">
                        <h2>Shipping Information</h2>
                        <div className="form-row">
                            <div className="form-group"><label>First Name</label><input type="text" required /></div>
                            <div className="form-group"><label>Last Name</label><input type="text" required /></div>
                        </div>
                        <div className="form-group"><label>Address Line 1</label><input type="text" required /></div>
                        <div className="form-group"><label>City / District</label><input type="text" required /></div>
                        <div className="form-row">
                            <div className="form-group"><label>Phone Number</label><input type="tel" required /></div>
                            <div className="form-group"><label>Postal Code</label><input type="text" /></div>
                        </div>
                    </section>

                    <section className="checkout-section glass-panel">
                        <h2>Payment Method</h2>
                        <div className="payment-options">
                            <label className={`payment-option ${paymentMethod === 'cod' ? 'active' : ''}`}>
                                <input type="radio" name="payment" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
                                <Banknote className="pay-icon" />
                                <span>Cash on Delivery</span>
                            </label>
                        </div>
                    </section>

                    <button type="submit" className="btn-primary w-full complete-order-btn">
                        Complete Order
                    </button>
                </form>

                <aside className="order-summary glass-panel">
                    <h2>Order Summary</h2>
                    {book ? (
                        <>
                            <div className="summary-item-card">
                                <img src={book.image} alt={book.title} />
                                <div className="summary-item-info">
                                    <h4>{book.title}</h4>
                                    <p>Qty: 1</p>
                                    <p className="summary-item-price">LKR {book.price.toLocaleString()}</p>
                                </div>
                            </div>

                            <div className="summary-breakdown">
                                <div className="breakdown-row"><span>Subtotal</span><span>LKR {book.price.toLocaleString()}</span></div>
                                <div className="breakdown-row"><span>Shipping</span><span>LKR {shippingCost.toLocaleString()}</span></div>
                                <div className="breakdown-row total"><span>Total</span><span>LKR {total.toLocaleString()}</span></div>
                            </div>
                        </>
                    ) : (
                        <div className="summary-breakdown">
                            <p>No items in cart.</p>
                        </div>
                    )}

                    <div className="secure-badge">
                        <ShieldCheck size={20} className="trust-icon" />
                        <span>256-bit SSL Secure Checkout</span>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default CheckoutPage;
