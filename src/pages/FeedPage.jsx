import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, Filter, Star, ShoppingCart, PlusCircle } from 'lucide-react';
import { mockBooks } from '../data/mockBooks';
import { UserContext } from '../context/UserContext';
import RoleSwitcher from '../components/RoleSwitcher';
import './FeedPage.css';

const FeedPage = () => {
    const { roleMode, sellerStats } = React.useContext(UserContext);
    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState('');
    const [conditionFilter, setConditionFilter] = useState('All');

    const filteredBooks = mockBooks.filter(book => {
        const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            book.author.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCondition = conditionFilter === 'All' ? true : book.condition.includes(conditionFilter);
        return matchesSearch && matchesCondition;
    });

    return (
        <div className="feed-container container">
            <header className="feed-header">
                <div className="logo">
                    <h1>Buybook</h1>
                </div>
                <div className="search-bar">
                    <input
                        type="text"
                        placeholder="Search by title or author..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button className="search-btn"><Search size={20} /></button>
                </div>

                <RoleSwitcher />

                <div className="user-menu">
                    {roleMode === 'seller' ? (
                        <>
                            {sellerStats.isSuspended ? (
                                <span className="badge" style={{ background: '#fee2e2', color: '#ef4444' }}>Suspended</span>
                            ) : (
                                <button
                                    className="btn-primary flex-center gap-2"
                                    onClick={() => navigate('/seller/add-book')}
                                >
                                    <PlusCircle size={18} /> Add Book
                                </button>
                            )}
                            <Link to="/profile/seller/me" className="nav-btn">Dashboard</Link>
                        </>
                    ) : (
                        <>
                            <Link to="/profile/buyer/me" className="nav-btn">My Profile</Link>
                            <button className="btn-primary flex-center gap-2">
                                <ShoppingCart size={18} /> Cart
                            </button>
                        </>
                    )}
                </div>
            </header>

            <div className="feed-layout">
                <aside className="filters-sidebar glass-panel">
                    <div className="filter-group">
                        <h3><Filter size={18} /> Condition</h3>
                        <ul>
                            {['All', 'New', 'Used'].map(cond => (
                                <li key={cond}>
                                    <label className="radio-label">
                                        <input
                                            type="radio"
                                            name="condition"
                                            checked={conditionFilter === cond}
                                            onChange={() => setConditionFilter(cond)}
                                        />
                                        <span>{cond}</span>
                                    </label>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="filter-group mt-6">
                        <h3>Categories</h3>
                        <ul>
                            {['Fiction', 'Education', 'Self-Help', 'Classic', 'Children'].map(cat => (
                                <li key={cat}>
                                    <label className="checkbox-label">
                                        <input type="checkbox" />
                                        <span>{cat}</span>
                                    </label>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="filter-group mt-6">
                        <h3>Price Range</h3>
                        <div className="price-inputs">
                            <input type="number" placeholder="Min" />
                            <span>-</span>
                            <input type="number" placeholder="Max" />
                        </div>
                        <button className="btn-secondary w-full mt-3">Apply</button>
                    </div>
                </aside>

                <main className="feed-grid">
                    {filteredBooks.map(book => (
                        <Link to={`/item/${book.id}`} key={book.id} className="book-card glass-panel">
                            <div className="book-image-container">
                                <img src={book.image} alt={book.title} className="book-image" />
                                <span className={`condition-badge ${book.condition === 'New' ? 'new' : 'used'}`}>
                                    {book.condition}
                                </span>
                            </div>
                            <div className="book-details">
                                <h3 className="book-title">{book.title}</h3>
                                <p className="book-author">by {book.author}</p>
                                <div className="book-price">LKR {book.price.toLocaleString()}</div>
                                <div className="book-meta">
                                    <span className="location"><MapPin size={14} /> {book.location}</span>
                                    <span className="seller-rating"><Star size={14} color="#f59e0b" fill="#f59e0b" /> {book.sellerRating}</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                    {filteredBooks.length === 0 && (
                        <div className="no-results">
                            <p>No books found matching your criteria.</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default FeedPage;
