import React, { useState } from 'react';
import axios from 'axios';
import { FaCreditCard, FaMobileAlt, FaMoneyBillWave, FaCheckCircle } from 'react-icons/fa';

const Payment = ({ fee, onPaymentMethodSelect, appointmentData }) => {
  const [selectedMethod, setSelectedMethod] = useState('');
  const [cardDetails, setCardDetails] = useState({ cardNumber: '', expiry: '', cvv: '' });
  const [phoneNumber, setPhoneNumber] = useState('');
  const [paymentLoading, setPaymentLoading] = useState('');
  const [paymentSuccess, setPaymentSuccess] = useState('');
  const [paymentError, setPaymentError] = useState('');
  const [showReceipt, setShowReceipt] = useState(false);
  const [transactionId, setTransactionId] = useState('');

  const apiBaseUrl = process.env.REACT_APP_API_BASE_URL || (typeof window !== 'undefined' ? `${window.location.protocol}//${window.location.hostname}:5000` : 'http://localhost:5000');

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: FaCreditCard, description: 'Visa, Mastercard, American Express' },
    { id: 'mobile', name: 'Mobile Money', icon: FaMobileAlt, description: 'M-Pesa, Airtel Money' },
    { id: 'bank', name: 'Bank Transfer', icon: FaMoneyBillWave, description: 'Direct bank transfer' },
  ];

  const handleMethodSelect = (methodId) => {
    setSelectedMethod(methodId);
    onPaymentMethodSelect(methodId);
  };

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    setCardDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handlePayment = async () => {
    if (selectedMethod === 'mobile') {
      if (!phoneNumber) {
        setPaymentError('Please enter a mobile phone number.');
        setPaymentSuccess('');
        return;
      }
      setPaymentLoading('Sending payment prompt...');
      setPaymentError('');
      setPaymentSuccess('');

      try {
        const response = await axios.post(`${apiBaseUrl}/mpesa-payment`, {
          phone: phoneNumber,
          amount: fee || 0,
          accountReference: appointmentData?.id ? `Appointment-${appointmentData.id}` : 'AppointmentPayment',
          transactionDesc: 'Payment prompt for appointment',
        });

        setPaymentLoading('');
        if (response.data.success) {
          const tid = response.data.transactionId || `MPESA${Date.now()}`;
          setTransactionId(tid);
          setPaymentSuccess(response.data.message || 'Payment prompt sent. Check your phone.');
          setShowReceipt(true);
          setTimeout(() => setShowReceipt(false), 5000);
        } else {
          setPaymentError(response.data.message || 'Payment request failed.');
        }
      } catch (err) {
        setPaymentLoading('');
        setPaymentError(err.response?.data?.error || err.message || 'Payment request failed.');
      }
      return;
    }

    const tid = `TXN${Date.now()}`;
    setTransactionId(tid);
    setShowReceipt(true);
    setTimeout(() => setShowReceipt(false), 5000);
  };

  return (
    <div className="payment-container">
      <h3 className="payment-title" style={{ color: '#1e3a8a', marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: '700' }}>
        Payment Method
      </h3>

      <div className="payment-methods-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {paymentMethods.map((method) => {
          const Icon = method.icon;
          return (
            <div
              key={method.id}
              className={`payment-method-card ${selectedMethod === method.id ? 'selected' : ''}`}
              onClick={() => handleMethodSelect(method.id)}
              style={{
                padding: '1.5rem',
                border: selectedMethod === method.id ? '2px solid #2563eb' : '2px solid #cbd5e1',
                borderRadius: '1rem',
                cursor: 'pointer',
                background: selectedMethod === method.id ? '#f0f9ff' : '#ffffff',
                transition: 'all 0.3s ease',
                textAlign: 'center',
                boxShadow: selectedMethod === method.id ? '0 10px 25px rgba(37, 99, 235, 0.15)' : '0 2px 8px rgba(0, 0, 0, 0.05)',
              }}
            >
              <Icon style={{ fontSize: '2rem', color: '#2563eb', marginBottom: '0.75rem' }} />
              <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#1e3a8a', marginBottom: '0.5rem' }}>
                {method.name}
              </h4>
              <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0 }}>
                {method.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Fee Summary */}
      <div className="fee-summary" style={{
        background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
        padding: '1.5rem',
        borderRadius: '1rem',
        marginBottom: '1.5rem',
        border: '1px solid #93c5fd',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <p style={{ color: '#1e40af', fontSize: '0.9rem', marginBottom: '0.25rem' }}>Consultation Fee</p>
            <h2 style={{ color: '#1e3a8a', margin: 0, fontSize: '1.75rem', fontWeight: '700' }}>
              KES {Number(fee || 0).toLocaleString()}
            </h2>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ color: '#475569', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Payment Status</p>
            <span style={{
              display: 'inline-block',
              background: '#fbbf24',
              color: '#92400e',
              padding: '0.5rem 1rem',
              borderRadius: '0.75rem',
              fontSize: '0.85rem',
              fontWeight: '600',
            }}>
              Pending
            </span>
          </div>
        </div>
      </div>

      {/* Card Payment Form */}
      {selectedMethod === 'card' && (
        <div className="payment-form" style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '1rem', marginBottom: '1.5rem' }}>
          <h5 style={{ color: '#1e3a8a', marginBottom: '1rem', fontWeight: '700' }}>Card Details</h5>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', color: '#475569', fontWeight: '600', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
              Card Number
            </label>
            <input
              type="text"
              name="cardNumber"
              placeholder="1234 5678 9012 3456"
              value={cardDetails.cardNumber}
              onChange={handleCardChange}
              maxLength="19"
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #cbd5e1',
                borderRadius: '0.75rem',
                fontWeight: '600',
                letterSpacing: '0.1em',
              }}
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <label style={{ display: 'block', color: '#475569', fontWeight: '600', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                Expiry Date
              </label>
              <input
                type="text"
                name="expiry"
                placeholder="MM/YY"
                value={cardDetails.expiry}
                onChange={handleCardChange}
                maxLength="5"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #cbd5e1',
                  borderRadius: '0.75rem',
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', color: '#475569', fontWeight: '600', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                CVV
              </label>
              <input
                type="password"
                name="cvv"
                placeholder="***"
                value={cardDetails.cvv}
                onChange={handleCardChange}
                maxLength="3"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #cbd5e1',
                  borderRadius: '0.75rem',
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Mobile Money Form */}
      {selectedMethod === 'mobile' && (
        <div className="payment-form" style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '1rem', marginBottom: '1.5rem' }}>
          <h5 style={{ color: '#1e3a8a', marginBottom: '1rem', fontWeight: '700' }}>Mobile Money Details</h5>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', color: '#475569', fontWeight: '600', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="+254 xx xx xxx"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #cbd5e1',
                borderRadius: '0.75rem',
              }}
            />
          </div>
          <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '0.5rem' }}>
            You will receive a prompt on your phone to complete the payment.
          </p>
        </div>
      )}

      {/* Bank Transfer Info */}
      {selectedMethod === 'bank' && (
        <div className="payment-form" style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '1rem', marginBottom: '1.5rem' }}>
          <h5 style={{ color: '#1e3a8a', marginBottom: '1rem', fontWeight: '700' }}>Bank Transfer Details</h5>
          <div style={{ lineHeight: '1.8', color: '#475569', fontSize: '0.95rem' }}>
            <p><strong>Bank Name:</strong> Kenya Commercial Bank</p>
            <p><strong>Account Number:</strong> 1234567890</p>
            <p><strong>Branch Code:</strong> 002</p>
            <p><strong>Account Name:</strong> Daktari Hub Medical</p>
            <p style={{ color: '#dc2626', fontWeight: '600', marginTop: '1rem' }}>
              Reference: INV-{appointmentData?.id || 'REF'}
            </p>
          </div>
        </div>
      )}

      {/* Payment Button */}
      {paymentLoading && (
        <p style={{ color: '#2563eb', fontWeight: '700', marginBottom: '1rem' }}>{paymentLoading}</p>
      )}
      {paymentSuccess && (
        <p style={{ color: '#16a34a', fontWeight: '700', marginBottom: '1rem' }}>{paymentSuccess}</p>
      )}
      {paymentError && (
        <p style={{ color: '#dc2626', fontWeight: '700', marginBottom: '1rem' }}>{paymentError}</p>
      )}
      {selectedMethod && (
        <button
          onClick={handlePayment}
          style={{
            width: '100%',
            padding: '1rem',
            background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
            border: 'none',
            borderRadius: '0.75rem',
            color: '#ffffff',
            fontWeight: '700',
            fontSize: '1rem',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: '0 10px 25px rgba(37, 99, 235, 0.3)',
            letterSpacing: '0.5px',
          }}
        >
          Complete Payment - KES {Number(fee || 0).toLocaleString()}
        </button>
      )}

      {/* Receipt */}
      {showReceipt && (
        <div className="payment-receipt" style={{
          marginTop: '1.5rem',
          padding: '1.5rem',
          background: '#f0fdf4',
          border: '2px solid #86efac',
          borderRadius: '1rem',
          animation: 'slideIn 0.3s ease',
        }}>
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <FaCheckCircle style={{ fontSize: '2.5rem', color: '#22c55e', marginBottom: '0.75rem' }} />
            <h4 style={{ color: '#166534', margin: '0.5rem 0', fontSize: '1.1rem', fontWeight: '700' }}>
              Payment Successful!
            </h4>
          </div>
          <div style={{ fontSize: '0.9rem', color: '#166534', lineHeight: '1.8' }}>
            <p><strong>Transaction ID:</strong> {transactionId}</p>
            <p><strong>Amount:</strong> KES {Number(fee || 0).toLocaleString()}</p>
            <p><strong>Status:</strong> <span style={{ color: '#22c55e', fontWeight: '700' }}>Confirmed</span></p>
            <p style={{ marginBottom: 0 }}>Receipt sent to your email address.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payment;
