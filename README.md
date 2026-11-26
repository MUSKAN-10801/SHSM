# SHSM – Student Hub & Second-hand Marketplace

SHSM is a full-stack web application designed to help college students buy and sell second-hand products within their campus community.

## About the Project

Students often have books, stationery, electronics, and other useful items they no longer need. SHSM provides a common platform where students can list these products and connect with other students interested in buying them.

## Features

- User registration and login with JWT authentication
- Browse and view listed products
- Add, edit, and delete product listings
- Search products by name
- Filter products by category, condition, and price
- Add and remove products from wishlist
- Buyer-seller messaging
- Meetup requests and status management
- User profile viewing and editing

## Technology Stack

### Frontend
- React.js
- Vite
- HTML
- CSS
- JavaScript
- Axios

### Backend
- Node.js
- Express.js
- SQLite
- JWT Authentication

## Project Structure

```text
SHSM/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── database/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/MUSKAN-10801/SHSM.git
cd SHSM
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend folder and configure the required environment variables, including your JWT secret and server port, according to the backend code.

Start the backend:

```bash
node server