<<<<<<< HEAD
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
=======
import React, { useEffect, useState } from 'react';

const initialForm = {
  appointmentId: '',
  cardHolder: '',
  cardNumber: '',
  expiry: '',
  cvv: '',
  mobileNumber: '',
  provider: 'M-Pesa',
  amount: '',
  paymentMethod: 'card',
};

const formatCurrency = (value) => {
  return Number(value || 0).toLocaleString('en-US', {
    style: 'currency',
    currency: 'KES',
    maximumFractionDigits: 0,
  });
};

const Payment = () => {
  const [appointments, setAppointments] = useState([]);
  const [payments, setPayments] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const storedAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    setAppointments(storedAppointments.filter((appt) => appt.status !== 'Cancelled'));
    const storedPayments = JSON.parse(localStorage.getItem('payments') || '[]');
    setPayments(storedPayments);
  }, []);

  useEffect(() => {
    if (!form.appointmentId) {
      setForm((prev) => ({ ...prev, amount: '' }));
      return;
    }

    const selectedAppointment = appointments.find((appointment) => appointment.id === form.appointmentId);
    if (selectedAppointment) {
      setForm((prev) => ({ ...prev, amount: selectedAppointment.fee || '', paymentMethod: prev.paymentMethod }));
    }
  }, [form.appointmentId, appointments]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    if (!form.amount || Number(form.amount) <= 0) {
      setError('Enter a valid payment amount.');
      return false;
    }

    if (!form.appointmentId) {
      setError('Please select an appointment to pay for.');
      return false;
    }

    if (form.paymentMethod === 'card') {
      if (!form.cardHolder.trim() || !form.cardNumber.trim() || !form.expiry.trim() || !form.cvv.trim()) {
        setError('Please complete all card payment fields.');
        return false;
      }
      if (!/^\d{16}$/.test(form.cardNumber.replace(/\s/g, ''))) {
        setError('Enter a valid 16-digit card number.');
        return false;
      }
      if (!/^\d{3,4}$/.test(form.cvv)) {
        setError('Enter a valid CVV code.');
        return false;
      }
    } else {
      if (!form.mobileNumber.trim()) {
        setError('Enter your mobile number for mobile money payment.');
        return false;
      }
      if (!/^\d{9,12}$/.test(form.mobileNumber.replace(/\D/g, ''))) {
        setError('Enter a valid mobile number.');
        return false;
      }
    }

    setError('');
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const selectedAppointment = appointments.find((appointment) => appointment.id === form.appointmentId);
    if (!selectedAppointment) {
      setError('Selected appointment was not found in your records.');
      return;
    }

    // Mobile money (M-Pesa) -> initiate STK Push via server
    if (form.paymentMethod === 'mobile') {
      (async () => {
        try {
          const resp = await fetch('/api/payments/mpesa/initiate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phone: form.mobileNumber, amount: form.amount, appointmentId: selectedAppointment.id })
          });
          const data = await resp.json();
          if (!resp.ok) {
            setError((data && data.error) ? JSON.stringify(data.error) : 'Failed to initiate M-Pesa payment');
            return;
          }

          // Create a pending payment record locally so user can see receipt while awaiting callback
          const paymentRecord = {
            id: `P-${Date.now()}`,
            appointmentId: selectedAppointment.id,
            patientName: selectedAppointment.name,
            email: selectedAppointment.email,
            phone: selectedAppointment.phone,
            amount: Number(form.amount),
            paymentMethod: `${form.provider} (M-Pesa)`,
            paidAt: new Date().toISOString(),
            status: 'Pending - STK sent',
            metadata: { darajaResponse: data.data || data }
          };

          const updatedPayments = [paymentRecord, ...payments];
          localStorage.setItem('payments', JSON.stringify(updatedPayments));
          setPayments(updatedPayments);

          const updatedAppointments = appointments.map((appointment) => {
            if (appointment.id === selectedAppointment.id) {
              return { ...appointment, status: 'Payment Pending', updatedAt: new Date().toISOString() };
            }
            return appointment;
          });
          localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
          setAppointments(updatedAppointments);

          setMessage('M-Pesa STK Push sent. Enter your PIN on your phone to complete payment.');
          setError('');
          setForm({ ...initialForm, amount: '' });
        } catch (err) {
          console.error('MPESA initiate client error', err);
          setError('Failed to initiate M-Pesa payment. See console for details.');
        }
      })();
      return;
    }

    // Card (client-side simulated) - keep existing local flow
    const paymentRecord = {
      id: `P-${Date.now()}`,
      appointmentId: selectedAppointment.id,
      patientName: selectedAppointment.name,
      email: selectedAppointment.email,
      phone: selectedAppointment.phone,
      amount: Number(form.amount),
      paymentMethod: 'Card payment',
      paidAt: new Date().toISOString(),
      status: 'Paid',
      metadata: { cardHolder: form.cardHolder, last4: form.cardNumber.slice(-4) }
    };

    const updatedPayments = [paymentRecord, ...payments];
    localStorage.setItem('payments', JSON.stringify(updatedPayments));
    setPayments(updatedPayments);

    const updatedAppointments = appointments.map((appointment) => {
      if (appointment.id === selectedAppointment.id) {
        return { ...appointment, status: 'Paid', updatedAt: new Date().toISOString() };
      }
      return appointment;
    });
    localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
    setAppointments(updatedAppointments);

    setMessage(`Payment successful for ${selectedAppointment.name}. Receipt ID: ${paymentRecord.id}`);
    setError('');
    setForm({ ...initialForm, amount: '' });
  };

  const selectedAppointment = appointments.find((appointment) => appointment.id === form.appointmentId);

  return (
    <div className='container py-5'>
      <div className='row gy-4'>
        <div className='col-lg-7'>
          <div className='card shadow-sm border-0'>
            <div className='card-body p-4'>
              <h1 className='h3 mb-3' style={{ color: '#1e3a8a' }}>Patient Payment Portal</h1>
              <p className='text-muted'>Complete your consultation payment securely. Choose your appointment, select a payment method, and submit.</p>

              {message && <div className='alert alert-success'>{message}</div>}
              {error && <div className='alert alert-danger'>{error}</div>}

              <form onSubmit={handleSubmit}>
                <div className='mb-3'>
                  <label htmlFor='appointmentId' className='form-label'>Appointment</label>
                  <select id='appointmentId' name='appointmentId' className='form-select' value={form.appointmentId} onChange={handleChange} required>
                    <option value=''>Select appointment</option>
                    {appointments.map((appointment) => (
                      <option key={appointment.id} value={appointment.id}>
                        {appointment.name} • {appointment.doctorName || appointment.department} • {appointment.date} • {appointment.status === 'Paid' ? 'Paid' : 'Due'}
                      </option>
                    ))}
                  </select>
                </div>

                <div className='row g-3 mb-3'>
                  <div className='col-md-6'>
                    <label className='form-label'>Payment amount</label>
                    <input type='text' className='form-control' value={formatCurrency(selectedAppointment?.fee || form.amount)} readOnly placeholder='KES 0' />
                  </div>
                  <div className='col-md-6'>
                    <label className='form-label'>Payment method</label>
                    <select name='paymentMethod' className='form-select' value={form.paymentMethod} onChange={handleChange}>
                      <option value='card'>Card payment</option>
                      <option value='mobile'>Mobile money</option>
                    </select>
                  </div>
                </div>

                {form.paymentMethod === 'card' ? (
                  <>
                    <div className='mb-3'>
                      <label htmlFor='cardHolder' className='form-label'>Cardholder name</label>
                      <input id='cardHolder' name='cardHolder' type='text' className='form-control' value={form.cardHolder} onChange={handleChange} placeholder='Jane Doe' />
                    </div>
                    <div className='mb-3'>
                      <label htmlFor='cardNumber' className='form-label'>Card number</label>
                      <input id='cardNumber' name='cardNumber' type='text' className='form-control' value={form.cardNumber} onChange={handleChange} placeholder='1234 5678 9012 3456' maxLength='19' />
                    </div>
                    <div className='row g-3'>
                      <div className='col-md-6'>
                        <label htmlFor='expiry' className='form-label'>Expiry date</label>
                        <input id='expiry' name='expiry' type='text' className='form-control' value={form.expiry} onChange={handleChange} placeholder='MM/YY' maxLength='5' />
                      </div>
                      <div className='col-md-6'>
                        <label htmlFor='cvv' className='form-label'>CVV</label>
                        <input id='cvv' name='cvv' type='password' className='form-control' value={form.cvv} onChange={handleChange} placeholder='123' maxLength='4' />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className='mb-3'>
                      <label htmlFor='provider' className='form-label'>Mobile provider</label>
                      <select id='provider' name='provider' className='form-select' value={form.provider} onChange={handleChange}>
                        <option value='M-Pesa'>M-Pesa</option>
                        <option value='Airtel Money'>Airtel Money</option>
                        <option value='T-Kash'>T-Kash</option>
                      </select>
                    </div>
                    <div className='mb-3'>
                      <label htmlFor='mobileNumber' className='form-label'>Mobile number</label>
                      <input id='mobileNumber' name='mobileNumber' type='tel' className='form-control' value={form.mobileNumber} onChange={handleChange} placeholder='2547XXXXXXXX' />
                    </div>
                  </>
                )}

                <button type='submit' className='btn btn-primary btn-lg w-100'>Pay now</button>
              </form>
            </div>
          </div>
        </div>

        <div className='col-lg-5'>
          <div className='card border-0 shadow-sm mb-4'>
            <div className='card-body p-4'>
              <h2 className='h5 mb-3' style={{ color: '#1e3a8a' }}>Payment history</h2>
              {payments.length === 0 ? (
                <p className='text-muted mb-0'>No payments recorded yet. Complete a payment to see receipts here.</p>
              ) : (
                <div className='list-group'>
                  {payments.slice(0, 5).map((payment) => (
                    <div key={payment.id} className='list-group-item list-group-item-action mb-2 shadow-sm'>
                      <div className='d-flex justify-content-between'>
                        <div>
                          <h6 className='mb-1'>{payment.patientName}</h6>
                          <p className='mb-1 text-muted'>{payment.paymentMethod}</p>
                        </div>
                        <span className='badge bg-success align-self-start'>{payment.status}</span>
                      </div>
                      <div className='d-flex justify-content-between text-muted small'>
                        <span>{formatCurrency(payment.amount)}</span>
                        <span>{new Date(payment.paidAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className='card border-0 shadow-sm'>
            <div className='card-body p-4'>
              <h2 className='h5 mb-3' style={{ color: '#1e3a8a' }}>How it works</h2>
              <ul className='list-unstyled text-muted' style={{ lineHeight: '2' }}>
                <li>• Select an appointment from your active bookings.</li>
                <li>• Pay using secure card or mobile money details.</li>
                <li>• The status updates instantly after payment.</li>
                <li>• Review receipts and payment history on this page.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
>>>>>>> cc6c7abe63085a2d61174059ba72057b15b515ac
    </div>
  );
};

export default Payment;
