import React, { createContext, useState, useEffect } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    // Simulating a logged-in user
    const [user, setUser] = useState({
        id: 1,
        name: 'Saman Perera',
        email: 'saman@example.com',
        joinedDate: '2023-01-15'
    });

    // Current UI Mode: 'buyer' or 'seller'
    const [roleMode, setRoleMode] = useState('buyer');

    // Seller specific data
    const [sellerStats, setSellerStats] = useState({
        totalSales: 24500, // LKR
        totalCommissionOwed: 24500 * 0.05, // 5% historically
        totalCommissionPaid: 1000,
        outstandingBalance: 225, // (1225 - 1000)
        paymentDueDate: null, // Date representing when the 7-day or 14-day limit hits if over 1000
        isRestricted: false, // 7 days overdue
        isSuspended: false, // 14 days overdue
    });

    const [salesHistory, setSalesHistory] = useState([
        { id: 101, date: '2023-11-20', bookTitle: 'Madol Doova', price: 850, commission: 850 * 0.05, status: 'Completed' },
        { id: 102, date: '2023-12-05', bookTitle: 'Amba Yaluwo', price: 750, commission: 750 * 0.05, status: 'Completed' },
        { id: 103, date: '2024-01-10', bookTitle: 'The Village in the Jungle', price: 1200, commission: 1200 * 0.05, status: 'Completed' }
    ]);

    // Custom listed books for this seller
    const [myListings, setMyListings] = useState([
        {
            id: 9991,
            title: "A Level Physics Past Papers",
            price: 1500,
            condition: "Used - Good",
            status: "Active"
        }
    ]);

    // Handle new incoming order (simulate a purchase taking place as an example)
    const addOrder = (orderAmount, bookTitle) => {
        const commission = orderAmount * 0.05;
        const newHistory = {
            id: Date.now(),
            date: new Date().toISOString().split('T')[0],
            bookTitle,
            price: orderAmount,
            commission,
            status: 'Completed' // or 'Pending'
        };

        setSalesHistory([newHistory, ...salesHistory]);

        setSellerStats(prev => {
            const newTotalSales = prev.totalSales + orderAmount;
            const newTotalCommission = prev.totalCommissionOwed + commission;
            const newOutstanding = prev.outstandingBalance + commission;

            let newDueDate = prev.paymentDueDate;
            if (newOutstanding >= 300 && !newDueDate) {
                // Set due date to 7 days from now
                const dueDate = new Date();
                dueDate.setDate(dueDate.getDate() + 7);
                newDueDate = dueDate.toISOString();
            }

            return {
                ...prev,
                totalSales: newTotalSales,
                totalCommissionOwed: newTotalCommission,
                outstandingBalance: newOutstanding,
                paymentDueDate: newDueDate
            };
        });
    };

    const payCommission = (amount) => {
        // In a real app this handles upload proof. For now we just deduct balance.
        setSellerStats(prev => {
            const newOutstanding = prev.outstandingBalance - amount;
            return {
                ...prev,
                totalCommissionPaid: prev.totalCommissionPaid + amount,
                outstandingBalance: Math.max(0, newOutstanding),
                paymentDueDate: newOutstanding < 300 ? null : prev.paymentDueDate,
                isRestricted: newOutstanding < 300 ? false : prev.isRestricted,
                isSuspended: newOutstanding < 300 ? false : prev.isSuspended
            }
        });
    }

    // Effect to check restrictions on mount or when stats change
    useEffect(() => {
        if (sellerStats.outstandingBalance >= 300 && sellerStats.paymentDueDate) {
            const today = new Date();
            const dueDate = new Date(sellerStats.paymentDueDate);

            const diffTime = today - dueDate;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            if (diffDays > 14) {
                setSellerStats(prev => ({ ...prev, isSuspended: true, isRestricted: true }));
            } else if (diffDays > 0) {
                setSellerStats(prev => ({ ...prev, isRestricted: true, isSuspended: false }));
            }
        }
    }, [sellerStats.outstandingBalance, sellerStats.paymentDueDate]);

    const toggleRole = () => {
        setRoleMode(prev => prev === 'buyer' ? 'seller' : 'buyer');
    };

    return (
        <UserContext.Provider value={{
            user,
            roleMode,
            toggleRole,
            sellerStats,
            salesHistory,
            myListings,
            setMyListings,
            addOrder,
            payCommission
        }}>
            {children}
        </UserContext.Provider>
    );
};
