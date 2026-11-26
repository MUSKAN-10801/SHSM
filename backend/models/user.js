
const db = require("../config/db");

// Create a new user
const createUser = db.prepare(`
    INSERT INTO users (name, email, password, studentId, role)
    VALUES (?, ?, ?, ?, ?)
`);

// Find user by email
const findUserByEmail = db.prepare(`
    SELECT * FROM users WHERE email = ?
`);

// Find user profile by ID (never return password)
const getUserById = db.prepare(`
    SELECT id, name, email, studentId, role
    FROM users
    WHERE id = ?
`);

// Update user profile
const updateUserProfile = db.prepare(`
    UPDATE users
    SET name = ?, studentId = ?
    WHERE id = ?
`);

module.exports = {
    createUser,
    findUserByEmail,
    getUserById,
    updateUserProfile
};