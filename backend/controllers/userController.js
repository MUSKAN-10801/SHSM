
const { createUser, findUserByEmail } = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Student Registration
const registerUser = async (req, res) => {
    try {
        const { name, email, password, studentId } = req.body;

        if (!name || !email || !password || !studentId) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingUser = findUserByEmail.get(email);

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const result = createUser.run(
            name,
            email,
            hashedPassword,
            studentId,
            "student"
        );

        res.status(201).json({
            message: "Registration successful",
            userId: result.lastInsertRowid
        });

    } catch (error) {
        res.status(500).json({
            message: "Registration failed",
            error: error.message
        });
    }
};

// Student Login
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = findUserByEmail.get(email);

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            message: "Login successful",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Login failed",
            error: error.message
        });
    }
};

module.exports = {
    registerUser,
    loginUser
};
