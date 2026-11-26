const {
    recordProductView,
    getProductViewCount,
    getSellerProductViews
} = require("../models/ProductView");

const db = require("../config/db");

// Record a product view
const trackProductView = (req, res) => {
    try {
        const productId = Number(req.params.id);

        if (!Number.isInteger(productId) || productId <= 0) {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        const product = db.prepare(
            "SELECT id FROM products WHERE id = ?"
        ).get(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        const userId = req.user ? req.user.id : null;

        recordProductView.run(productId, userId);

        const views = getProductViewCount.get(productId);

        res.status(200).json({
            message: "Product view recorded successfully",
            totalViews: views.totalViews
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to record product view",
            error: error.message
        });
    }
};

// Get seller's product views
const fetchSellerProductViews = (req, res) => {
    try {
        const views = getSellerProductViews.all(req.user.id);

        res.status(200).json({
            message: "Product views fetched successfully",
            views
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch product views",
            error: error.message
        });
    }
};

module.exports = {
    trackProductView,
    fetchSellerProductViews
};