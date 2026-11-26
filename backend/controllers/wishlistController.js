const {
    addToWishlist,
    getWishlist,
    removeFromWishlist
} = require("../models/Wishlist");

const db = require("../config/db");

// Add product to wishlist
const addProductToWishlist = (req, res) => {
    try {
        const userId = req.user.id;
        const { productId } = req.body;

        if (!productId || !Number.isInteger(Number(productId)) || Number(productId) <= 0) {
            return res.status(400).json({
                message: "Please provide a valid product ID"
            });
        }

        // Check whether product exists
        const product = db.prepare(
            "SELECT * FROM products WHERE id = ?"
        ).get(Number(productId));

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        if (product.status !== "Available") {
            return res.status(400).json({
                message: "Only available products can be added to wishlist"
            });
        }

        if (product.sellerId === userId) {
            return res.status(400).json({
                message: "You cannot add your own product to wishlist"
            });
        }

        addToWishlist.run(userId, Number(productId));

        res.status(201).json({
            message: "Product added to wishlist successfully"
        });

    } catch (error) {
        if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
            return res.status(409).json({
                message: "Product is already in your wishlist"
            });
        }

        res.status(500).json({
            message: "Failed to add product to wishlist",
            error: error.message
        });
    }
};

// Get user's wishlist
const getUserWishlist = (req, res) => {
    try {
        const userId = req.user.id;

        const wishlist = getWishlist.all(userId);

        const formattedWishlist = wishlist.map(product => ({
            ...product,
            images: JSON.parse(product.images || "[]")
        }));

        res.status(200).json({
            message: "Wishlist fetched successfully",
            wishlist: formattedWishlist
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch wishlist",
            error: error.message
        });
    }
};

// Remove product from wishlist
const deleteProductFromWishlist = (req, res) => {
    try {
        const userId = req.user.id;
        const { productId } = req.params;

        const result = removeFromWishlist.run(userId, productId);

        if (result.changes === 0) {
            return res.status(404).json({
                message: "Product not found in your wishlist"
            });
        }

        res.status(200).json({
            message: "Product removed from wishlist successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to remove product from wishlist",
            error: error.message
        });
    }
};

module.exports = {
    addProductToWishlist,
    getUserWishlist,
    deleteProductFromWishlist
};
