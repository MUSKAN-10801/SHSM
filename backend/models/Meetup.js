const db = require("../config/db");

// Create a meetup request
const createMeetup = db.prepare(`
    INSERT INTO meetups
    (productId, buyerId, sellerId, location, meetupDate, meetupTime)
    VALUES (?, ?, ?, ?, ?, ?)
`);

// Get meetups for buyer
const getBuyerMeetups = db.prepare(`
    SELECT
        meetups.*,
        products.name AS productName,
        users.name AS sellerName
    FROM meetups
    JOIN products ON meetups.productId = products.id
    JOIN users ON meetups.sellerId = users.id
    WHERE meetups.buyerId = ?
    ORDER BY meetups.createdAt DESC
`);

// Get meetups for seller
const getSellerMeetups = db.prepare(`
    SELECT
        meetups.*,
        products.name AS productName,
        users.name AS buyerName
    FROM meetups
    JOIN products ON meetups.productId = products.id
    JOIN users ON meetups.buyerId = users.id
    WHERE meetups.sellerId = ?
    ORDER BY meetups.createdAt DESC
`);

// Update meetup status
const updateMeetupStatus = db.prepare(`
    UPDATE meetups
    SET status = ?
    WHERE id = ?
    AND sellerId = ?
`);

// Cancel meetup request (buyer only)
const cancelMeetup = db.prepare(`
    UPDATE meetups
    SET status = 'Cancelled'
    WHERE id = ?
    AND buyerId = ?
    AND status IN ('Pending', 'Accepted')
`);

module.exports = {
    createMeetup,
    getBuyerMeetups,
    getSellerMeetups,
    updateMeetupStatus,
    cancelMeetup
};