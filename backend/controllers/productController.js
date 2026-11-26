const {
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
} = require("../models/Product");

// Add a new product
const addProduct = (req, res) => {
    try {
        const {
            name,
            category,
            price,
            condition,
            description,
            images
        } = req.body;

        if (!name || !price) {
            return res.status(400).json({
                message: "Product name and price are required"
            });
        }

        const result = createProduct.run(
            name,
            category || "",
            Number(price),
            condition || "",
            description || "",
            JSON.stringify(images || []),
            req.user.id
        );

        res.status(201).json({
            message: "Product added successfully",
            productId: result.lastInsertRowid
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to add product",
            error: error.message
        });
    }
};

// Get all available products
const getProducts = (req, res) => {
    try {
        const products = getAllProducts.all();

        // Convert images from JSON string to array
        const formattedProducts = products.map(product => ({
            ...product,
            images: JSON.parse(product.images || "[]")
        }));

        res.status(200).json({
            message: "Products fetched successfully",
            products: formattedProducts
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch products",
            error: error.message
        });
    }
};

// Search products by name
const searchProductsByName = (req, res) => {
    try {
        const { name } = req.query;

        if (!name || !name.trim()) {
            return res.status(400).json({
                message: "Please provide a product name to search"
            });
        }

        const products = searchProducts.all(`%${name.trim()}%`);

        const formattedProducts = products.map(product => ({
            ...product,
            images: JSON.parse(product.images || "[]")
        }));

        res.status(200).json({
            message: "Search results fetched successfully",
            products: formattedProducts
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to search products",
            error: error.message
        });
    }
};

// Filter products by category
const filterProducts = (req, res) => {
    try {
        const { category } = req.query;

        if (!category || !category.trim()) {
            return res.status(400).json({
                message: "Please provide a category to filter"
            });
        }

        const products = filterProductsByCategory.all(category.trim());

        const formattedProducts = products.map(product => ({
            ...product,
            images: JSON.parse(product.images || "[]")
        }));

        res.status(200).json({
            message: "Products filtered successfully",
            products: formattedProducts
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to filter products",
            error: error.message
        });
    }
};

// Get product by ID
const getProduct = (req, res) => {
    try {
        const { id } = req.params;

        const product = getProductById.get(id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        product.images = JSON.parse(product.images || "[]");

        res.status(200).json({
            message: "Product fetched successfully",
            product
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch product",
            error: error.message
        });
    }
};
// Update product
const editProduct = (req, res) => {
    try {
        const { id } = req.params;

        const {
            name,
            category,
            price,
            condition,
            description
        } = req.body;

        if (!name || !price) {
            return res.status(400).json({
                message: "Product name and price are required"
            });
        }

        const result = updateProduct.run(
            name,
            category || "",
            Number(price),
            condition || "",
            description || "",
            id,
            req.user.id
        );

        if (result.changes === 0) {
            return res.status(404).json({
                message: "Product not found or you are not the owner"
            });
        }

        res.status(200).json({
            message: "Product updated successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update product",
            error: error.message
        });
    }
};

// Delete product
const removeProduct = (req, res) => {
    try {
        const { id } = req.params;

        const result = deleteProduct.run(
            id,
            req.user.id
        );

        if (result.changes === 0) {
            return res.status(404).json({
                message: "Product not found or you are not the owner"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete product",
            error: error.message
        });
    }
};

// Update product status
const changeProductStatus = (req, res) => {
    try {
        const { id } = req.params;
        if (!req.body) {
    return res.status(400).json({
        message: "Request body is missing. Please send JSON."
    });
}

const { status } = req.body;

        // Check allowed statuses
        const allowedStatuses = ["Available", "Reserved", "Sold"];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid status. Use Available, Reserved, or Sold."
            });
        }

        // Update status in database
        const result = updateProductStatus.run(
            status,
            id,
            req.user.id
        );

        if (result.changes === 0) {
            return res.status(404).json({
                message: "Product not found or you are not the owner"
            });
        }

        res.status(200).json({
            message: "Product status updated successfully",
            status: status
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update product status",
            error: error.message
        });
    }
};

// Filter products by condition
const filterProductsByConditionHandler = (req, res) => {
    try {
        const { condition } = req.query;

        if (!condition || !condition.trim()) {
            return res.status(400).json({
                message: "Please provide a condition to filter"
            });
        }

        const products = filterProductsByCondition.all(condition.trim());

        const formattedProducts = products.map(product => ({
            ...product,
            images: JSON.parse(product.images || "[]")
        }));

        res.status(200).json({
            message: "Products filtered successfully by condition",
            products: formattedProducts
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to filter products by condition",
            error: error.message
        });
    }
};

// Filter products by price range
const filterProductsByPriceHandler = (req, res) => {
    try {
        const { minPrice, maxPrice } = req.query;

        if (minPrice === undefined || maxPrice === undefined) {
            return res.status(400).json({
                message: "Please provide both minimum and maximum prices"
            });
        }

        const min = Number(minPrice);
        const max = Number(maxPrice);

        if (
            !Number.isFinite(min) ||
            !Number.isFinite(max) ||
            min < 0 ||
            max < min
        ) {
            return res.status(400).json({
                message: "Please provide a valid price range"
            });
        }

        const products = filterProductsByPrice.all(min, max);

        const formattedProducts = products.map(product => ({
            ...product,
            images: JSON.parse(product.images || "[]")
        }));

        res.status(200).json({
            message: "Products filtered successfully by price",
            products: formattedProducts
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to filter products by price",
            error: error.message
        });
    }
};

module.exports = {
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
};