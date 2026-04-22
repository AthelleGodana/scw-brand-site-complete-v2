import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import AdminLayout from '../components/AdminLayout';
import { adminAPI } from '../utils/adminApi';
import './AdminAnalytics.css';

export default function AdminAnalytics() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [period, setPeriod] = useState('monthly');
  const [salesData, setSalesData] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }

    fetchAnalytics();
  }, [user, navigate, period]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const [sales, products] = await Promise.all([
        adminAPI.getSalesAnalytics(period),
        adminAPI.getTopProducts(10),
      ]);
      setSalesData(sales);
      setTopProducts(products);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      alert('Failed to fetch analytics');
    } finally {
      setLoading(false);
    }
  };

  const totalRevenue = salesData.reduce((sum, item) => sum + item.revenue, 0);
  const totalOrders = salesData.reduce((sum, item) => sum + item.orders, 0);
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  return (
    <AdminLayout>
      <div className="admin-analytics">
        <div className="page-header mb-4">
          <h2 className="bebas">Sales Analytics</h2>
          <div className="period-selector">
            <select
              className="form-select"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner"></div>
          </div>
        ) : (
          <>
            {/* Summary Cards */}
            <div className="summary-cards mb-4">
              <div className="summary-card">
                <p className="label">Total Revenue</p>
                <p className="value">Ksh {totalRevenue.toLocaleString()}</p>
              </div>
              <div className="summary-card">
                <p className="label">Total Orders</p>
                <p className="value">{totalOrders}</p>
              </div>
              <div className="summary-card">
                <p className="label">Average Order Value</p>
                <p className="value">Ksh {avgOrderValue.toLocaleString()}</p>
              </div>
            </div>

            {/* Sales Chart */}
            <div className="chart-section mb-4">
              <h3 className="bebas mb-3">Sales Trend</h3>
              <div className="chart-container">
                <table className="chart-table">
                  <thead>
                    <tr>
                      <th>Period</th>
                      <th>Revenue</th>
                      <th>Orders</th>
                      <th>Avg Order Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {salesData.map((item, index) => (
                      <tr key={index}>
                        <td className="fw-bold">{item._id}</td>
                        <td>Ksh {item.revenue.toLocaleString()}</td>
                        <td>{item.orders}</td>
                        <td>Ksh {item.avgOrderValue.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Simple Bar Chart */}
                <div className="bar-chart mt-4">
                  <h5 className="bebas mb-3">Revenue by Period</h5>
                  <div className="chart-bars">
                    {salesData.map((item, index) => {
                      const maxRevenue = Math.max(...salesData.map(d => d.revenue));
                      const height = (item.revenue / maxRevenue) * 100;
                      return (
                        <div key={index} className="bar-item">
                          <div className="bar-label">{item._id}</div>
                          <div className="bar-container">
                            <div
                              className="bar"
                              style={{ height: `${height}%` }}
                              title={`Ksh ${item.revenue.toLocaleString()}`}
                            ></div>
                          </div>
                          <div className="bar-value">Ksh {(item.revenue / 1000).toFixed(0)}K</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Top Selling Products */}
            <div className="products-section">
              <h3 className="bebas mb-3">Top Selling Products</h3>
              <div className="table-responsive">
                <table className="table table-dark table-hover">
                  <thead>
                    <tr>
                      <th>Product Name</th>
                      <th>Total Sold</th>
                      <th>Revenue</th>
                      <th>Avg Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topProducts.map((item, index) => (
                      <tr key={index}>
                        <td className="fw-bold">{item.product.name}</td>
                        <td>{item.totalSold} units</td>
                        <td>Ksh {item.revenue.toLocaleString()}</td>
                        <td>Ksh {(item.revenue / item.totalSold).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </AdminLayout>
  );
}
