import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="scw-footer">
      <div className="container-fluid">
        <div className="row py-5">
          <div className="col-md-6 mb-4 mb-md-0">
            <h5 className="bebas text-danger mb-3">SCW</h5>
            <p className="text-muted small">
              She Can What — a creative collective born in Nairobi. Everyone has a story. We help you wear yours.
            </p>
            <div className="social-links mt-3">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="me-3">
                Instagram
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="me-3">
                TikTok
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                YouTube
              </a>
            </div>
          </div>

          <div className="col-md-3 mb-4 mb-md-0">
            <h6 className="bebas text-uppercase mb-3">Shop</h6>
            <ul className="list-unstyled">
              <li>
                <a href="/shop" className="text-muted small">
                  All Products
                </a>
              </li>
              <li>
                <a href="/shop" className="text-muted small">
                  New Arrivals
                </a>
              </li>
              <li>
                <a href="/shop" className="text-muted small">
                  Collections
                </a>
              </li>
            </ul>
          </div>

          <div className="col-md-3">
            <h6 className="bebas text-uppercase mb-3">Support</h6>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-muted small">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="text-muted small">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-muted small">
                  Returns
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-top border-secondary py-4">
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="text-muted small mb-0">© 2026 MADE BY SCW. ALL RIGHTS RESERVED.</p>
            </div>
            <div className="col-md-6 text-md-end">
              <p className="text-muted small mb-0">DESIGNED IN NAIROBI</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
