
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());


// Authentication routes
app.use("/api/auth", require("./routes/authRoutes"));

// Product routes
app.use("/api/products", require("./routes/productRoutes"));

// Wishlist routes
app.use("/api/wishlist", require("./routes/wishlistRoutes"));

// Message routes
app.use("/api/messages", require("./routes/messageRoutes"));

// Product View routes
app.use("/api/product-views", require("./routes/productViewRoutes"));

// Meetup routes
app.use("/api/meetups", require("./routes/meetupRoutes"));

// Profile routes
app.use("/api/profile", require("./routes/profileRoutes"));

// Home route
app.get("/", (req, res) => {
    res.send("Student Marketplace API is running!");
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
