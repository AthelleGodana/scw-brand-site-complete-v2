import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { checkoutAPI } from '../utils/adminApi';
import './Checkout.css';

export default function Checkout() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { cart, total } = useCart();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('mpesa');
  const [shippingCost] = useState(200);
  const [discount, setDiscount] = useState(0);
  const [promoCode, setPromoCode] = useState('');

  const [formData, setFormData] = useState({
    shippingAddress: {
      street: '',
      city: '',
      postalCode: '',
      country: 'Kenya',
      phone: '',
    },
    billingAddress: {
      street: '',
      city: '',
      postalCode: '',
      country: 'Kenya',
      phone: '',
    },
    sameAsBilling: true,
    paymentMethod: 'mpesa',
    notes: '',
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login?redirect=/checkout');
    }

    if (cart.length === 0) {
      navigate('/shop');
    }
  }, [isAuthenticated, cart, navigate]);

  const handleAddressChange = (e, addressType) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [addressType]: {
        ...formData[addressType],
        [name]: value,
      },
    });
  };

  const handleApplyPromo = () => {
    if (promoCode === 'SAVE10') {
      setDiscount(Math.round(total * 0.1));
    } else if (promoCode === 'SAVE20') {
      setDiscount(Math.round(total * 0.2));
    } else {
      alert('Invalid promo code');
      setDiscount(0);
    }
  };

  const handlePlaceOrder = async () => {
    try {
      setLoading(true);

      const billingAddress = formData.sameAsBilling
        ? formData.shippingAddress
        : formData.billingAddress;

      const orderData = {
        items: cart,
        shippingAddress: formData.shippingAddress,
        billingAddress,
        paymentMethod: formData.paymentMethod,
        shippingCost,
        discount,
        notes: formData.notes,
      };

      const response = await checkoutAPI.createOrder(orderData);

      if (response.success) {
        if (paymentMethod === 'mpesa') {
          setStep(3);
        } else {
          navigate(`/order-confirmation/${response.orderId}`);
        }
      }
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  const handleMpesaPayment = async (phoneNumber) => {
    try {
      setLoading(true);
      const orderId = sessionStorage.getItem('currentOrderId');

      const response = await checkoutAPI.initiateMpesa({
        orderId,
        phoneNumber,
      });

      if (response.success) {
        alert('M-Pesa prompt sent to your phone. Enter your PIN to complete payment.');
        setTimeout(() => {
          navigate(`/order-confirmation/${orderId}`);
        }, 3000);
      }
    } catch (error) {
      console.error('Error initiating M-Pesa payment:', error);
      alert('Failed to initiate M-Pesa payment');
    } finally {
      setLoading(false);
    }
  };

  const finalTotal = total + shippingCost - discount;

  return (
    <div className="checkout-container">
      <div className="checkout-wrapper">
        {/* Progress Steps */}
        <div className="checkout-steps">
          <div className={`step ${step >= 1 ? 'active' : ''}`}>
            <div className="step-number">1</div>
            <div className="step-label">Shipping</div>
          </div>
          <div className={`step ${step >= 2 ? 'active' : ''}`}>
            <div className="step-number">2</div>
            <div className="step-label">Payment</div>
          </div>
          <div className={`step ${step >= 3 ? 'active' : ''}`}>
            <div className="step-number">3</div>
            <div className="step-label">Confirm</div>
          </div>
        </div>

        <div className="checkout-content">
          {/* Step 1: Shipping Address */}
          {step === 1 && (
            <div className="checkout-step">
              <h2 className="bebas">Shipping Address</h2>

              <form>
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={user?.name || ''}
                    disabled
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={user?.email || ''}
                    disabled
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Street Address</label>
                    <input
                      type="text"
                      className="form-control"
                      name="street"
                      value={formData.shippingAddress.street}
                      onChange={(e) => handleAddressChange(e, 'shippingAddress')}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>City</label>
                    <input
                      type="text"
                      className="form-control"
                      name="city"
                      value={formData.shippingAddress.city}
                      onChange={(e) => handleAddressChange(e, 'shippingAddress')}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Postal Code</label>
                    <input
                      type="text"
                      className="form-control"
                      name="postalCode"
                      value={formData.shippingAddress.postalCode}
                      onChange={(e) => handleAddressChange(e, 'shippingAddress')}
                    />
                  </div>
                  <div className="form-group">
                    <label>Country</label>
                    <input
                      type="text"
                      className="form-control"
                      name="country"
                      value={formData.shippingAddress.country}
                      onChange={(e) => handleAddressChange(e, 'shippingAddress')}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    className="form-control"
                    name="phone"
                    value={formData.shippingAddress.phone}
                    onChange={(e) => handleAddressChange(e, 'shippingAddress')}
                    placeholder="+254712345678"
                    required
                  />
                </div>

                <div className="form-group">
                  <div className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="sameAsBilling"
                      checked={formData.sameAsBilling}
                      onChange={(e) =>
                        setFormData({ ...formData, sameAsBilling: e.target.checked })
                      }
                    />
                    <label className="form-check-label" htmlFor="sameAsBilling">
                      Billing address same as shipping
                    </label>
                  </div>
                </div>

                {!formData.sameAsBilling && (
                  <>
                    <h3 className="bebas mt-4">Billing Address</h3>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Street Address</label>
                        <input
                          type="text"
                          className="form-control"
                          name="street"
                          value={formData.billingAddress.street}
                          onChange={(e) => handleAddressChange(e, 'billingAddress')}
                        />
                      </div>
                      <div className="form-group">
                        <label>City</label>
                        <input
                          type="text"
                          className="form-control"
                          name="city"
                          value={formData.billingAddress.city}
                          onChange={(e) => handleAddressChange(e, 'billingAddress')}
                        />
                      </div>
                    </div>
                  </>
                )}

                <div className="form-group">
                  <label>Order Notes (Optional)</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Any special instructions for your order..."
                  ></textarea>
                </div>

                <button
                  type="button"
                  className="btn btn-primary btn-lg"
                  onClick={() => setStep(2)}
                >
                  Continue to Payment
                </button>
              </form>
            </div>
          )}

          {/* Step 2: Payment Method */}
          {step === 2 && (
            <div className="checkout-step">
              <h2 className="bebas">Payment Method</h2>

              <div className="payment-methods">
                <div
                  className={`payment-option ${paymentMethod === 'mpesa' ? 'selected' : ''}`}
                  onClick={() => setPaymentMethod('mpesa')}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="mpesa"
                    checked={paymentMethod === 'mpesa'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <div className="payment-info">
                    <h4>M-Pesa</h4>
                    <p>Pay using your M-Pesa account</p>
                  </div>
                </div>

                <div
                  className={`payment-option ${paymentMethod === 'card' ? 'selected' : ''}`}
                  onClick={() => setPaymentMethod('card')}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <div className="payment-info">
                    <h4>Credit/Debit Card</h4>
                    <p>Visa, Mastercard, American Express</p>
                  </div>
                </div>

                <div
                  className={`payment-option ${paymentMethod === 'bank_transfer' ? 'selected' : ''}`}
                  onClick={() => setPaymentMethod('bank_transfer')}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="bank_transfer"
                    checked={paymentMethod === 'bank_transfer'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <div className="payment-info">
                    <h4>Bank Transfer</h4>
                    <p>Direct bank transfer</p>
                  </div>
                </div>
              </div>

              <div className="promo-section mt-4">
                <h3 className="bebas">Promo Code</h3>
                <div className="promo-input">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter promo code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={handleApplyPromo}
                  >
                    Apply
                  </button>
                </div>
                <small className="text-muted">Try: SAVE10 or SAVE20</small>
              </div>

              <div className="button-group">
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setStep(1)}
                >
                  Back
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-lg"
                  onClick={() => setStep(3)}
                >
                  Review Order
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Order Review & Confirmation */}
          {step === 3 && (
            <div className="checkout-step">
              <h2 className="bebas">Order Summary</h2>

              <div className="order-review">
                <div className="review-section">
                  <h4 className="bebas">Items</h4>
                  {cart.map((item, index) => (
                    <div key={index} className="review-item">
                      <span>{item.productName}</span>
                      <span>{item.quantity}x</span>
                      <span>Ksh {(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                <div className="review-section">
                  <h4 className="bebas">Shipping Address</h4>
                  <p>
                    {formData.shippingAddress.street}<br />
                    {formData.shippingAddress.city}, {formData.shippingAddress.country}<br />
                    {formData.shippingAddress.phone}
                  </p>
                </div>

                <div className="order-totals">
                  <div className="total-row">
                    <span>Subtotal:</span>
                    <span>Ksh {total.toLocaleString()}</span>
                  </div>
                  <div className="total-row">
                    <span>Shipping:</span>
                    <span>Ksh {shippingCost.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="total-row discount">
                      <span>Discount:</span>
                      <span>-Ksh {discount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="total-row final">
                    <span className="bebas">Total:</span>
                    <span className="bebas">Ksh {finalTotal.toLocaleString()}</span>
                  </div>
                </div>

                {paymentMethod === 'mpesa' && (
                  <div className="mpesa-payment">
                    <h4 className="bebas">M-Pesa Payment</h4>
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="Enter M-Pesa phone number (e.g., 0712345678)"
                      id="mpesaPhone"
                    />
                    <button
                      type="button"
                      className="btn btn-primary btn-lg mt-3"
                      onClick={() => {
                        const phone = document.getElementById('mpesaPhone').value;
                        if (phone) {
                          handleMpesaPayment(phone);
                        } else {
                          alert('Please enter a valid phone number');
                        }
                      }}
                      disabled={loading}
                    >
                      {loading ? 'Processing...' : 'Pay with M-Pesa'}
                    </button>
                  </div>
                )}

                {paymentMethod === 'card' && (
                  <button
                    type="button"
                    className="btn btn-primary btn-lg mt-3"
                    onClick={handlePlaceOrder}
                    disabled={loading}
                  >
                    {loading ? 'Processing...' : 'Pay with Card'}
                  </button>
                )}

                {paymentMethod === 'bank_transfer' && (
                  <button
                    type="button"
                    className="btn btn-primary btn-lg mt-3"
                    onClick={handlePlaceOrder}
                    disabled={loading}
                  >
                    {loading ? 'Processing...' : 'Continue with Bank Transfer'}
                  </button>
                )}

                <button
                  type="button"
                  className="btn btn-outline-secondary mt-2"
                  onClick={() => setStep(2)}
                >
                  Back
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
