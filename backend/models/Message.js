const db = require("../config/db");

// Send a message
const sendMessage = db.prepare(`
    INSERT INTO messages
    (senderId, receiverId, productId, message)
    VALUES (?, ?, ?, ?)
`);

// Get received messages
const getReceivedMessages = db.prepare(`
    SELECT
        messages.*,
        users.name AS senderName,
        products.name AS productName
    FROM messages
    JOIN users ON messages.senderId = users.id
    JOIN products ON messages.productId = products.id
    WHERE messages.receiverId = ?
    ORDER BY messages.createdAt DESC
`);

// Get sent messages
const getSentMessages = db.prepare(`
    SELECT
        messages.*,
        users.name AS receiverName,
        products.name AS productName
    FROM messages
    JOIN users ON messages.receiverId = users.id
    JOIN products ON messages.productId = products.id
    WHERE messages.senderId = ?
    ORDER BY messages.createdAt DESC
`);

// Get conversation between two users about a product
const getConversation = db.prepare(`
    SELECT
        messages.*,
        sender.name AS senderName,
        receiver.name AS receiverName
    FROM messages
    JOIN users AS sender ON messages.senderId = sender.id
    JOIN users AS receiver ON messages.receiverId = receiver.id
    WHERE messages.productId = ?
    AND (
        (messages.senderId = ? AND messages.receiverId = ?)
        OR
        (messages.senderId = ? AND messages.receiverId = ?)
    )
    ORDER BY messages.createdAt ASC
`);

// Mark message as read
const markMessageAsRead = db.prepare(`
    UPDATE messages
    SET isRead = 1
    WHERE id = ? AND receiverId = ?
`);

module.exports = {
    sendMessage,
    getReceivedMessages,
    getSentMessages,
    getConversation,
    markMessageAsRead
};