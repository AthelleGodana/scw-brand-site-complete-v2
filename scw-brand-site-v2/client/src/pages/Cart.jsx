import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { ordersAPI } from '../utils/api';
import './Cart.css';

export default function Cart() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cart, removeFromCart, updateCartItem, getCartTotal, clearCart } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    street: '',
    city: '',
    country: '',
    phone: '',
  });

  if (!user) {
    return (
      <div className="cart-page">
        <div className="container py-5 text-center">
          <h2 className="bebas mb-4">Please log in to view your cart</h2>
          <button className="btn btn-primary" onClick={() => navigate('/login')}>
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  const handleQuantityChange = (index, quantity) => {
    if (quantity > 0) {
      updateCartItem(index, quantity);
    }
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const items = cart.items.map(item => ({
        productId: item.productId._id,
        productName: item.productId.name,
        quantity: item.quantity,
        price: item.productId.price,
        customization: item.customization,
      }));

      const order = await ordersAPI.create(items, formData, getCartTotal());
      await clearCart();
      navigate(`/orders`);
    } catch (error) {
      alert('Failed to create order: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="cart-page">
        <div className="container py-5 text-center">
          <h2 className="bebas mb-4">Your cart is empty</h2>
          <p className="text-muted mb-4">Start shopping to add items to your cart</p>
          <button className="btn btn-primary" onClick={() => navigate('/shop')}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container py-5">
        <h1 className="bebas mb-5">Shopping Cart</h1>

        <div className="row g-4">
          {/* Cart Items */}
          <div className="col-lg-8">
            <div className="cart-items">
              {cart.items.map((item, index) => (
                <div key={index} className="cart-item card-hover mb-3">
                  <div className="row align-items-center">
                    <div className="col-md-3">
                      <img
                        src={item.productId.image}
                        alt={item.productId.name}
                        className="img-fluid rounded"
                      />
                    </div>
                    <div className="col-md-4">
                      <h5 className="bebas mb-2">{item.productId.name}</h5>
                      <p className="text-muted small mb-0">
                        Ksh {item.productId.price.toLocaleString()}
                      </p>
                    </div>
                    <div className="col-md-3">
                      <div className="input-group">
                        <button
                          className="btn btn-sm btn-outline-secondary"
                          onClick={() => handleQuantityChange(index, item.quantity - 1)}
                        >
                          −
                        </button>
                        <input
                          type="text"
                          className="form-control text-center"
                          value={item.quantity}
                          readOnly
                        />
                        <button
                          className="btn btn-sm btn-outline-secondary"
                          onClick={() => handleQuantityChange(index, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="col-md-2 text-end">
                      <p className="fw-bold mb-2">
                        Ksh {(item.productId.price * item.quantity).toLocaleString()}
                      </p>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => removeFromCart(index)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="col-lg-4">
            <div className="order-summary card-hover p-4">
              <h5 className="bebas mb-4">Order Summary</h5>

              <div className="summary-row mb-3">
                <span className="text-muted">Subtotal:</span>
                <span className="fw-bold">Ksh {getCartTotal().toLocaleString()}</span>
              </div>
              <div className="summary-row mb-3">
                <span className="text-muted">Shipping:</span>
                <span className="fw-bold text-success">FREE</span>
              </div>
              <div className="summary-row mb-4 border-top pt-3">
                <span className="fw-bold">Total:</span>
                <span className="fw-bold text-danger">Ksh {getCartTotal().toLocaleString()}</span>
              </div>

              {!showCheckout ? (
                <button
                  className="btn btn-primary w-100 mb-2"
                  onClick={() => setShowCheckout(true)}
                >
                  Proceed to Checkout
                </button>
              ) : (
                <form onSubmit={handleCheckout}>
                  <div className="mb-3">
                    <label className="form-label small">Street Address</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      required
                      value={formData.street}
                      onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small">City</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small">Country</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      required
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small">Phone</label>
                    <input
                      type="tel"
                      className="form-control form-control-sm"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-danger w-100"
                    disabled={loading}
                  >
                    {loading ? 'Processing...' : 'Place Order'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-secondary w-100 mt-2"
                    onClick={() => setShowCheckout(false)}
                  >
                    Back
                  </button>
                </form>
              )}

              <button
                className="btn btn-outline-secondary w-100 mt-3"
                onClick={() => navigate('/shop')}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
