const db = require("../config/db");

// Record a product view
const recordProductView = db.prepare(`
    INSERT INTO product_views (productId, userId)
    VALUES (?, ?)
`);

// Get total views for a product
const getProductViewCount = db.prepare(`
    SELECT COUNT(*) AS totalViews
    FROM product_views
    WHERE productId = ?
`);

// Get views for all products of a seller
const getSellerProductViews = db.prepare(`
    SELECT
        products.id AS productId,
        products.name AS productName,
        COUNT(product_views.id) AS totalViews
    FROM products
    LEFT JOIN product_views
        ON products.id = product_views.productId
    WHERE products.sellerId = ?
    GROUP BY products.id
    ORDER BY totalViews DESC
`);

module.exports = {
    recordProductView,
    getProductViewCount,
    getSellerProductViews
};