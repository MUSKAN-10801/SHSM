
const express = require("express");
const router = express.Router();

const {
    createMessage,
    fetchReceivedMessages,
    fetchSentMessages,
    fetchConversation,
    readMessage
} = require("../controllers/messageController");

const authMiddleware = require("../middleware/authMiddleware");

// Send a message
router.post("/send", authMiddleware, createMessage);

// Get received messages
router.get("/received", authMiddleware, fetchReceivedMessages);

// Get sent messages
router.get("/sent", authMiddleware, fetchSentMessages);

// Get conversation between two users about a product
router.get("/conversation/:productId/:otherUserId", authMiddleware, fetchConversation);

// Mark message as read
router.patch("/:id/read", authMiddleware, readMessage);

module.exports = router;
