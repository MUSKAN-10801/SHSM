
const express = require("express");
const router = express.Router();

const {
    getProfile,
    updateProfile
} = require("../controllers/profileController");

const authMiddleware = require("../middleware/authMiddleware");

// Get profile
router.get("/", authMiddleware, getProfile);

// Update profile
router.patch("/", authMiddleware, updateProfile);

module.exports = router;
