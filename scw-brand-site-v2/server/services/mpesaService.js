import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

// M-Pesa Configuration
const MPESA_API_URL = process.env.MPESA_API_URL || 'https://sandbox.safaricom.co.ke';
const MPESA_CONSUMER_KEY = process.env.MPESA_CONSUMER_KEY || 'your-consumer-key';
const MPESA_CONSUMER_SECRET = process.env.MPESA_CONSUMER_SECRET || 'your-consumer-secret';
const MPESA_SHORTCODE = process.env.MPESA_SHORTCODE || '174379';
const MPESA_PASSKEY = process.env.MPESA_PASSKEY || 'bfb279f9aa9bdbcf158e97dd71a467cd2e0c893059b10f78e6b72ada1ed2c919';
const MPESA_CALLBACK_URL = process.env.MPESA_CALLBACK_URL || 'http://localhost:3000/api/payments/mpesa/callback';

let accessToken = null;
let tokenExpiry = null;

// Get M-Pesa access token
export const getMpesaAccessToken = async () => {
  try {
    // Return cached token if still valid
    if (accessToken && tokenExpiry && new Date() < tokenExpiry) {
      return accessToken;
    }

    const auth = Buffer.from(`${MPESA_CONSUMER_KEY}:${MPESA_CONSUMER_SECRET}`).toString('base64');

    const response = await axios.get(`${MPESA_API_URL}/oauth/v1/generate?grant_type=client_credentials`, {
      headers: {
        Authorization: `Basic ${auth}`,
      },
    });

    accessToken = response.data.access_token;
    tokenExpiry = new Date(Date.now() + response.data.expires_in * 1000);

    console.log('✓ M-Pesa access token obtained');
    return accessToken;
  } catch (error) {
    console.error('✗ Error getting M-Pesa access token:', error.message);
    throw error;
  }
};

// Initiate M-Pesa STK Push (Lipa Na M-Pesa Online)
export const initiateMpesaPayment = async (phoneNumber, amount, orderId, userEmail) => {
  try {
    const token = await getMpesaAccessToken();

    // Format phone number to 254XXXXXXXXX format
    let formattedPhone = phoneNumber.replace(/^0/, '254');
    if (!formattedPhone.startsWith('254')) {
      formattedPhone = '254' + formattedPhone;
    }

    // Generate timestamp
    const timestamp = new Date().toISOString().replace(/[^0-9]/g, '').slice(0, -3);

    // Generate password (Base64 encoded: shortcode + passkey + timestamp)
    const password = Buffer.from(`${MPESA_SHORTCODE}${MPESA_PASSKEY}${timestamp}`).toString('base64');

    const payload = {
      BusinessShortCode: MPESA_SHORTCODE,
      Password: password,
      Timestamp: timestamp,
      TransactionType: 'CustomerPayBillOnline',
      Amount: Math.round(amount),
      PartyA: formattedPhone,
      PartyB: MPESA_SHORTCODE,
      PhoneNumber: formattedPhone,
      CallBackURL: MPESA_CALLBACK_URL,
      AccountReference: `ORDER-${orderId}`,
      TransactionDesc: `Payment for order ${orderId}`,
      Remark: `SCW Order ${orderId}`,
    };

    const response = await axios.post(`${MPESA_API_URL}/mpesa/stkpush/v1/processrequest`, payload, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    console.log('✓ M-Pesa STK Push initiated:', response.data);

    return {
      success: true,
      checkoutRequestId: response.data.CheckoutRequestID,
      responseCode: response.data.ResponseCode,
      message: response.data.ResponseDescription,
    };
  } catch (error) {
    console.error('✗ Error initiating M-Pesa payment:', error.response?.data || error.message);
    throw error;
  }
};

// Query M-Pesa transaction status
export const queryMpesaTransactionStatus = async (checkoutRequestId) => {
  try {
    const token = await getMpesaAccessToken();

    const timestamp = new Date().toISOString().replace(/[^0-9]/g, '').slice(0, -3);
    const password = Buffer.from(`${MPESA_SHORTCODE}${MPESA_PASSKEY}${timestamp}`).toString('base64');

    const payload = {
      BusinessShortCode: MPESA_SHORTCODE,
      Password: password,
      Timestamp: timestamp,
      CheckoutRequestID: checkoutRequestId,
    };

    const response = await axios.post(`${MPESA_API_URL}/mpesa/stkpushquery/v1/query`, payload, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    return {
      success: response.data.ResponseCode === '0',
      resultCode: response.data.ResultCode,
      resultDesc: response.data.ResultDesc,
      data: response.data,
    };
  } catch (error) {
    console.error('✗ Error querying M-Pesa transaction status:', error.message);
    throw error;
  }
};

// Validate M-Pesa callback
export const validateMpesaCallback = (callbackData) => {
  try {
    const body = callbackData.Body.stkCallback;

    if (body.ResultCode === 0) {
      // Payment successful
      const metadata = body.CallbackMetadata.Item;
      const transactionData = {};

      metadata.forEach((item) => {
        transactionData[item.Name] = item.Value;
      });

      return {
        success: true,
        amount: transactionData.Amount,
        mpesaReceiptNumber: transactionData.MpesaReceiptNumber,
        transactionDate: transactionData.TransactionDate,
        phoneNumber: transactionData.PhoneNumber,
      };
    } else {
      // Payment failed
      return {
        success: false,
        resultCode: body.ResultCode,
        resultDesc: body.ResultDesc,
      };
    }
  } catch (error) {
    console.error('✗ Error validating M-Pesa callback:', error.message);
    return {
      success: false,
      error: error.message,
    };
  }
};
