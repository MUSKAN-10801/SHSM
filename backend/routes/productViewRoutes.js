const express = require("express");
const router = express.Router();

const {
    trackProductView,
    fetchSellerProductViews
} = require("../controllers/productViewController");

const authMiddleware = require("../middleware/authMiddleware");

// Optional authentication
const optionalAuthMiddleware =
    authMiddleware.optionalAuthMiddleware;

// Get seller's product views (login required)
router.get("/seller", authMiddleware, fetchSellerProductViews);

// Track a product view (login optional)
router.get("/:id", optionalAuthMiddleware, trackProductView);

module.exports = router;