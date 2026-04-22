# SCW — She Can What | Official Brand Site

A full-featured e-commerce website for the SCW creative collective, built with React, Node.js, Express, and MongoDB.

## Features

- **Home Page**: Hero section with grain texture overlay animation and featured products
- **Navigation**: Sticky navbar with mobile hamburger menu
- **Vlogs Section**: Embedded YouTube videos showcasing SCW episodes
- **Shop**: Product grid with hover effects, filtering, and cart functionality
- **Loyalty Program**: Tier system (Bronze/Silver/Gold) with rewards and benefits
- **User Authentication**: Register, login, and user profiles
- **Shopping Cart**: Add/remove items, quantity management, and checkout
- **Order Management**: View order history with status tracking
- **Responsive Design**: Mobile-first Bootstrap grid layout
- **Custom Styling**: Bebas Neue and DM Sans typography with dark theme

## Tech Stack

- **Frontend**: React 19, React Router, Bootstrap 5
- **Backend**: Node.js, Express 4
- **Database**: MongoDB with Mongoose
- **Build Tool**: Vite
- **Styling**: Bootstrap CSS, Custom CSS with CSS variables

## Installation

### Prerequisites

- Node.js (v16+)
- MongoDB (local or Atlas)
- npm or pnpm

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd scw-brand-site-v2
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Create environment variables**
   Create a `.env` file in the root directory:
   ```
   NODE_ENV=development
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/scw-brand
   JWT_SECRET=your_jwt_secret_key_here
   VITE_API_URL=http://localhost:3000
   ```

4. **Start MongoDB**
   ```bash
   mongod
   ```

5. **Run development servers**
   
   Terminal 1 - Backend:
   ```bash
   npm run dev
   ```
   
   Terminal 2 - Frontend (in another terminal):
   ```bash
   npm run dev:frontend
   ```

   The frontend will be available at `http://localhost:5173`
   The backend API will be available at `http://localhost:3000/api`

## Project Structure

```
scw-brand-site-v2/
├── server/
│   ├── index.js                 # Express server entry point
│   ├── models/                  # Mongoose models
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── routes/                  # API routes
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── cart.js
│   │   └── orders.js
│   └── middleware/
│       └── auth.js              # JWT authentication
├── client/
│   ├── index.html               # HTML entry point
│   └── src/
│       ├── main.jsx             # React entry point
│       ├── App.jsx              # Main app component
│       ├── index.css            # Global styles
│       ├── pages/               # Page components
│       │   ├── Home.jsx
│       │   ├── Vlogs.jsx
│       │   ├── Shop.jsx
│       │   ├── Loyalty.jsx
│       │   ├── Cart.jsx
│       │   ├── Orders.jsx
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   └── NotFound.jsx
│       ├── components/          # Reusable components
│       │   ├── Navigation.jsx
│       │   └── Footer.jsx
│       ├── contexts/            # React contexts
│       │   ├── AuthContext.jsx
│       │   └── CartContext.jsx
│       └── utils/
│           └── api.js           # API utility functions
├── vite.config.js               # Vite configuration
├── package.json
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/featured` - Get featured products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add item to cart
- `POST /api/cart/remove/:itemIndex` - Remove item from cart
- `POST /api/cart/clear` - Clear cart
- `PUT /api/cart/update/:itemIndex` - Update item quantity

### Orders
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create order
- `PUT /api/orders/:id/status` - Update order status (admin)

## Database Models

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (user/admin),
  loyaltyPoints: Number,
  loyaltyTier: String (bronze/silver/gold),
  createdAt: Date,
  updatedAt: Date
}
```

### Product
```javascript
{
  name: String,
  description: String,
  price: Number,
  category: String,
  image: String,
  tag: String,
  stock: Number,
  featured: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Cart
```javascript
{
  userId: ObjectId (ref: User),
  items: [{
    productId: ObjectId (ref: Product),
    quantity: Number,
    customization: {
      size: String,
      color: String,
      notes: String
    }
  }],
  createdAt: Date,
  updatedAt: Date
}
```

### Order
```javascript
{
  userId: ObjectId (ref: User),
  userEmail: String,
  totalPrice: Number,
  status: String (pending/confirmed/shipped/completed/cancelled),
  items: [{
    productId: ObjectId,
    productName: String,
    quantity: Number,
    price: Number,
    customization: Object
  }],
  shippingAddress: {
    street: String,
    city: String,
    country: String,
    phone: String
  },
  createdAt: Date,
  updatedAt: Date
}
```

## Loyalty Tiers

### Bronze (0-499 points)
- 1 point per Ksh spent
- Birthday discount
- Early access to drops
- Exclusive member badge

### Silver (500-1499 points)
- 1.5 points per Ksh spent
- 10% loyalty discount
- Free shipping
- Exclusive merchandise
- Priority support

### Gold (1500+ points)
- 2 points per Ksh spent
- 20% loyalty discount
- Free shipping always
- VIP event invitations
- Exclusive Gold merchandise
- Personal shopping assistant

## Building for Production

```bash
npm run build
npm start
```

The application will be available at `http://localhost:3000`

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NODE_ENV` | Environment (development/production) |
| `PORT` | Server port (default: 3000) |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for JWT signing |
| `VITE_API_URL` | API base URL for frontend |

## Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## License

This project is proprietary to SCW — She Can What.

## Support

For support, contact the SCW team or create an issue in the repository.

---

**Made with ❤️ in Nairobi by SCW**
