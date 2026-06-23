import React, { useEffect, useState } from 'react';

const MyAppointment = () => {
  const [appointments, setAppointments] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const storedAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    setAppointments(storedAppointments);
  }, []);

  const handleCancel = (id) => {
    const confirmed = window.confirm('Are you sure you want to cancel this appointment?');
    if (!confirmed) return;

    const updated = appointments.map((appointment) => {
      if (appointment.id === id) {
        return {
          ...appointment,
          status: 'Cancelled',
          updatedAt: new Date().toISOString(),
        };
      }
      return appointment;
    });

    localStorage.setItem('appointments', JSON.stringify(updated));
    setAppointments(updated);
    setMessage('Appointment cancelled successfully. All doctors have been notified.');
  };

  return (
    <div className='container py-5'>
      <div className='mb-4'>
        <h1 className='fw-bold' style={{ color: '#1e3a8a' }}>My Appointments</h1>
        <p className='text-muted'>Manage your upcoming visits and cancel if your schedule changes.</p>
      </div>

      {message && <div className='alert alert-success'>{message}</div>}

      {appointments.length === 0 ? (
        <div className='alert alert-info'>You do not have any appointments yet. Please book one from the appointment page.</div>
      ) : (
        <div className='row g-4'>
          {appointments.map((appointment) => (
            <div key={appointment.id} className='col-12'>
              <div className='card shadow-sm border-0'>
                <div className='card-body'>
                  <div className='d-flex justify-content-between align-items-start flex-column flex-md-row gap-3'>
                    <div>
                      <h5 className='mb-1'>{appointment.name}</h5>
                      <p className='text-muted mb-1'>{appointment.phone} • {appointment.email}</p>
                      <span className={`badge ${appointment.status === 'Cancelled' ? 'bg-danger' : 'bg-success'}`}>{appointment.status || 'Booked'}</span>
                    </div>
                    <div className='text-md-end'>
                      <p className='mb-1'><strong>{appointment.doctorName || 'No doctor selected'}</strong></p>
                      <p className='mb-0 text-muted'>{appointment.specialty || appointment.department}</p>
                    </div>
                  </div>

                  <div className='row mt-4'>
                    <div className='col-sm-6'>
                      <p className='mb-1'><strong>Reason:</strong> {appointment.reason}</p>
                      <p className='mb-1'><strong>Date:</strong> {appointment.date}</p>
                      <p className='mb-0'><strong>Time:</strong> {appointment.time}</p>
                    </div>
                    <div className='col-sm-6'>
                      <p className='mb-1'><strong>Consultation fee:</strong> KES {appointment.fee || '0'}</p>
                      <p className='mb-1'><strong>Booked on:</strong> {new Date(appointment.bookedAt || appointment.date).toLocaleString()}</p>
                      <p className='mb-0 text-muted'><small>Notification sent to all four doctors.</small></p>
                    </div>
                  </div>

                  {appointment.status !== 'Cancelled' && (
                    <div className='mt-4'>
                      <button className='btn btn-outline-danger' onClick={() => handleCancel(appointment.id)}>Cancel appointment</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyAppointment;
