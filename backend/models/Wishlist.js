const db = require("../config/db");

// Add product to wishlist
const addToWishlist = db.prepare(`
    INSERT INTO wishlist (userId, productId)
    VALUES (?, ?)
`);

// Get user's wishlist
const getWishlist = db.prepare(`
    SELECT
        wishlist.id AS wishlistId,
        products.*,
        users.name AS sellerName
    FROM wishlist
    JOIN products ON wishlist.productId = products.id
    JOIN users ON products.sellerId = users.id
    WHERE wishlist.userId = ?
    ORDER BY wishlist.createdAt DESC
`);

// Remove product from wishlist
const removeFromWishlist = db.prepare(`
    DELETE FROM wishlist
    WHERE userId = ? AND productId = ?
`);

module.exports = {
    addToWishlist,
    getWishlist,
    removeFromWishlist
};