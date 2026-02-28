import React, { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { User, Store } from 'lucide-react';
import './RoleSwitcher.css';

const RoleSwitcher = () => {
    const { roleMode, toggleRole } = useContext(UserContext);

    return (
        <div className="role-switcher" onClick={toggleRole}>
            <div className={`switcher-bg ${roleMode === 'seller' ? 'is-seller' : ''}`}></div>
            <button className={`role-btn ${roleMode === 'buyer' ? 'active' : ''}`}>
                <User size={14} /> Buyer
            </button>
            <button className={`role-btn ${roleMode === 'seller' ? 'active' : ''}`}>
                <Store size={14} /> Seller
            </button>
        </div>
    );
};

export default RoleSwitcher;
