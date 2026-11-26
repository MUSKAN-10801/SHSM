const express = require("express");
const router = express.Router();

const {
    addProductToWishlist,
    getUserWishlist,
    deleteProductFromWishlist
} = require("../controllers/wishlistController");

const authMiddleware = require("../middleware/authMiddleware");

// Add product to wishlist
router.post("/add", authMiddleware, addProductToWishlist);

// Get user's wishlist
router.get("/", authMiddleware, getUserWishlist);

// Remove product from wishlist
router.delete("/:productId", authMiddleware, deleteProductFromWishlist);

module.exports = router;