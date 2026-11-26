
const {
    getUserById,
    updateUserProfile
} = require("../models/user");

// Get logged-in user's profile
const getProfile = (req, res) => {
    try {
        const user = getUserById.get(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "Profile fetched successfully",
            user
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch profile",
            error: error.message
        });
    }
};

// Update logged-in user's profile
const updateProfile = (req, res) => {
    try {
        const { name, studentId } = req.body;

        if (!name || !studentId) {
            return res.status(400).json({
                message: "Name and Student ID are required"
            });
        }

        updateUserProfile.run(
            name.trim(),
            studentId.trim(),
            req.user.id
        );

        const updatedUser = getUserById.get(req.user.id);

        res.status(200).json({
            message: "Profile updated successfully",
            user: updatedUser
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update profile",
            error: error.message
        });
    }
};

module.exports = {
    getProfile,
    updateProfile
};
