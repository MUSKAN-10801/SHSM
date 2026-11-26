
const db = require("../config/db");

// Add a new product
const createProduct = db.prepare(`
    INSERT INTO products
    (name, category, price, condition, description, images, sellerId)
    VALUES (?, ?, ?, ?, ?, ?, ?)
`);

// Get all available products
const getAllProducts = db.prepare(`
    SELECT products.*, users.name AS sellerName
    FROM products
    JOIN users ON products.sellerId = users.id
    WHERE products.status = 'Available'
    ORDER BY products.createdAt DESC
`);

// Search products by name
const searchProducts = db.prepare(`
    SELECT products.*, users.name AS sellerName
    FROM products
    JOIN users ON products.sellerId = users.id
    WHERE products.status = 'Available'
    AND products.name LIKE ?
    ORDER BY products.createdAt DESC
`);

// Filter products by category
const filterProductsByCategory = db.prepare(`
    SELECT products.*, users.name AS sellerName
    FROM products
    JOIN users ON products.sellerId = users.id
    WHERE products.status = 'Available'
    AND products.category = ?
    ORDER BY products.createdAt DESC
`);

// Filter products by condition
const filterProductsByCondition = db.prepare(`
    SELECT products.*, users.name AS sellerName
    FROM products
    JOIN users ON products.sellerId = users.id
    WHERE products.status = 'Available'
    AND products.condition = ?
    ORDER BY products.createdAt DESC
`);

// Filter products by price range
const filterProductsByPrice = db.prepare(`
    SELECT products.*, users.name AS sellerName
    FROM products
    JOIN users ON products.sellerId = users.id
    WHERE products.status = 'Available'
    AND products.price BETWEEN ? AND ?
    ORDER BY products.price ASC
`);

// Get product by ID
const getProductById = db.prepare(`
    SELECT * FROM products WHERE id = ?
`);

// Update product
const updateProduct = db.prepare(`
    UPDATE products
    SET name = ?, category = ?, price = ?,
        condition = ?, description = ?
    WHERE id = ? AND sellerId = ?
`);

// Delete product
const deleteProduct = db.prepare(`
    DELETE FROM products
    WHERE id = ? AND sellerId = ?
`);

// Update product status
const updateProductStatus = db.prepare(`
    UPDATE products
    SET status = ?
    WHERE id = ? AND sellerId = ?
`);

module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    updateProductStatus,
    searchProducts,
    filterProductsByCategory,
    filterProductsByCondition,
    filterProductsByPrice
};
