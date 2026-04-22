# SCW Brand Website - Complete Setup Guide

## Overview
This is a full-featured e-commerce website for SCW (She Can What) with MongoDB, Express, React, and Node.js. The site includes product catalog, shopping cart, checkout with M-Pesa payment, admin dashboard, loyalty program, and more.

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud - MongoDB Atlas)
- npm or yarn

## Installation

### 1. Extract the Project
```bash
unzip scw-brand-site-complete.zip
cd scw-brand-site-v2
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Environment Setup
Create a `.env` file in the root directory with the following variables:

```
MONGODB_URI=mongodb://localhost:27017/scw-brand
PORT=3000
NODE_ENV=development
JWT_SECRET=your-super-secret-jwt-key-here
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
MPESA_CONSUMER_KEY=your-mpesa-key
MPESA_CONSUMER_SECRET=your-mpesa-secret
MPESA_SHORTCODE=your-shortcode
MPESA_PASSKEY=your-passkey
VITE_API_URL=http://localhost:3000/api
```

## Running the Application

### Development Mode
```bash
# Terminal 1: Start backend
npm run dev:server

# Terminal 2: Start frontend
npm run dev:client
```

Frontend: http://localhost:5173
Backend: http://localhost:3000/api

### Production Build
```bash
npm run build
npm start
```

## Features Included

### Customer Features
✓ Product catalog with search and filters
✓ Shopping cart management
✓ Multi-step checkout
✓ M-Pesa, Card, and Bank Transfer payments
✓ Order tracking and history
✓ Loyalty program (Bronze/Silver/Gold tiers)
✓ User accounts and authentication
✓ Wishlist functionality
✓ Product reviews and ratings
✓ Email order confirmations and receipts

### Admin Features
✓ Dashboard with sales metrics
✓ Product management (CRUD)
✓ Order management and status updates
✓ Sales analytics and charts
✓ User management
✓ Inventory tracking

### Technical Features
✓ JWT authentication
✓ MongoDB database
✓ RESTful API
✓ Email notifications
✓ M-Pesa payment integration
✓ Responsive Bootstrap design
✓ Dark theme with custom CSS
✓ Admin role-based access control

## Project Structure

```
scw-brand-site-v2/
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── contexts/      # Auth & Cart contexts
│   │   └── utils/         # API utilities
│   └── index.html
├── server/                 # Express backend
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API endpoints
│   ├── middleware/        # Auth middleware
│   ├── services/          # Email, SMS, Payment
│   └── index.js
├── package.json
└── .env                    # Configuration
```

## Key API Endpoints

**Authentication**
- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/logout

**Products**
- GET /api/products
- GET /api/products/:id
- GET /api/products/search?q=query

**Cart**
- GET /api/cart
- POST /api/cart/add
- PUT /api/cart/:itemId
- DELETE /api/cart/:itemId

**Checkout**
- POST /api/checkout/create-order
- POST /api/checkout/initiate-mpesa
- GET /api/checkout/order/:id

**Admin**
- GET /api/admin/stats
- GET /api/admin/orders
- GET /api/admin/products
- GET /api/admin/analytics/sales

## Database Models

**User** - id, name, email, role, loyaltyPoints, loyaltyTier
**Product** - id, name, price, description, image, stock, featured
**Order** - id, userId, items, totalPrice, status, paymentMethod
**Cart** - id, userId, items, totalPrice

## Customization Guide

### Add New Products
1. Admin Dashboard → Products → Add Product
2. Fill in details and save

### Change Theme Colors
Edit `client/src/index.css` CSS variables:
```css
:root {
  --red: #e8231a;
  --gold: #d4af37;
  --silver: #c0c0c0;
  --bronze: #cd7f32;
}
```

### Configure Payment Methods
Edit `server/routes/checkout.js` to add/modify payment options

### Customize Email Templates
Edit `server/services/emailService.js` email templates

## Troubleshooting

**MongoDB Connection Error**
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- For Atlas, whitelist your IP

**Email Not Sending**
- Enable "Less secure apps" for Gmail
- Use app-specific password
- Verify EMAIL_USER and EMAIL_PASSWORD

**M-Pesa Payment Issues**
- Verify M-Pesa credentials
- Check callback URL is accessible
- Ensure phone format: 254712345678

**Port 3000 Already in Use**
```bash
lsof -ti:3000 | xargs kill -9
```

## Deployment Options

**Heroku**
```bash
heroku create app-name
heroku config:set MONGODB_URI=your-uri
git push heroku main
```

**Railway/Render**
- Connect GitHub repo
- Add environment variables
- Deploy

## Admin Access

To create an admin user:
1. Register a new account
2. Update user role in MongoDB:
```javascript
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

Then access admin panel at `/admin`

## Support Resources

- MongoDB: https://docs.mongodb.com
- Express: https://expressjs.com
- React: https://react.dev
- Vite: https://vitejs.dev
- Bootstrap: https://getbootstrap.com

---

Version 1.0.0 | March 2026
