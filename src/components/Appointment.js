import React, { useState } from 'react';
import Payment from './Payment';

const doctorProfiles = [
  { id: 'dr-sarah', name: 'Dr. Sarah Mwangi', specialty: 'Cardiology', experience: '12 years', availability: 'Mon - Fri' },
  { id: 'dr-david', name: 'Dr. David Otieno', specialty: 'Pediatrics', experience: '9 years', availability: 'Tue - Sat' },
  { id: 'dr-grace', name: 'Dr. Grace Kimani', specialty: 'Dermatology', experience: '8 years', availability: 'Mon - Thu' },
  { id: 'dr-michael', name: 'Dr. Michael Njuguna', specialty: 'Neurology', experience: '14 years', availability: 'Wed - Sun' },
];

const initialForm = {
  name: '',
  email: '',
  phone: '',
  age: '',
  reason: '',
  department: '',
  doctor: '',
  date: '',
  time: '',
  fee: '',
};

const Appointment = () => {
  const [form, setForm] = useState(initialForm);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [createdAppointment, setCreatedAppointment] = useState(null);
  const [showPayment, setShowPayment] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.doctor) {
      setError('Please select a doctor for your appointment.');
      return;
    }

    const selectedDoctor = doctorProfiles.find((doctor) => doctor.id === form.doctor);
    const newAppointment = {
      ...form,
      id: `A-${Date.now()}`,
      doctorName: selectedDoctor?.name || '',
      specialty: selectedDoctor?.specialty || '',
      status: 'Booked',
      bookedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      notifiedDoctors: doctorProfiles.map((doctor) => doctor.name),
    };

    const storedAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    storedAppointments.push(newAppointment);
    localStorage.setItem('appointments', JSON.stringify(storedAppointments));
    setCreatedAppointment(newAppointment);
    setSuccess('Appointment booked successfully. Your doctor and the Daktari Hub team have been notified.');
    setError('');
    setForm(initialForm);
  };

  return (
    <div className='container py-5'>
      <div className='row align-items-center gy-5 mb-5'>
        <div className='col-lg-6'>
          <span className='badge bg-primary mb-3'>Trusted medical booking</span>
          <h1 className='display-5 fw-bold'>Book a consultation with our specialist team</h1>
          <p className='text-muted fs-5'>Choose a doctor, reserve a convenient time and manage your appointment from your dashboard.</p>
          <div className='row g-3 mt-4'>
            <div className='col-6'>
              <div className='p-4 bg-white rounded-4 shadow-sm'>
                <h6 className='mb-2'>Instant confirmation</h6>
                <p className='mb-0 text-muted'>Bookings are saved immediately and shared with our team.</p>
              </div>
            </div>
            <div className='col-6'>
              <div className='p-4 bg-white rounded-4 shadow-sm'>
                <h6 className='mb-2'>Team notifications</h6>
                <p className='mb-0 text-muted'>All four doctors receive notifications for every appointment.</p>
              </div>
            </div>
          </div>
        </div>
        <div className='col-lg-6'>
          <img src={`${process.env.PUBLIC_URL}/images/doc3.jpg`} alt='Medical team' className='img-fluid rounded-4 shadow-sm' />
        </div>
      </div>

      <div className='row g-4 mb-5'>
        {doctorProfiles.map((doctor) => (
          <div className='col-sm-6 col-xl-3' key={doctor.id}>
            <div className='card border-0 shadow-sm h-100'>
              <div className='card-body'>
                <h5>{doctor.name}</h5>
                <p className='text-muted mb-1'>{doctor.specialty}</p>
                <p className='mb-2'><small>{doctor.experience}</small></p>
                <span className='badge bg-secondary'>{doctor.availability}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className='row gx-5'>
        <div className='col-lg-7'>
          <div className='card border-0 shadow-sm'>
            <div className='card-body p-4'>
              <h2 className='h4 mb-4' style={{ color: '#1e3a8a' }}>Appointment details</h2>
              {success && <div className='alert alert-success'>{success}</div>}
              {error && <div className='alert alert-danger'>{error}</div>}

              <form onSubmit={handleSubmit}>
                <div className='row g-3'>
                  <div className='col-md-6'>
                    <label htmlFor='name' className='form-label'>Full Name</label>
                    <input type='text' id='name' name='name' className='form-control' value={form.name} onChange={handleChange} placeholder='Jane Doe' required />
                  </div>
                  <div className='col-md-6'>
                    <label htmlFor='email' className='form-label'>Email</label>
                    <input type='email' id='email' name='email' className='form-control' value={form.email} onChange={handleChange} placeholder='jane@example.com' required />
                  </div>
                </div>

                <div className='row g-3 mt-3'>
                  <div className='col-md-6'>
                    <label htmlFor='phone' className='form-label'>Phone</label>
                    <input type='tel' id='phone' name='phone' className='form-control' value={form.phone} onChange={handleChange} placeholder='+254 7XX XXX XXX' required />
                  </div>
                  <div className='col-md-6'>
                    <label htmlFor='age' className='form-label'>Age</label>
                    <input type='number' id='age' name='age' className='form-control' value={form.age} onChange={handleChange} min='0' required />
                  </div>
                </div>

                <div className='row g-3 mt-3'>
                  <div className='col-md-6'>
                    <label htmlFor='department' className='form-label'>Department</label>
                    <select id='department' name='department' className='form-select' value={form.department} onChange={handleChange} required>
                      <option value='' disabled>Select a department</option>
                      <option value='Cardiology'>Cardiology</option>
                      <option value='Pediatrics'>Pediatrics</option>
                      <option value='Dermatology'>Dermatology</option>
                      <option value='Neurology'>Neurology</option>
                    </select>
                  </div>
                  <div className='col-md-6'>
                    <label htmlFor='doctor' className='form-label'>Doctor</label>
                    <select id='doctor' name='doctor' className='form-select' value={form.doctor} onChange={handleChange} required>
                      <option value='' disabled>Select a doctor</option>
                      {doctorProfiles.map((doctor) => (
                        <option key={doctor.id} value={doctor.id}>{doctor.name} — {doctor.specialty}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className='row g-3 mt-3'>
                  <div className='col-md-6'>
                    <label htmlFor='date' className='form-label'>Preferred Date</label>
                    <input type='date' id='date' name='date' className='form-control' value={form.date} onChange={handleChange} required />
                  </div>
                  <div className='col-md-6'>
                    <label htmlFor='time' className='form-label'>Preferred Time</label>
                    <input type='time' id='time' name='time' className='form-control' value={form.time} onChange={handleChange} required />
                  </div>
                </div>

                <div className='row g-3 mt-3'>
                  <div className='col-md-6'>
                    <label htmlFor='reason' className='form-label'>Reason for visit</label>
                    <input type='text' id='reason' name='reason' className='form-control' value={form.reason} onChange={handleChange} required />
                  </div>
                  <div className='col-md-6'>
                    <label htmlFor='fee' className='form-label'>Consultation fee</label>
                    <input type='number' id='fee' name='fee' className='form-control' value={form.fee} onChange={handleChange} min='0' required />
                  </div>
                </div>

                <button type='submit' className='btn btn-primary btn-lg w-100 mt-4'>Confirm booking</button>
              </form>
              {createdAppointment && (
                <div className='mt-4'>
                  <p className='mb-2'>You can pay for this appointment now to confirm your slot.</p>
                  <button className='btn btn-success w-100' onClick={() => setShowPayment((s) => !s)}>
                    {showPayment ? 'Hide Payment' : 'Pay now'}
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className='col-lg-5'>
            <div className='card border-0 shadow-sm mb-4'>
              <div className='card-body p-4'>
                <h3 className='h5 mb-3' style={{ color: '#1e3a8a' }}>Appointment benefits</h3>
                <ul className='list-unstyled text-muted' style={{ lineHeight: '2' }}>
                  <li>• Personalized consultation with the doctor you choose.</li>
                  <li>• Immediate booking confirmation and team notification.</li>
                  <li>• Easy cancellation from the patient dashboard.</li>
                  <li>• Full transparency on fees and appointment status.</li>
                </ul>
              </div>
            </div>

            <div className='card border-0 shadow-sm'>
              <div className='card-body p-4'>
                <h3 className='h5 mb-3' style={{ color: '#1e3a8a' }}>Team notification</h3>
                <p className='text-muted'>All four doctors are notified for every booking and every cancellation, keeping the clinic aligned.</p>
                <div className='d-flex flex-column gap-3'>
                  {doctorProfiles.map((doctor) => (
                    <div key={doctor.id} className='d-flex justify-content-between align-items-center p-3 rounded-4 bg-light'>
                      <div>
                        <strong>{doctor.name}</strong>
                        <div className='text-muted small'>{doctor.specialty}</div>
                      </div>
                      <span className='badge bg-success'>Notified</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {showPayment && createdAppointment && (
            <div className='col-12 mt-4'>
              <Payment appointmentId={createdAppointment.id} fee={createdAppointment.fee} onSuccess={(data) => {
                // Optionally update appointment status locally
                const stored = JSON.parse(localStorage.getItem('appointments') || '[]');
                const idx = stored.findIndex((a) => a.id === createdAppointment.id);
                if (idx > -1) {
                  stored[idx].status = 'Payment Pending';
                  localStorage.setItem('appointments', JSON.stringify(stored));
                }
                setShowPayment(false);
              }} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Appointment;
