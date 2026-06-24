const express = require('express');
const axios = require('axios');
const router = express.Router();
const appointmentStore = require('../utils/appointmentStore');

// Environment variables required:
// MPESA_CONSUMER_KEY, MPESA_CONSUMER_SECRET, MPESA_SHORTCODE, MPESA_PASSKEY, MPESA_CALLBACK_URL, MPESA_ENV

const env = process.env.MPESA_ENV || 'sandbox';
const oauthUrl = env === 'production'
  ? 'https://api.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials'
  : 'https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials';
const stkPushUrl = env === 'production'
  ? 'https://api.safaricom.co.ke/mpesa/stkpush/v1/processrequest'
  : 'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest';

async function getAccessToken() {
  const key = process.env.MPESA_CONSUMER_KEY;
  const secret = process.env.MPESA_CONSUMER_SECRET;
  if (!key || !secret) throw new Error('MPESA consumer key/secret not set');

  const token = Buffer.from(`${key}:${secret}`).toString('base64');
  const res = await axios.get(oauthUrl, {
    headers: { Authorization: `Basic ${token}` }
  });
  return res.data.access_token;
}

function getTimestamp() {
  const d = new Date();
  const YYYY = d.getFullYear();
  const MM = String(d.getMonth() + 1).padStart(2, '0');
  const DD = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  const ss = String(d.getSeconds()).padStart(2, '0');
  return `${YYYY}${MM}${DD}${hh}${mm}${ss}`;
}

router.post('/mpesa/initiate', async (req, res) => {
  try {
    const { phone, amount, accountReference = 'DaktariHub', transactionDesc = 'Consultation fee', appointmentId } = req.body;
    if (!phone || !amount) return res.status(400).json({ error: 'phone and amount are required' });

    const accessToken = await getAccessToken();

    const shortcode = process.env.MPESA_SHORTCODE;
    const passkey = process.env.MPESA_PASSKEY;
    const callbackURL = process.env.MPESA_CALLBACK_URL;
    if (!shortcode || !passkey || !callbackURL) return res.status(500).json({ error: 'MPESA shortcode/passkey/callback not configured' });

    const timestamp = getTimestamp();
    const password = Buffer.from(`${shortcode}${passkey}${timestamp}`).toString('base64');

    const payload = {
      BusinessShortCode: shortcode,
      Password: password,
      Timestamp: timestamp,
      TransactionType: 'CustomerPayBillOnline',
      Amount: amount,
      PartyA: phone.replace(/\D/g, ''),
      PartyB: shortcode,
      PhoneNumber: phone.replace(/\D/g, ''),
      CallBackURL: callbackURL,
      AccountReference: accountReference,
      TransactionDesc: transactionDesc,
    };

    const response = await axios.post(stkPushUrl, payload, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });

    // Return the Daraja response so client can show status
    return res.json({ ok: true, data: response.data });
  } catch (err) {
    console.error('MPESA initiate error', err.response ? err.response.data : err.message);
    return res.status(500).json({ error: err.response ? err.response.data : err.message });
  }
});

// Endpoint to receive M-Pesa payment notifications (Daraja callback)
router.post('/mpesa/callback', express.json(), async (req, res) => {
  try {
    const body = req.body || {};
    console.log('MPESA Callback received:', JSON.stringify(body).slice(0, 2000));

    // Daraja sends Body.stkCallback structure for STK push
    const stk = body.Body?.stkCallback || body.stkCallback || body;
    const resultCode = stk?.ResultCode ?? stk?.resultCode ?? null;
    const merchantRequestId = stk?.MerchantRequestID || stk?.merchantRequestID || stk?.MerchantRequestID || stk?.MerchantRequestId;
    const checkoutRequestId = stk?.CheckoutRequestID || stk?.checkoutRequestID || stk?.CheckoutRequestId;

    let amount = null;
    let mpesaReceipt = null;
    let phone = null;
    let accountRef = null;

    const items = stk?.CallbackMetadata?.Item || stk?.callbackMetadata?.Item || [];
    if (Array.isArray(items)) {
      items.forEach((it) => {
        const name = it?.Name || it?.name;
        const val = it?.Value || it?.value;
        if (!name) return;
        if (name.toLowerCase() === 'amount') amount = val;
        if (name.toLowerCase().includes('mpesareceiptnumber') || name.toLowerCase().includes('mpesareceipt')) mpesaReceipt = val;
        if (name.toLowerCase() === 'phonenumber') phone = val;
        if (name.toLowerCase() === 'accountreference') accountRef = val;
      });
    }

    accountRef = accountRef || stk?.AccountReference || body?.AccountReference || null;

    // Try to extract appointment id from AccountReference
    let appointmentId = null;
    if (accountRef && String(accountRef).startsWith('Appointment-')) {
      appointmentId = String(accountRef).split('Appointment-')[1];
    } else {
      // fallback: search for Appointment- in full payload
      const flat = JSON.stringify(body);
      const m = flat.match(/Appointment-([A-Za-z0-9-_:.]+)/);
      if (m) appointmentId = m[1];
    }

    if (appointmentId) {
      const update = {
        status: resultCode === 0 ? 'Paid' : `Payment Failed (${resultCode})`,
        payment: {
          mpesaReceipt,
          amount,
          phone,
          merchantRequestId,
          checkoutRequestId,
          resultCode,
          raw: body,
        }
      };

      const updated = await appointmentStore.updateAppointmentById(appointmentId, update);
      if (updated) {
        console.log('Updated appointment payment status:', updated._id || updated.id);
      } else {
        console.warn('Appointment not found for payment callback id:', appointmentId);
      }
    } else {
      console.warn('No appointment reference found in MPESA callback');
    }

    // Acknowledge Daraja
    return res.json({ ResultCode: 0, ResultDesc: 'Accepted' });
  } catch (err) {
    console.error('Error handling MPESA callback', err);
    return res.status(500).json({ ResultCode: 1, ResultDesc: 'Server error' });
  }
});

module.exports = router;
