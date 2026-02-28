import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { User, MapPin, Calendar, Star, Package, MessageSquare, AlertTriangle, Calculator, DollarSign, UploadCloud, History } from 'lucide-react';
import { mockBooks } from '../data/mockBooks';
import { UserContext } from '../context/UserContext';
import './ProfilePage.css';

const ProfilePage = () => {
    const { type, id } = useParams();

    const { roleMode, sellerStats, salesHistory, myListings, payCommission } = React.useContext(UserContext);

    // Mock User Data
    const isSeller = type === 'seller';
    const profileName = id === 'me' ? (isSeller ? 'My Book Store' : 'My Profile') : (id || 'User Profile');

    const displayedListings = (id === 'me' && isSeller) ? myListings : mockBooks.filter(b => b.sellerRating >= 4.5);
    const [activeTab, setActiveTab] = React.useState('listings');

    return (
        <div className="profile-container container">
            <div className="profile-header glass-panel">
                <div className="profile-cover"></div>
                <div className="profile-info-wrapper">
                    <div className="profile-avatar">
                        {profileName.charAt(0)}
                    </div>
                    <div className="profile-details">
                        <div className="profile-title-row">
                            <h1>{profileName}</h1>
                            <div className={`badge ${isSeller ? 'seller-badge' : 'buyer-badge'}`}>
                                {isSeller ? 'Verified Seller' : 'Registered Buyer'}
                            </div>
                        </div>

                        <div className="profile-meta">
                            <span><MapPin size={16} /> Colombo, Sri Lanka</span>
                            <span><Calendar size={16} /> Member since 2023</span>
                            {isSeller && (
                                <span><Star size={16} color="#f59e0b" fill="#f59e0b" /> 4.8 Rating (120 Reviews)</span>
                            )}
                        </div>
                    </div>
                    <div className="profile-actions">
                        {id !== 'me' && (
                            <button className="btn-secondary flex-center gap-2">
                                <MessageSquare size={18} /> Message
                            </button>
                        )}
                        {id === 'me' && (
                            <button className="btn-primary flex-center gap-2">
                                <User size={18} /> Edit Profile
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {isSeller && id === 'me' && (sellerStats.isRestricted || sellerStats.isSuspended) && (
                <div className="alert-banner error mb-6">
                    <AlertTriangle size={20} />
                    <div>
                        <strong>{sellerStats.isSuspended ? 'Account Suspended' : 'Action Required: Account Restricted'}</strong>
                        <p>
                            {sellerStats.isSuspended
                                ? "Your account has been suspended due to overdue commission balances exceeding 14 days. Please contact support."
                                : "Your outstanding commission balance exceeded LKR 300 for over 7 days. You cannot add new books until you clear the balance."}
                        </p>
                    </div>
                </div>
            )}

            <div className="profile-content">
                <aside className="profile-sidebar glass-panel">
                    <h3>About</h3>
                    <p className="bio-text">
                        {isSeller
                            ? "We are a premium bookstore in Sri Lanka offering the best collection of new and used books at affordable prices. We guarantee the quality of every book sold."
                            : "Avid reader and book collector. Always looking for good science fiction and history books."}
                    </p>

                    <div className="stats-grid">
                        <div className="stat-card">
                            <h4>{isSeller ? 'Total Sales (LKR)' : 'Books Bought'}</h4>
                            <p className="stat-value">{isSeller ? sellerStats.totalSales.toLocaleString() : '15'}</p>
                        </div>
                        {isSeller && (
                            <div className="stat-card">
                                <h4>Active Listings</h4>
                                <p className="stat-value">{displayedListings.length}</p>
                            </div>
                        )}
                    </div>
                </aside>

                <main className="profile-main glass-panel">
                    <div className="tab-header" style={{ display: 'flex', gap: '24px' }}>
                        <h3 className={`active-tab ${activeTab === 'listings' ? 'selected' : ''}`} onClick={() => setActiveTab('listings')} style={{ cursor: 'pointer' }}>
                            {isSeller ? <><Package size={18} /> Active Listings</> : <><User size={18} /> Recent Activity</>}
                        </h3>
                        {isSeller && id === 'me' && (
                            <h3 className={`active-tab ${activeTab === 'commission' ? 'selected' : ''}`} onClick={() => setActiveTab('commission')} style={{ cursor: 'pointer', color: activeTab === 'commission' ? 'var(--primary)' : 'var(--text-muted)' }}>
                                <Calculator size={18} /> Dashboard & Commission
                            </h3>
                        )}
                    </div>

                    <div className="tab-content">
                        {activeTab === 'listings' && (
                            isSeller ? (
                                displayedListings.length > 0 ? (
                                    <div className="seller-listings-grid">
                                        {displayedListings.map(book => (
                                            <Link to={`/item/${book.id}`} key={book.id} className="listing-card">
                                                <img src={book.image || "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop"} alt={book.title} />
                                                <div className="listing-info">
                                                    <h4 className="truncate">{book.title}</h4>
                                                    <p className="listing-price">LKR {book.price.toLocaleString()}</p>
                                                    <span className={`condition-sm ${book.condition === 'New' ? 'new' : 'used'}`}>
                                                        {book.condition}
                                                    </span>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="buyer-activity">
                                        <p className="empty-state">You have no active listings. Click 'Add Book' to get started.</p>
                                    </div>
                                )
                            ) : (
                                <div className="buyer-activity">
                                    <p className="empty-state">No recent public activity to show.</p>
                                </div>
                            )
                        )}

                        {activeTab === 'commission' && isSeller && id === 'me' && (
                            <div className="dashboard-view">
                                <div className="dashboard-grid">
                                    <div className="dash-card">
                                        <h5>Outstanding Commission Balance</h5>
                                        <div className="dash-value highlight">LKR {sellerStats.outstandingBalance.toLocaleString()}</div>
                                        <p className="dash-sub">Target threshold: LKR 300</p>
                                    </div>
                                    <div className="dash-card">
                                        <h5>Total Commission Paid</h5>
                                        <div className="dash-value">LKR {sellerStats.totalCommissionPaid.toLocaleString()}</div>
                                    </div>
                                    <div className="dash-card">
                                        <h5>Total Generated Sales</h5>
                                        <div className="dash-value primary">LKR {sellerStats.totalSales.toLocaleString()}</div>
                                    </div>
                                </div>

                                <div className="payment-action-box glass-panel mt-6">
                                    <h4><DollarSign size={20} /> Clear Outstanding Balance</h4>
                                    <p>Please transfer the outstanding balance to the Buybook admin bank account: <strong>BOC A/C 12345678 - Buybook Pvt Ltd</strong>.</p>

                                    <div className="upload-proof-area" onClick={() => payCommission(sellerStats.outstandingBalance)}>
                                        <UploadCloud size={32} />
                                        <span>Click here to mock-upload proof and clear balance</span>
                                    </div>
                                </div>

                                <div className="sales-history mt-6">
                                    <h4><History size={20} /> Recent Sales History</h4>
                                    <table className="history-table">
                                        <thead>
                                            <tr>
                                                <th>Ref ID</th>
                                                <th>Date</th>
                                                <th>Item Title</th>
                                                <th>Sale Price</th>
                                                <th>Commission (5%)</th>
                                                <th>Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {salesHistory.map(sale => (
                                                <tr key={sale.id}>
                                                    <td>#{sale.id}</td>
                                                    <td>{sale.date}</td>
                                                    <td>{sale.bookTitle}</td>
                                                    <td>LKR {sale.price.toLocaleString()}</td>
                                                    <td className="commission-text">LKR {sale.commission.toLocaleString()}</td>
                                                    <td><span className="status-badge">{sale.status}</span></td>
                                                </tr>
                                            ))}
                                            {salesHistory.length === 0 && (
                                                <tr><td colSpan="6" className="text-center">No sales yet</td></tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default ProfilePage;
