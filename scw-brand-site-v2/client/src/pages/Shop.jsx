import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { productsAPI } from '../utils/api';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import './Shop.css';

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const { user } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await productsAPI.getAll();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = async (product) => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      await addToCart(product._id, 1);
      setToast({ type: 'success', message: `${product.name} added to cart!` });
      setTimeout(() => setToast(null), 3000);
    } catch (error) {
      setToast({ type: 'error', message: 'Failed to add to cart' });
    }
  };

  return (
    <div className="shop-page">
      {/* Header */}
      <section className="shop-header py-5">
        <div className="container">
          <span className="section-eyebrow">Merchandise</span>
          <h1 className="bebas section-title">
            FEATURED <span className="outline">COLLECTION</span>
          </h1>
          <p className="text-muted">
            Explore our latest drops and exclusive merchandise from the SCW collective.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="shop-grid py-5">
        <div className="container">
          {loading ? (
            <div className="text-center">
              <div className="spinner"></div>
            </div>
          ) : (
            <div className="row g-4">
              {products.map((product) => (
                <div key={product._id} className="col-md-6 col-lg-4">
                  <div className="product-card card-hover">
                    <div className="product-image img-hover position-relative">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="img-fluid"
                      />
                      {product.tag && (
                        <span className="badge bg-danger position-absolute top-0 start-0 m-2">
                          {product.tag}
                        </span>
                      )}
                      <div className="product-overlay">
                        <button
                          className="btn btn-sm btn-outline-light"
                          onClick={() => handleAddToCart(product)}
                        >
                          {user ? 'Add to Cart' : 'Sign in to Shop'}
                        </button>
                      </div>
                    </div>
                    <div className="p-3">
                      <h5 className="bebas mb-2">{product.name}</h5>
                      <p className="text-muted small mb-3">{product.category}</p>
                      <p className="text-muted small mb-3">{product.description}</p>
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="text-danger fw-bold">
                          Ksh {product.price.toLocaleString()}
                        </span>
                        <small className="text-muted">
                          {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="shop-info py-5 bg-dark">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-4 mb-4 mb-md-0">
              <h5 className="bebas mb-3">📦 Free Shipping</h5>
              <p className="text-muted small">On orders over Ksh 10,000</p>
            </div>
            <div className="col-md-4 mb-4 mb-md-0">
              <h5 className="bebas mb-3">🔄 Easy Returns</h5>
              <p className="text-muted small">14-day return policy</p>
            </div>
            <div className="col-md-4">
              <h5 className="bebas mb-3">⭐ Loyalty Points</h5>
              <p className="text-muted small">Earn on every purchase</p>
            </div>
          </div>
        </div>
      </section>

      {/* Toast Notification */}
      {toast && (
        <div className={`toast-notification toast-${toast.type}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
}
