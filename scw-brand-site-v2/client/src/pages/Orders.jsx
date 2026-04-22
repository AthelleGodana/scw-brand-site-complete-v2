import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ordersAPI } from '../utils/api';
import './Orders.css';

export default function Orders() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchOrders = async () => {
      try {
        const data = await ordersAPI.getAll();
        setOrders(data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, navigate]);

  if (!user) {
    return null;
  }

  return (
    <div className="orders-page">
      <div className="container py-5">
        <h1 className="bebas mb-5">My Orders</h1>

        {loading ? (
          <div className="text-center">
            <div className="spinner"></div>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-5">
            <p className="text-muted mb-4">You haven't placed any orders yet.</p>
            <button className="btn btn-primary" onClick={() => navigate('/shop')}>
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div key={order._id} className="order-card card-hover mb-4">
                <div className="order-header p-4 border-bottom">
                  <div className="row align-items-center">
                    <div className="col-md-6">
                      <h5 className="bebas mb-2">Order #{order._id.slice(-8).toUpperCase()}</h5>
                      <p className="text-muted small mb-0">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="col-md-6 text-md-end">
                      <span className={`badge bg-${getStatusColor(order.status)}`}>
                        {order.status.toUpperCase()}
                      </span>
                      <p className="text-danger fw-bold mt-2">
                        Ksh {order.totalPrice.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="order-items p-4">
                  {order.items.map((item, index) => (
                    <div key={index} className="order-item mb-3">
                      <div className="row align-items-center">
                        <div className="col-md-6">
                          <p className="mb-1">
                            <strong>{item.productName}</strong>
                          </p>
                          <p className="text-muted small mb-0">
                            Qty: {item.quantity} × Ksh {item.price.toLocaleString()}
                          </p>
                        </div>
                        <div className="col-md-6 text-md-end">
                          <p className="fw-bold">
                            Ksh {(item.price * item.quantity).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {order.shippingAddress && (
                  <div className="order-shipping p-4 border-top">
                    <h6 className="bebas mb-3">Shipping Address</h6>
                    <p className="text-muted small mb-1">{order.shippingAddress.street}</p>
                    <p className="text-muted small mb-1">
                      {order.shippingAddress.city}, {order.shippingAddress.country}
                    </p>
                    <p className="text-muted small">{order.shippingAddress.phone}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function getStatusColor(status) {
  switch (status) {
    case 'pending':
      return 'warning';
    case 'confirmed':
      return 'info';
    case 'shipped':
      return 'primary';
    case 'completed':
      return 'success';
    case 'cancelled':
      return 'danger';
    default:
      return 'secondary';
  }
}
