
const Database = require("better-sqlite3");
const path = require("path");
const fs = require("fs");

// Create database directory if it doesn't exist
const dbFolder = path.join(__dirname, "../database");

if (!fs.existsSync(dbFolder)) {
    fs.mkdirSync(dbFolder, { recursive: true });
}

// Connect to database
const dbPath = path.join(dbFolder, "marketplace.db");
const db = new Database(dbPath);

db.pragma("foreign_keys = ON");

// Users table
db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        studentId TEXT UNIQUE NOT NULL,
        role TEXT DEFAULT 'student',
        isVerified INTEGER DEFAULT 0,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    );
`);

// Products table
db.exec(`
    CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        category TEXT,
        price REAL NOT NULL,
        condition TEXT,
        description TEXT,
        images TEXT,
        sellerId INTEGER NOT NULL,
        status TEXT DEFAULT 'Available'
            CHECK(status IN ('Available', 'Reserved', 'Sold')),
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (sellerId) REFERENCES users(id)
    );
`);

// Wishlist table
db.exec(`
    CREATE TABLE IF NOT EXISTS wishlist (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        userId INTEGER NOT NULL,
        productId INTEGER NOT NULL,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,

        FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (productId) REFERENCES products(id) ON DELETE CASCADE,

        UNIQUE(userId, productId)
    );
`);

// Messages table
db.exec(`
    CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        senderId INTEGER NOT NULL,
        receiverId INTEGER NOT NULL,
        productId INTEGER NOT NULL,
        message TEXT NOT NULL,
        isRead INTEGER DEFAULT 0,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,

        FOREIGN KEY (senderId) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (receiverId) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (productId) REFERENCES products(id) ON DELETE CASCADE
    );
`);

// Product Views Table
db.exec(`
    CREATE TABLE IF NOT EXISTS product_views (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        productId INTEGER NOT NULL,
        userId INTEGER,
        viewedAt DATETIME DEFAULT CURRENT_TIMESTAMP,

        FOREIGN KEY (productId) REFERENCES products(id)
            ON DELETE CASCADE,

        FOREIGN KEY (userId) REFERENCES users(id)
            ON DELETE SET NULL
    )
`);

// Meetups Table
db.exec(`
    CREATE TABLE IF NOT EXISTS meetups (
        id INTEGER PRIMARY KEY AUTOINCREMENT,

        productId INTEGER NOT NULL,
        buyerId INTEGER NOT NULL,
        sellerId INTEGER NOT NULL,

        location TEXT NOT NULL,
        meetupDate TEXT NOT NULL,
        meetupTime TEXT NOT NULL,

        status TEXT DEFAULT 'Pending'
        CHECK (
            status IN (
                'Pending',
                'Accepted',
                'Rejected',
                'Completed',
                'Cancelled'
            )
        ),

        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,

        FOREIGN KEY (productId) REFERENCES products(id)
            ON DELETE CASCADE,

        FOREIGN KEY (buyerId) REFERENCES users(id)
            ON DELETE CASCADE,

        FOREIGN KEY (sellerId) REFERENCES users(id)
            ON DELETE CASCADE
    )
`);

console.log("SQLite Database Connected Successfully!");
console.log("Users, Products, Wishlist, Messages, and Meetups tables created!");

module.exports = db;
