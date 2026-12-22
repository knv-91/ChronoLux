# ChronoLux

Luxury watch e-commerce platform built using **React, Vite, Node.js, Express, and MongoDB**.

## Features
- Modern luxury watch UI
- Product showcase
- Brand stories
- Wishlist
- User profile
- Authentication
- Cart and checkout flow
- Responsive design
- Fast Vite frontend

## Tech Stack
- React
- Vite
- Node.js
- Express
- MongoDB
- CSS

## INSTALLATION & RUN GUIDE

1. Install Frontend Dependencies
npm install

2. Install Backend Dependencies
cd backend
npm install

3. Create backend/.env

MONGO_URI=mongodb://127.0.0.1:27017/chronoluxDB
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
PAYPAL_CLIENT_ID=your_paypal_client_id

4. Start MongoDB
mongod

5. Start Backend
cd backend
npm start

OR
node server.js

Expected Output:
MongoDB Connected
Server running on port 5000

6. Start Frontend
cd frontend
npm run dev

Expected Output:
Local: http://localhost:5173

7. Open Browser
http://localhost:5173

Required Frontend Packages:
npm install react-router-dom
npm install axios
npm install @paypal/react-paypal-js
npm install react-icons

Required Backend Packages:
npm install express
npm install mongoose
npm install cors
npm install bcryptjs
npm install jsonwebtoken
npm install dotenv
npm install nodemailer

Quick Start:

# Terminal 1
cd backend
npm install
npm start

# Terminal 2
npm install
npm run dev

Visit:
http://localhost:5173
