
const {
    sendMessage,
    getReceivedMessages,
    getSentMessages,
    getConversation,
    markMessageAsRead
} = require("../models/Message");

const db = require("../config/db");

// Send a message
const createMessage = (req, res) => {
    try {
        const senderId = req.user.id;
        const { productId, message, receiverId } = req.body;

        if (!productId || !Number.isInteger(Number(productId)) ||
            Number(productId) <= 0 || !message || !message.trim()) {
            return res.status(400).json({
                message: "Please provide a valid product ID and message"
            });
        }

        const product = db.prepare(
            "SELECT * FROM products WHERE id = ?"
        ).get(Number(productId));

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        let finalReceiverId;

        // Buyer sends message to product seller
        if (senderId !== product.sellerId) {
            finalReceiverId = product.sellerId;
        } else {
            // Seller replies to a buyer
            finalReceiverId = Number(receiverId);

            if (!Number.isInteger(finalReceiverId) || finalReceiverId <= 0) {
                return res.status(400).json({
                    message: "Please provide a valid receiver ID"
                });
            }

            const previousMessage = db.prepare(`
                SELECT id FROM messages
                WHERE senderId = ?
                AND receiverId = ?
                AND productId = ?
            `).get(finalReceiverId, senderId, Number(productId));

            if (!previousMessage) {
                return res.status(403).json({
                    message: "You can only reply to buyers who contacted you"
                });
            }
        }

        if (senderId === finalReceiverId) {
            return res.status(400).json({
                message: "You cannot message yourself"
            });
        }

        sendMessage.run(
            senderId,
            finalReceiverId,
            Number(productId),
            message.trim()
        );

        res.status(201).json({
            message: "Message sent successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to send message",
            error: error.message
        });
    }
};

// Get received messages
const fetchReceivedMessages = (req, res) => {
    try {
        const messages = getReceivedMessages.all(req.user.id);

        res.status(200).json({
            message: "Received messages fetched successfully",
            messages
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch received messages",
            error: error.message
        });
    }
};

// Get sent messages
const fetchSentMessages = (req, res) => {
    try {
        const messages = getSentMessages.all(req.user.id);

        res.status(200).json({
            message: "Sent messages fetched successfully",
            messages
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch sent messages",
            error: error.message
        });
    }
};

// Get conversation
const fetchConversation = (req, res) => {
    try {
        const productId = Number(req.params.productId);
        const otherUserId = Number(req.params.otherUserId);
        const currentUserId = req.user.id;

        if (!Number.isInteger(productId) || productId <= 0 ||
            !Number.isInteger(otherUserId) || otherUserId <= 0 ||
            otherUserId === currentUserId) {
            return res.status(400).json({
                message: "Invalid conversation details"
            });
        }

        const participant = db.prepare(`
            SELECT id FROM messages
            WHERE productId = ?
            AND (
                (senderId = ? AND receiverId = ?)
                OR
                (senderId = ? AND receiverId = ?)
            )
            LIMIT 1
        `).get(
            productId,
            currentUserId,
            otherUserId,
            otherUserId,
            currentUserId
        );

        if (!participant) {
            return res.status(404).json({
                message: "Conversation not found"
            });
        }

        const conversation = getConversation.all(
            productId,
            currentUserId,
            otherUserId,
            otherUserId,
            currentUserId
        );

        res.status(200).json({
            message: "Conversation fetched successfully",
            conversation
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch conversation",
            error: error.message
        });
    }
};

// Mark message as read
const readMessage = (req, res) => {
    try {
        const messageId = Number(req.params.id);

        if (!Number.isInteger(messageId) || messageId <= 0) {
            return res.status(400).json({
                message: "Invalid message ID"
            });
        }

        const result = markMessageAsRead.run(
            messageId,
            req.user.id
        );

        if (result.changes === 0) {
            return res.status(404).json({
                message: "Message not found"
            });
        }

        res.status(200).json({
            message: "Message marked as read"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to mark message as read",
            error: error.message
        });
    }
};

module.exports = {
    createMessage,
    fetchReceivedMessages,
    fetchSentMessages,
    fetchConversation,
    readMessage
};
