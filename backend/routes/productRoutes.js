const express = require("express");
const router = express.Router();

const {
    addProduct,
    getProducts,
    getProduct,
    editProduct,
    removeProduct,
    changeProductStatus,
    searchProductsByName,
    filterProducts,
    filterProductsByConditionHandler,
    filterProductsByPriceHandler
} = require("../controllers/productController");

const authMiddleware = require("../middleware/authMiddleware");

// Add product
router.post("/add", authMiddleware, addProduct);

// Get all products
router.get("/", getProducts);


// Update product
router.put("/:id", authMiddleware, editProduct);

// Delete product
router.delete("/:id", authMiddleware, removeProduct);

// Update product status
router.patch("/:id/status", authMiddleware, changeProductStatus);

// Search products by name
router.get("/search", searchProductsByName);

// Filter products by category
router.get("/filter", filterProducts);

// Filter products by condition
router.get("/filter-condition", filterProductsByConditionHandler);

// Filter products by price range
router.get("/filter-price", filterProductsByPriceHandler);

// Get product by ID
router.get("/:id", getProduct);

module.exports = router;