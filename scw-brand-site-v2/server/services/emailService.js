import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// Configure email transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'your-email@gmail.com',
    pass: process.env.EMAIL_PASSWORD || 'your-app-password',
  },
});

// Generate HTML email template for order confirmation
const generateOrderConfirmationEmail = (order, user) => {
  const itemsHTML = order.items
    .map(
      (item) => `
    <tr>
      <td style="padding: 10px; border-bottom: 1px solid #ddd;">${item.productName}</td>
      <td style="padding: 10px; border-bottom: 1px solid #ddd; text-align: center;">${item.quantity}</td>
      <td style="padding: 10px; border-bottom: 1px solid #ddd; text-align: right;">Ksh ${item.price.toLocaleString()}</td>
      <td style="padding: 10px; border-bottom: 1px solid #ddd; text-align: right;">Ksh ${(item.price * item.quantity).toLocaleString()}</td>
    </tr>
  `
    )
    .join('');

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #e8231a; color: white; padding: 20px; text-align: center; border-radius: 4px; }
        .header h1 { margin: 0; font-size: 24px; }
        .content { padding: 20px; background-color: #f9f9f9; }
        .section { margin-bottom: 20px; }
        .section h2 { color: #e8231a; font-size: 16px; margin-top: 0; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        th { background-color: #f0f0f0; padding: 10px; text-align: left; font-weight: bold; border-bottom: 2px solid #ddd; }
        .total-row { background-color: #f0f0f0; font-weight: bold; }
        .footer { background-color: #f0f0f0; padding: 20px; text-align: center; font-size: 12px; color: #666; }
        .order-id { background-color: #e8f4f8; padding: 10px; border-left: 4px solid #e8231a; margin-bottom: 20px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>SCW — She Can What</h1>
          <p>Order Confirmation</p>
        </div>

        <div class="content">
          <p>Hi ${user.name},</p>
          <p>Thank you for your order! We've received it and are processing it right away.</p>

          <div class="order-id">
            <strong>Order ID:</strong> #${order._id.toString().slice(-8).toUpperCase()}<br>
            <strong>Order Date:</strong> ${new Date(order.createdAt).toLocaleDateString()}<br>
            <strong>Status:</strong> ${order.status.toUpperCase()}
          </div>

          <div class="section">
            <h2>Order Items</h2>
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th style="text-align: center;">Qty</th>
                  <th style="text-align: right;">Unit Price</th>
                  <th style="text-align: right;">Total</th>
                </tr>
              </thead>
              <tbody>
                ${itemsHTML}
                <tr class="total-row">
                  <td colspan="3" style="padding: 10px; text-align: right;">Total Amount:</td>
                  <td style="padding: 10px; text-align: right;">Ksh ${order.totalPrice.toLocaleString()}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="section">
            <h2>Shipping Address</h2>
            <p>
              ${order.shippingAddress.street}<br>
              ${order.shippingAddress.city}, ${order.shippingAddress.country}<br>
              Phone: ${order.shippingAddress.phone}
            </p>
          </div>

          <div class="section">
            <h2>Payment Information</h2>
            <p>
              <strong>Payment Method:</strong> ${order.paymentMethod || 'M-Pesa'}<br>
              <strong>Payment Status:</strong> ${order.paymentStatus || 'Pending'}<br>
              <strong>Amount:</strong> Ksh ${order.totalPrice.toLocaleString()}
            </p>
          </div>

          <div class="section">
            <p>We'll notify you when your order ships. You can track your order using Order ID: #${order._id.toString().slice(-8).toUpperCase()}</p>
            <p>If you have any questions, please contact our support team.</p>
          </div>
        </div>

        <div class="footer">
          <p>&copy; 2026 SCW — She Can What. All rights reserved.</p>
          <p>This is an automated email. Please do not reply directly.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Send order confirmation email
export const sendOrderConfirmationEmail = async (order, user) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER || 'noreply@scw.com',
      to: user.email,
      subject: `Order Confirmation - #${order._id.toString().slice(-8).toUpperCase()}`,
      html: generateOrderConfirmationEmail(order, user),
    };

    await transporter.sendMail(mailOptions);
    console.log(`✓ Order confirmation email sent to ${user.email}`);
    return true;
  } catch (error) {
    console.error('✗ Error sending order confirmation email:', error);
    return false;
  }
};

// Send payment confirmation email
export const sendPaymentConfirmationEmail = async (order, user) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER || 'noreply@scw.com',
      to: user.email,
      subject: `Payment Confirmed - Order #${order._id.toString().slice(-8).toUpperCase()}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #28a745; color: white; padding: 20px; text-align: center; border-radius: 4px; }
            .content { padding: 20px; background-color: #f9f9f9; }
            .success-message { background-color: #d4edda; border: 1px solid #c3e6cb; color: #155724; padding: 15px; border-radius: 4px; margin-bottom: 20px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>✓ Payment Confirmed</h1>
            </div>
            <div class="content">
              <p>Hi ${user.name},</p>
              <div class="success-message">
                <strong>Your payment has been successfully processed!</strong>
              </div>
              <p>
                <strong>Order ID:</strong> #${order._id.toString().slice(-8).toUpperCase()}<br>
                <strong>Amount Paid:</strong> Ksh ${order.totalPrice.toLocaleString()}<br>
                <strong>Payment Method:</strong> ${order.paymentMethod || 'M-Pesa'}<br>
                <strong>Date:</strong> ${new Date().toLocaleDateString()}
              </p>
              <p>Your order is now confirmed and will be shipped soon. You'll receive a shipping notification with tracking details.</p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`✓ Payment confirmation email sent to ${user.email}`);
    return true;
  } catch (error) {
    console.error('✗ Error sending payment confirmation email:', error);
    return false;
  }
};

// Send order status update email
export const sendOrderStatusEmail = async (order, user, newStatus) => {
  const statusMessages = {
    confirmed: 'Your order has been confirmed and is being prepared for shipment.',
    shipped: 'Your order has been shipped! Track your package using the tracking number provided.',
    completed: 'Your order has been delivered. Thank you for shopping with us!',
    cancelled: 'Your order has been cancelled. If you have questions, please contact support.',
  };

  try {
    const mailOptions = {
      from: process.env.EMAIL_USER || 'noreply@scw.com',
      to: user.email,
      subject: `Order Update - #${order._id.toString().slice(-8).toUpperCase()} is ${newStatus.toUpperCase()}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #e8231a; color: white; padding: 20px; text-align: center; border-radius: 4px; }
            .content { padding: 20px; background-color: #f9f9f9; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Order Status Update</h1>
            </div>
            <div class="content">
              <p>Hi ${user.name},</p>
              <p><strong>Order #${order._id.toString().slice(-8).toUpperCase()}</strong> is now <strong>${newStatus.toUpperCase()}</strong></p>
              <p>${statusMessages[newStatus] || 'Your order status has been updated.'}</p>
              <p>Thank you for your business!</p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`✓ Order status email sent to ${user.email}`);
    return true;
  } catch (error) {
    console.error('✗ Error sending order status email:', error);
    return false;
  }
};
