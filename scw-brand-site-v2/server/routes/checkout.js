import express from 'express';
import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import User from '../models/User.js';
import { authMiddleware } from '../middleware/auth.js';
import { initiateMpesaPayment, validateMpesaCallback } from '../services/mpesaService.js';
import { sendOrderConfirmationEmail, sendPaymentConfirmationEmail } from '../services/emailService.js';

const router = express.Router();

router.post('/create-order', authMiddleware, async (req, res) => {
  try {
    const { items, shippingAddress, billingAddress, paymentMethod, shippingCost, discount, notes } = req.body;
    const userId = req.user.id;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'No items in order' });
    }

    if (!shippingAddress) {
      return res.status(400).json({ error: 'Shipping address is required' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    let totalPrice = 0;
    items.forEach((item) => {
      totalPrice += item.price * item.quantity;
    });

    totalPrice = totalPrice + (shippingCost || 0) - (discount || 0);

    const order = new Order({
      userId,
      userEmail: user.email,
      items,
      shippingAddress,
      billingAddress: billingAddress || shippingAddress,
      paymentMethod: paymentMethod || 'mpesa',
      paymentStatus: 'pending',
      totalPrice,
      shippingCost: shippingCost || 0,
      discount: discount || 0,
      notes,
    });

    await order.save();

    await sendOrderConfirmationEmail(order, user);

    res.json({
      success: true,
      orderId: order._id,
      totalPrice: order.totalPrice,
      paymentMethod: order.paymentMethod,
    });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

router.post('/initiate-mpesa', authMiddleware, async (req, res) => {
  try {
    const { orderId, phoneNumber } = req.body;

    if (!orderId || !phoneNumber) {
      return res.status(400).json({ error: 'Order ID and phone number are required' });
    }

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    if (order.userId.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const mpesaResponse = await initiateMpesaPayment(
      phoneNumber,
      order.totalPrice,
      orderId,
      order.userEmail
    );

    if (mpesaResponse.success) {
      order.checkoutRequestId = mpesaResponse.checkoutRequestId;
      order.paymentStatus = 'processing';
      await order.save();

      res.json({
        success: true,
        checkoutRequestId: mpesaResponse.checkoutRequestId,
        message: 'M-Pesa prompt sent to your phone',
      });
    } else {
      res.status(400).json({
        success: false,
        error: mpesaResponse.message,
      });
    }
  } catch (error) {
    console.error('Error initiating M-Pesa payment:', error);
    res.status(500).json({ error: 'Failed to initiate payment' });
  }
});

router.post('/mpesa-callback', async (req, res) => {
  try {
    const callbackData = req.body;
    const validation = validateMpesaCallback(callbackData);

    if (validation.success) {
      const accountReference = callbackData.Body.stkCallback.CheckoutRequestID;
      const order = await Order.findOne({ checkoutRequestId: accountReference });

      if (order) {
        order.paymentStatus = 'completed';
        order.mpesaReceiptNumber = validation.mpesaReceiptNumber;
        order.status = 'confirmed';
        await order.save();

        const user = await User.findById(order.userId);
        if (user) {
          await sendPaymentConfirmationEmail(order, user);
        }

        console.log('✓ Payment confirmed for order:', order._id);
      }
    } else {
      const accountReference = callbackData.Body.stkCallback.CheckoutRequestID;
      const order = await Order.findOne({ checkoutRequestId: accountReference });

      if (order) {
        order.paymentStatus = 'failed';
        await order.save();
        console.log('✗ Payment failed for order:', order._id);
      }
    }

    res.json({ ResultCode: 0, ResultDesc: 'Callback received' });
  } catch (error) {
    console.error('Error processing M-Pesa callback:', error);
    res.status(500).json({ error: 'Failed to process callback' });
  }
});

router.post('/process-payment', authMiddleware, async (req, res) => {
  try {
    const { orderId, paymentMethod, cardDetails } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    if (order.userId.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    if (paymentMethod === 'card') {
      order.paymentStatus = 'completed';
      order.paymentMethod = 'card';
      order.status = 'confirmed';
      await order.save();

      const user = await User.findById(order.userId);
      if (user) {
        await sendPaymentConfirmationEmail(order, user);
      }

      res.json({ success: true, message: 'Payment processed successfully' });
    } else if (paymentMethod === 'bank_transfer') {
      order.paymentStatus = 'pending';
      order.paymentMethod = 'bank_transfer';
      order.status = 'pending';
      await order.save();

      res.json({
        success: true,
        message: 'Bank transfer details will be sent to your email',
        bankDetails: {
          bankName: 'Kenya Commercial Bank',
          accountNumber: '1234567890',
          accountName: 'SCW Limited',
          reference: `ORDER-${orderId}`,
        },
      });
    } else {
      res.status(400).json({ error: 'Invalid payment method' });
    }
  } catch (error) {
    console.error('Error processing payment:', error);
    res.status(500).json({ error: 'Failed to process payment' });
  }
});

router.get('/order/:orderId', authMiddleware, async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId).populate('items.productId');

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    if (order.userId.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    res.json(order);
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

export default router;
