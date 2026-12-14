# Quick Bites — MERN Food Ordering Application

Quick Bites is a full-stack food ordering demo built with React, Vite, Node.js, Express and MongoDB/Mongoose.

## Features

- Responsive customer-facing home page and menu
- Food search and category filters
- Food details and persistent shopping cart
- Customer registration and login (passwords hashed with Node.js scrypt)
- JWT-based authenticated API requests
- Checkout with delivery address and Cash on Delivery
- Customer order history
- Admin dashboard, food CRUD and order-status management
- MongoDB-backed food, user and order records

## Requirements

- Node.js 20.19+ (Node 22 LTS recommended)
- MongoDB Atlas database or a local MongoDB server

## 1. Configure the backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and fill in your own values. Do not commit `.env`.

Required variables:

- `MONGO_URI`: your MongoDB connection string
- `JWT_SECRET`: a random secret with at least 32 characters
- `PORT`: normally `5000`
- `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`: used to create the admin account

Create the administrator account and sample menu items:

```bash
npm run create-admin
npm run seed-foods
```

The seed command only inserts sample foods when the foods collection is empty.

Start the API:

```bash
npm run dev
```

Health check: `http://localhost:5000/api/health`

## 2. Configure the frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Copy `frontend/.env.example` to `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000
```

Start React:

```bash
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`).

## 3. Admin access

Set `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in `backend/.env`, then run `npm run create-admin` from the backend folder. Log in through the normal Login page with that account. The Admin link appears for admin users.

## 4. Test the main flow

1. Open the menu and search/filter foods.
2. Add food to the cart and change quantities.
3. Register a customer account and log in.
4. Enter a delivery address and phone number, then place a Cash on Delivery order.
5. Open Orders to see the customer's order history.
6. Log in with the admin account and open Admin.
7. Add/edit/delete foods and update order statuses.

## Notes and limitations

- Food images are currently stored as public image URLs in MongoDB. Cloudinary/file upload and online payment gateway integration are not configured in this submission build because they require external account credentials.
- The demo uses Cash on Delivery; no payment is collected online.
- Before public deployment, configure production CORS, HTTPS, rate limiting, stronger validation, logging, backups and a production secret manager.
