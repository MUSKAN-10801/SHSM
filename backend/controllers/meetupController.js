const {
    createMeetup,
    getBuyerMeetups,
    getSellerMeetups,
    updateMeetupStatus,
    cancelMeetup
} = require("../models/Meetup");

const db = require("../config/db");

// Create a meetup request
const requestMeetup = (req, res) => {
    try {
        const buyerId = req.user.id;

        const {
            productId,
            location,
            meetupDate,
            meetupTime
        } = req.body;

        if (!productId || !location?.trim() ||
            !meetupDate?.trim() || !meetupTime?.trim()) {
            return res.status(400).json({
                message: "Please provide all meetup details"
            });
        }
        // Validate meetup date
const selectedDate = new Date(meetupDate);
const today = new Date();

today.setHours(0, 0, 0, 0);

if (
    isNaN(selectedDate.getTime()) ||
    selectedDate.toISOString().split("T")[0] !== meetupDate ||
    selectedDate < today
) {
    return res.status(400).json({
        message: "Please provide a valid future date"
    });
}

// Validate meetup time (24-hour format)
const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/;

if (!timeRegex.test(meetupTime)) {
    return res.status(400).json({
        message: "Please provide a valid time in HH:MM format"
    });
}

        const product = db.prepare(`
            SELECT * FROM products WHERE id = ?
        `).get(Number(productId));

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        if (product.status !== "Available") {
            return res.status(400).json({
                message: "This product is not available for meetup"
            });
        }

        if (product.sellerId === buyerId) {
            return res.status(400).json({
                message: "You cannot request a meetup for your own product"
            });
        }

        // Check for an existing active meetup request
const existingMeetup = db.prepare(`
    SELECT id FROM meetups
    WHERE productId = ?
    AND buyerId = ?
    AND status IN ('Pending', 'Accepted')
`).get(Number(productId), buyerId);

if (existingMeetup) {
    return res.status(409).json({
        message: "You already have an active meetup request for this product"
    });
}



        const result = createMeetup.run(
            Number(productId),
            buyerId,
            product.sellerId,
            location.trim(),
            meetupDate.trim(),
            meetupTime.trim()
        );

        res.status(201).json({
            message: "Meetup request created successfully",
            meetupId: result.lastInsertRowid
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create meetup request",
            error: error.message
        });
    }
};

// Get buyer's meetups
const fetchBuyerMeetups = (req, res) => {
    try {
        const meetups = getBuyerMeetups.all(req.user.id);

        res.status(200).json({
            message: "Buyer meetups fetched successfully",
            meetups
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch buyer meetups",
            error: error.message
        });
    }
};

// Get seller's meetup requests
const fetchSellerMeetups = (req, res) => {
    try {
        const meetups = getSellerMeetups.all(req.user.id);

        res.status(200).json({
            message: "Seller meetups fetched successfully",
            meetups
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch seller meetups",
            error: error.message
        });
    }
};

// Update meetup status
const changeMeetupStatus = (req, res) => {
    try {
        const meetupId = Number(req.params.id);
        const { status } = req.body || {};

        const allowedStatuses = [
            "Accepted",
            "Rejected",
            "Completed"
        ];

        if (!Number.isInteger(meetupId) || meetupId <= 0 ||
            !allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid meetup ID or status"
            });
        }

        const result = updateMeetupStatus.run(
            status,
            meetupId,
            req.user.id
        );

        if (result.changes === 0) {
            return res.status(404).json({
                message: "Meetup request not found"
            });
        }

        res.status(200).json({
            message: "Meetup status updated successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update meetup status",
            error: error.message
        });
    }
};

// Cancel meetup request (buyer only)
const cancelBuyerMeetup = (req, res) => {
    try {
        const meetupId = Number(req.params.id);

        if (!Number.isInteger(meetupId) || meetupId <= 0) {
            return res.status(400).json({
                message: "Invalid meetup ID"
            });
        }

        const result = cancelMeetup.run(
            meetupId,
            req.user.id
        );

        if (result.changes === 0) {
            return res.status(404).json({
                message: "Meetup not found or cannot be cancelled"
            });
        }

        res.status(200).json({
            message: "Meetup cancelled successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to cancel meetup",
            error: error.message
        });
    }
};

module.exports = {
    requestMeetup,
    fetchBuyerMeetups,
    fetchSellerMeetups,
    changeMeetupStatus,
    cancelBuyerMeetup
};
