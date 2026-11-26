const express = require("express");
const router = express.Router();

const {
    requestMeetup,
    fetchBuyerMeetups,
    fetchSellerMeetups,
    changeMeetupStatus,
    cancelBuyerMeetup
} = require("../controllers/meetupController");

const authMiddleware = require("../middleware/authMiddleware");

// Create meetup request
router.post("/request", authMiddleware, requestMeetup);

// Get buyer's meetups
router.get("/buyer", authMiddleware, fetchBuyerMeetups);

// Get seller's meetup requests
router.get("/seller", authMiddleware, fetchSellerMeetups);

// Cancel meetup request (buyer only)
router.patch("/:id/cancel", authMiddleware, cancelBuyerMeetup);

// Update meetup status
router.patch("/:id/status", authMiddleware, changeMeetupStatus);

module.exports = router;