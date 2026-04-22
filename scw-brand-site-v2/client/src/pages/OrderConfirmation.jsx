import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { checkoutAPI } from '../utils/adminApi';
import './OrderConfirmation.css';

export default function OrderConfirmation() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { clearCart } = useCart();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const fetchOrder = async () => {
      try {
        setLoading(true);
        const data = await checkoutAPI.getOrder(orderId);
        setOrder(data);
        clearCart();
      } catch (error) {
        console.error('Error fetching order:', error);
      } finally {
        setLoading(false);
      }
    };

    if (orderId) {
      fetchOrder();
    }
  }, [orderId, isAuthenticated, navigate, clearCart]);

  if (loading) {
    return (
      <div className="confirmation-container">
        <div className="text-center py-5">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="confirmation-container">
        <div className="confirmation-card">
          <h2 className="bebas">Order Not Found</h2>
          <p>We couldn't find your order. Please check your email for confirmation details.</p>
          <button className="btn btn-primary" onClick={() => navigate('/shop')}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'warning';
      case 'confirmed':
        return 'success';
      case 'shipped':
        return 'info';
      case 'completed':
        return 'success';
      case 'cancelled':
        return 'danger';
      default:
        return 'secondary';
    }
  };

  return (
    <div className="confirmation-container">
      <div className="confirmation-card">
        <div className="confirmation-header">
          <div className="success-icon">✓</div>
          <h1 className="bebas">Order Confirmed!</h1>
          <p className="text-muted">Thank you for your purchase</p>
        </div>

        <div className="confirmation-content">
          {/* Order Details */}
          <div className="order-details">
            <div className="detail-row">
              <span className="label">Order ID:</span>
              <span className="value">#{order._id.toString().slice(-8).toUpperCase()}</span>
            </div>
            <div className="detail-row">
              <span className="label">Order Date:</span>
              <span className="value">{new Date(order.createdAt).toLocaleDateString()}</span>
            </div>
            <div className="detail-row">
              <span className="label">Status:</span>
              <span className={`badge bg-${getStatusColor(order.status)}`}>
                {order.status.toUpperCase()}
              </span>
            </div>
            <div className="detail-row">
              <span className="label">Payment Method:</span>
              <span className="value">{order.paymentMethod.toUpperCase()}</span>
            </div>
            <div className="detail-row">
              <span className="label">Payment Status:</span>
              <span className={`badge bg-${getStatusColor(order.paymentStatus)}`}>
                {order.paymentStatus.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Items */}
          <div className="order-items-section">
            <h3 className="bebas">Order Items</h3>
            <div className="items-list">
              {order.items.map((item, index) => (
                <div key={index} className="item-row">
                  <div className="item-info">
                    <p className="item-name">{item.productName}</p>
                    <p className="item-qty">Quantity: {item.quantity}</p>
                  </div>
                  <div className="item-price">
                    <p>Ksh {(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Shipping Address */}
          <div className="address-section">
            <h3 className="bebas">Shipping Address</h3>
            <div className="address-box">
              <p>{order.shippingAddress.street}</p>
              <p>{order.shippingAddress.city}, {order.shippingAddress.country}</p>
              <p>Postal Code: {order.shippingAddress.postalCode}</p>
              <p>Phone: {order.shippingAddress.phone}</p>
            </div>
          </div>

          {/* Order Summary */}
          <div className="order-summary">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>Ksh {order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0).toLocaleString()}</span>
            </div>
            {order.shippingCost > 0 && (
              <div className="summary-row">
                <span>Shipping:</span>
                <span>Ksh {order.shippingCost.toLocaleString()}</span>
              </div>
            )}
            {order.discount > 0 && (
              <div className="summary-row discount">
                <span>Discount:</span>
                <span>-Ksh {order.discount.toLocaleString()}</span>
              </div>
            )}
            <div className="summary-row total">
              <span className="bebas">Total:</span>
              <span className="bebas">Ksh {order.totalPrice.toLocaleString()}</span>
            </div>
          </div>

          {/* M-Pesa Receipt */}
          {order.paymentMethod === 'mpesa' && order.mpesaReceiptNumber && (
            <div className="mpesa-receipt">
              <h4 className="bebas">M-Pesa Receipt</h4>
              <p>Receipt Number: <strong>{order.mpesaReceiptNumber}</strong></p>
              <p className="text-muted small">
                Keep this receipt for your records
              </p>
            </div>
          )}

          {/* Bank Transfer Details */}
          {order.paymentMethod === 'bank_transfer' && order.paymentStatus === 'pending' && (
            <div className="bank-details">
              <h4 className="bebas">Bank Transfer Details</h4>
              <p className="text-muted">
                Please transfer the amount to the following account:
              </p>
              <div className="bank-info">
                <p><strong>Bank Name:</strong> Kenya Commercial Bank</p>
                <p><strong>Account Number:</strong> 1234567890</p>
                <p><strong>Account Name:</strong> SCW Limited</p>
                <p><strong>Reference:</strong> ORDER-{order._id.toString().slice(-8).toUpperCase()}</p>
                <p><strong>Amount:</strong> Ksh {order.totalPrice.toLocaleString()}</p>
              </div>
            </div>
          )}

          {/* Email Notification */}
          <div className="email-notification">
            <p className="text-muted">
              ✓ A confirmation email has been sent to <strong>{order.userEmail}</strong>
            </p>
            <p className="text-muted small">
              Check your email for order details and tracking information
            </p>
          </div>

          {/* Actions */}
          <div className="confirmation-actions">
            <button
              className="btn btn-primary"
              onClick={() => navigate('/orders')}
            >
              View All Orders
            </button>
            <button
              className="btn btn-outline-secondary"
              onClick={() => navigate('/shop')}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
