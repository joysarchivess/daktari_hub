import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Payment = ({ appointmentsProp }) => {
  const [appointments, setAppointments] = useState(appointmentsProp || []);
  const [selectedAppointmentId, setSelectedAppointmentId] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    // fallback to localStorage appointments if none passed
    if (!appointmentsProp) {
      const stored = JSON.parse(localStorage.getItem('appointments') || '[]');
      setAppointments(stored);
    }
  }, [appointmentsProp]);

  const apiBaseUrl = process.env.REACT_APP_API_BASE_URL || '';

  const selectedAppointment = appointments.find((a) => String(a.id) === String(selectedAppointmentId));
  const amount = selectedAppointment?.fee || 500; // default fee if none

  const startMpesaPayment = async () => {
    setMessage('');
    setError('');
    if (!selectedAppointment) return setError('Select an appointment');
    if (!phone) return setError('Enter phone number');

    setLoading(true);
    try {
      const res = await axios.post(`${apiBaseUrl || ''}/api/payments/mpesa/initiate`, {
        phone,
        amount,
        accountReference: `Appointment-${selectedAppointment.id}`,
        transactionDesc: `Payment for appointment ${selectedAppointment.id}`,
      });

      setLoading(false);
      if (res.data && res.data.ok) {
        setMessage('Payment prompt sent to phone. Complete prompt to pay.');
      } else {
        setError(res.data?.error || 'Payment initiation failed');
      }
    } catch (err) {
      setLoading(false);
      setError(err.response?.data?.error || err.message || 'Payment request failed');
    }
  };

  return (
    <div style={{ maxWidth: 680, margin: '0 auto' }}>
      <h3 style={{ color: '#1e3a8a' }}>Pay for Appointment</h3>
      <div style={{ marginBottom: 12 }}>
        <label style={{ display: 'block', marginBottom: 6 }}>Choose appointment</label>
        <select value={selectedAppointmentId} onChange={(e) => setSelectedAppointmentId(e.target.value)} style={{ width: '100%', padding: 8 }}>
          <option value="">-- Select appointment --</option>
          {appointments.map((a) => (
            <option key={a.id} value={a.id}>{`${a.patientName || 'Patient'} — ${a.date || a._id || a.id} — KES ${a.fee || 500}`}</option>
          ))}
        </select>
      </div>

      <div style={{ marginBottom: 12 }}>
        <label style={{ display: 'block', marginBottom: 6 }}>Phone (M-Pesa)</label>
        <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="2547xxxxxxxx" style={{ width: '100%', padding: 8 }} />
      </div>

      <div style={{ marginBottom: 12 }}>
        <strong>Amount:</strong> KES {amount}
      </div>

      {error && <div style={{ color: '#dc2626', marginBottom: 8 }}>{error}</div>}
      {message && <div style={{ color: '#16a34a', marginBottom: 8 }}>{message}</div>}

      <button onClick={startMpesaPayment} disabled={loading} style={{ padding: '10px 14px', background: '#0ea5e9', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>
        {loading ? 'Sending prompt...' : `Pay KES ${amount}`}
      </button>
    </div>
  );
};

export default Payment;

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
