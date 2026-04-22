import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import AdminLayout from '../components/AdminLayout';
import { adminAPI } from '../utils/adminApi';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }

    const fetchStats = async () => {
      try {
        const data = await adminAPI.getStats();
        setStats(data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [user, navigate]);

  if (loading) {
    return (
      <AdminLayout>
        <div className="text-center py-5">
          <div className="spinner"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="dashboard-grid">
        {/* Key Metrics */}
        <div className="metrics-section">
          <h2 className="bebas mb-4">Key Metrics</h2>
          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-icon">📊</div>
              <div className="metric-content">
                <p className="metric-label">Total Revenue</p>
                <p className="metric-value">Ksh {(stats?.totalRevenue || 0).toLocaleString()}</p>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-icon">📦</div>
              <div className="metric-content">
                <p className="metric-label">Total Orders</p>
                <p className="metric-value">{stats?.totalOrders || 0}</p>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-icon">⏳</div>
              <div className="metric-content">
                <p className="metric-label">Pending Orders</p>
                <p className="metric-value text-warning">{stats?.pendingOrders || 0}</p>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-icon">✅</div>
              <div className="metric-content">
                <p className="metric-label">Completed Orders</p>
                <p className="metric-value text-success">{stats?.completedOrders || 0}</p>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-icon">📦</div>
              <div className="metric-content">
                <p className="metric-label">Total Products</p>
                <p className="metric-value">{stats?.totalProducts || 0}</p>
              </div>
            </div>

            <div className="metric-card">
              <div className="metric-icon">👥</div>
              <div className="metric-content">
                <p className="metric-label">Total Users</p>
                <p className="metric-value">{stats?.totalUsers || 0}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions-section mt-5">
          <h2 className="bebas mb-4">Quick Actions</h2>
          <div className="actions-grid">
            <a href="/admin/products" className="action-card card-hover">
              <div className="action-icon">➕</div>
              <h5 className="bebas">Manage Products</h5>
              <p className="text-muted small">Add, edit, or delete products</p>
            </a>

            <a href="/admin/orders" className="action-card card-hover">
              <div className="action-icon">📋</div>
              <h5 className="bebas">View Orders</h5>
              <p className="text-muted small">Manage and track orders</p>
            </a>

            <a href="/admin/analytics" className="action-card card-hover">
              <div className="action-icon">📈</div>
              <h5 className="bebas">Sales Analytics</h5>
              <p className="text-muted small">View sales trends and reports</p>
            </a>

            <a href="/admin/users" className="action-card card-hover">
              <div className="action-icon">👥</div>
              <h5 className="bebas">Manage Users</h5>
              <p className="text-muted small">View and manage user accounts</p>
            </a>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
