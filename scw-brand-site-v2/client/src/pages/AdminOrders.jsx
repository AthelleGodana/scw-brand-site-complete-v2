import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import AdminLayout from '../components/AdminLayout';
import { adminAPI } from '../utils/adminApi';
import './AdminOrders.css';

export default function AdminOrders() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }

    fetchOrders();
  }, [user, navigate, page]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await adminAPI.getAllOrders(page, 10);
      setOrders(data.orders);
      setPagination(data.pagination);
    } catch (error) {
      console.error('Error fetching orders:', error);
      alert('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await adminAPI.updateOrderStatus(orderId, newStatus);
      alert('Order status updated successfully');
      fetchOrders();
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('Failed to update order status');
    }
  };

  const handleViewDetails = async (order) => {
    try {
      const fullOrder = await adminAPI.getOrderById(order._id);
      setSelectedOrder(fullOrder);
      setShowDetails(true);
    } catch (error) {
      console.error('Error fetching order details:', error);
      alert('Failed to fetch order details');
    }
  };

  const getStatusColor = (status) => {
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
  };

  const filteredOrders = statusFilter === 'all'
    ? orders
    : orders.filter(order => order.status === statusFilter);

  return (
    <AdminLayout>
      <div className="admin-orders">
        <div className="page-header mb-4">
          <h2 className="bebas">Orders Management</h2>
          <div className="filter-controls">
            <select
              className="form-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Orders</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="shipped">Shipped</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Orders Table */}
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner"></div>
          </div>
        ) : (
          <>
            <div className="table-responsive">
              <table className="table table-dark table-hover">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <tr key={order._id}>
                      <td className="fw-bold">#{order._id.slice(-8).toUpperCase()}</td>
                      <td>{order.userId?.name || 'Unknown'}</td>
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td>Ksh {order.totalPrice.toLocaleString()}</td>
                      <td>
                        <span className={`badge bg-${getStatusColor(order.status)}`}>
                          {order.status.toUpperCase()}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-outline-info me-2"
                          onClick={() => handleViewDetails(order)}
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {pagination && pagination.pages > 1 && (
              <nav className="mt-4">
                <ul className="pagination justify-content-center">
                  {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
                    <li key={p} className={`page-item ${p === page ? 'active' : ''}`}>
                      <button
                        className="page-link"
                        onClick={() => setPage(p)}
                      >
                        {p}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </>
        )}

        {/* Order Details Modal */}
        {showDetails && selectedOrder && (
          <div className="modal-overlay" onClick={() => setShowDetails(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3 className="bebas">Order Details</h3>
                <button
                  className="btn-close"
                  onClick={() => setShowDetails(false)}
                >
                  ✕
                </button>
              </div>

              <div className="modal-body">
                {/* Order Info */}
                <div className="order-info mb-4">
                  <h5 className="bebas mb-3">Order Information</h5>
                  <div className="info-grid">
                    <div>
                      <p className="label">Order ID</p>
                      <p className="value">#{selectedOrder._id.slice(-8).toUpperCase()}</p>
                    </div>
                    <div>
                      <p className="label">Date</p>
                      <p className="value">{new Date(selectedOrder.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="label">Customer</p>
                      <p className="value">{selectedOrder.userId?.name}</p>
                    </div>
                    <div>
                      <p className="label">Email</p>
                      <p className="value">{selectedOrder.userEmail}</p>
                    </div>
                  </div>
                </div>

                {/* Status Update */}
                <div className="status-update mb-4">
                  <h5 className="bebas mb-3">Update Status</h5>
                  <div className="status-buttons">
                    {['pending', 'confirmed', 'shipped', 'completed', 'cancelled'].map((status) => (
                      <button
                        key={status}
                        className={`btn btn-sm ${selectedOrder.status === status ? 'btn-primary' : 'btn-outline-secondary'}`}
                        onClick={() => handleStatusChange(selectedOrder._id, status)}
                      >
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Order Items */}
                <div className="order-items mb-4">
                  <h5 className="bebas mb-3">Items</h5>
                  {selectedOrder.items.map((item, index) => (
                    <div key={index} className="item-row">
                      <div>
                        <p className="fw-bold">{item.productName}</p>
                        <p className="text-muted small">Qty: {item.quantity} × Ksh {item.price.toLocaleString()}</p>
                      </div>
                      <p className="fw-bold">Ksh {(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  ))}
                </div>

                {/* Shipping Address */}
                {selectedOrder.shippingAddress && (
                  <div className="shipping-address">
                    <h5 className="bebas mb-3">Shipping Address</h5>
                    <p className="mb-1">{selectedOrder.shippingAddress.street}</p>
                    <p className="mb-1">{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.country}</p>
                    <p className="text-muted">{selectedOrder.shippingAddress.phone}</p>
                  </div>
                )}

                {/* Total */}
                <div className="order-total border-top pt-3 mt-3">
                  <div className="d-flex justify-content-between">
                    <span className="fw-bold">Total:</span>
                    <span className="fw-bold text-danger">Ksh {selectedOrder.totalPrice.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-outline-secondary"
                  onClick={() => setShowDetails(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
