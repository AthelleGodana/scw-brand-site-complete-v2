import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productsAPI } from '../utils/api';
import './Home.css';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const products = await productsAPI.getFeatured();
        setFeaturedProducts(products.slice(0, 3));
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="section-eyebrow">Made in Nairobi</span>
          <h1 className="bebas hero-title">
            EVERYONE HAS <br />
            <span className="outline">A STORY.</span>
          </h1>
          <p className="hero-subtitle">
            We don't just make clothes. We build a canvas for your journey. The creative collective born in the heart of Nairobi, bringing stories to life through fabric.
          </p>
          <div className="hero-buttons">
            <Link to="/shop" className="btn btn-primary">
              Shop Collection
            </Link>
            <Link to="/vlogs" className="btn btn-secondary">
              Watch the Story
            </Link>
          </div>
        </div>
      </section>

      {/* Collective Section */}
      <section className="collective-section py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 mb-4 mb-md-0">
              <span className="section-eyebrow">The Collective</span>
              <h2 className="bebas section-title mb-4">
                MADE BY <span className="outline">SCW</span>
              </h2>
              <p className="text-muted">
                SCW is more than a brand. It's a movement born in Nairobi, Kenya. We are a collective of creators, dreamers, and doers who believe that everyone has a story worth telling. Our merchandise is a reflection of that journey—raw, authentic, and unapologetically bold.
              </p>
              <div className="row mt-4">
                <div className="col-6">
                  <h4 className="bebas text-danger">2K+</h4>
                  <p className="text-muted small">Subscribers</p>
                </div>
                <div className="col-6">
                  <h4 className="bebas text-danger">100%</h4>
                  <p className="text-muted small">Nairobi Spirit</p>
                </div>
              </div>
              <a
                href="https://www.youtube.com/@MadebySCW"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-outline-danger mt-4"
              >
                ▶ Explore the channel
              </a>
            </div>
            <div className="col-md-6">
              <div className="collective-image img-hover">
                <img
                  src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80"
                  alt="SCW Collective"
                  className="img-fluid"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-section py-5 bg-dark">
        <div className="container">
          <div className="mb-5">
            <span className="section-eyebrow">Merchandise</span>
            <h2 className="bebas section-title">
              FEATURED <span className="outline">DROPS</span>
            </h2>
          </div>

          {loading ? (
            <div className="text-center">
              <div className="spinner"></div>
            </div>
          ) : (
            <div className="row g-4">
              {featuredProducts.map((product) => (
                <div key={product._id} className="col-md-4">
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
                    </div>
                    <div className="p-3">
                      <h5 className="bebas mb-2">{product.name}</h5>
                      <p className="text-muted small mb-3">{product.category}</p>
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="text-danger fw-bold">Ksh {product.price.toLocaleString()}</span>
                        <Link to="/shop" className="btn btn-sm btn-outline-danger">
                          Quick Add +
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-5">
            <Link to="/shop" className="btn btn-primary">
              View All Shirts →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
