export const mockBooks = [
    {
        id: 1,
        title: "Test Book: Cheap & Used",
        author: "John Doe",
        price: 900, // 5% = 45 -> Below 300 threshold
        condition: "Used - Acceptable",
        location: "Colombo 03",
        seller: "My Book Store",
        sellerRating: 4.8,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop",
        category: "Fiction"
    },
    {
        id: 2,
        title: "Test Book: Expensive New Edition",
        author: "Jane Smith",
        price: 6500, // 5% = 325 -> Pushes over 300 threshold alone
        condition: "New",
        location: "Kandy",
        seller: "My Book Store",
        sellerRating: 5.0,
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=600&auto=format&fit=crop",
        category: "Classic"
    },
    {
        id: 3,
        title: "Test Book: Discounted Item",
        author: "A. Writer",
        price: 2500, // Discount handled in Add Book normally, but here's a set price
        condition: "Used - Like New",
        location: "Galle",
        seller: "My Book Store",
        sellerRating: 4.5,
        image: "https://images.unsplash.com/photo-1626618011162-811cabc3857d?q=80&w=600&auto=format&fit=crop",
        category: "Fantasy"
    },
    {
        id: 4,
        title: "Test Book: Other Seller's Book",
        author: "Educational Publications",
        price: 1500,
        condition: "Used - Good",
        location: "Nugegoda",
        seller: "Other Seller", // Shouldn't show in 'My Book Store' active listings initially
        sellerRating: 4.2,
        image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=600&auto=format&fit=crop",
        category: "Education"
    }
];
