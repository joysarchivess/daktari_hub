import React, { useState } from 'react';



const Appointment = () => {
  const [success, setSuccess] = useState("")
  const [form, setForm] = useState({
    name: '',
    age: '',
    email: '',
    phone: '',
    reason: '',
    department: '',
    doctor: '',
    date: '',
    time: '',
    fee: '',
    paid: false,
  });

  const doctorProfiles = [
    { name: 'Dr. Sarah Mwangi', specialty: 'Cardiology', experience: '12 years' },
    { name: 'Dr. David Otieno', specialty: 'Pediatrics', experience: '9 years' },
    { name: 'Dr. Grace Kimani', specialty: 'Dermatology', experience: '8 years' },
    { name: 'Dr. Michael Njuguna', specialty: 'Neurology', experience: '14 years' },
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

  };
  

  const handleSubmit = (e) => {
    e.preventDefault();
    // Save to localStorage for demo
    const prev = JSON.parse(localStorage.getItem('appointments') || '[]');
    prev.push(form);
    localStorage.setItem('appointments', JSON.stringify(prev));
    setSuccess('Appointment booked successfully!');
    setForm({
      name: '',
      age: '',
      email: '',
      phone: '',
      reason: '',
      department: '',
      doctor: '',
      date: '',
      time: '',
      fee: '',
      paid: false,
    });
  };

  return (
    <div className="container home-page py-5">
      <section className="home-hero mb-5">
        <div className="row gx-4 align-items-center">
          <div className="col-12 col-md-6 mb-4 mb-md-0">
            <img
              src={`${process.env.PUBLIC_URL}/images/doc5.jpg`}
              alt="Daktari"
              className="img-fluid rounded hero-image width-100%"
            />
          </div>
          <div className="col-12 col-md-6">
            <div className="hero-copy">
              <span className="hero-badge">Book your appointment in minutes!</span>
              <h1 className="display-5 fw-bold">Don't let your health take a backseat!</h1>
              <p className="hero-subtitle fs-5 mb-4">
                Fill out the appointment form below to schedule your visit with one of our trusted doctors. Your health is our priority!
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="doctor-specialists mb-5">
        <div className="section-heading text-center mb-4">
          <p className="section-label">Meet our medical team</p>
          <h2>All Doctors on Duty</h2>
        </div>
        <div className="row g-4">
          {doctorProfiles.map((doc) => (
            <div className="col-12 col-md-6 col-lg-3" key={doc.name}>
              <div className="doctor-card p-4 h-100">
                <div className="doctor-card-badge">{doc.specialty}</div>
                <h3>{doc.name}</h3>
                <p>{doc.experience}</p>
                <p className="text-muted">Available for appointments and consultations.</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <form onSubmit={handleSubmit} className="mb-4" style={{background: '#ffffff', borderRadius: '1.5rem', padding: '2.5rem', boxShadow: '0 20px 50px rgba(37, 99, 235, 0.12)', border: '1px solid #e2e8f0', maxWidth: '700px', margin: '0 auto 2rem'}}>
        {success && <div className="alert alert-success">{success}</div>}
        <div style={{marginBottom: '1.25rem', color: '#1e3a8a', fontSize: '1.25rem', fontWeight: 'bold'}}>
          <label htmlFor='name' className='form-label'>Full Name</label>
          <input type='text' className='form-control' id='name' name='name' value={form.name} onChange={handleChange} placeholder='Enter your full name' required />
        </div>
        <div style={{marginBottom: '1.25rem', color: '#1e3a8a', fontSize: '1.25rem', fontWeight: 'bold'}}>
          <label htmlFor='email' className='form-label'>Email address</label>
          <input type='email' className='form-control' id='email' name='email' value={form.email} onChange={handleChange} placeholder='Enter your email address' required />
        </div>
        <div style={{marginBottom: '1.25rem', color: '#1e3a8a', fontSize: '1.25rem', fontWeight: 'bold'}}>
          <label htmlFor='phone' className='form-label'>Phone Number</label>
          <input type='tel' className='form-control' id='phone' name='phone' value={form.phone} onChange={handleChange} placeholder='Enter your phone number' required />
        </div>
        <div style={{marginBottom: '1.25rem', color: '#1e3a8a', fontSize: '1.25rem', fontWeight: 'bold'}}>
          <label htmlFor='age' className='form-label'>Patient Age</label>
          <input type='number' min='0' className='form-control' id='age' name='age' value={form.age} onChange={handleChange} placeholder='Enter patient age' required />
        </div>
        <div style={{marginBottom: '1.25rem', color: '#1e3a8a', fontSize: '1.25rem', fontWeight: 'bold'}}>
          <label htmlFor='fee' className='form-label'>Consultation Fee (KES)</label>
          <input type='number' min='0' className='form-control' id='fee' name='fee' value={form.fee} onChange={handleChange} placeholder='Enter expected fee' required />
        </div>
        <div className='form-check mb-4'>
          <input type='checkbox' id='paid' name='paid' checked={form.paid} onChange={handleChange} className='form-check-input' />
          <label htmlFor='paid' className='form-check-label' style={{fontWeight: '600', color: '#1e293b'}}>Mark as paid now</label>
        </div>
        <div style={{marginBottom: '1.25rem', color: '#1e3a8a', fontSize: '1.25rem', fontWeight: 'bold'}}>
          <label htmlFor='reason' className='form-label'>Reason for Visit</label>
          <input type='text' className='form-control' id='reason' name='reason' value={form.reason} onChange={handleChange} placeholder='Briefly describe your reason for the visit' required />
        </div>
        <div style={{marginBottom: '1.25rem', color: '#1e3a8a', fontSize: '1.25rem', fontWeight: 'bold'}}>
          <label htmlFor='department' className='form-label'>Select Department</label>
          <select className='form-select' id='department' name='department' value={form.department} onChange={handleChange} required>
            <option value='' disabled>Select a department</option>
            <option value='cardiology'>Cardiology</option>
            <option value='pediatrics'>Pediatrics</option>
            <option value='dermatology'>Dermatology</option>
            <option value='neurology'>Neurology</option>
          </select>
        </div>
        <div style={{marginBottom: '1.25rem', color: '#1e3a8a', fontSize: '1.25rem', fontWeight: 'bold'}}>
          <label htmlFor='doctor' className='form-label'>Select Doctor</label>
          <select className='form-select' id='doctor' name='doctor' value={form.doctor} onChange={handleChange} required>
            <option value='' disabled>Select a doctor</option>
            <option value='dr-smith'>Dr. Smith</option>
            <option value='dr-johnson'>Dr. Johnson</option>
            <option value='dr-williams'>Dr. Williams</option>
            <option value='neurology'>Dr. Neurology</option>
          </select>
        </div>

        <div style={{marginBottom: '1.25rem', color: '#1e3a8a', fontSize: '1.25rem', fontWeight: 'bold'}}>
          <label htmlFor='date' className='form-label'>Preferred Date</label>
          <input type='date' className='form-control' id='date' name='date' value={form.date} onChange={handleChange} required />
        </div>
        <div style={{marginBottom: '1.25rem', color: '#1e3a8a', fontSize: '1.25rem', fontWeight: 'bold'}}>
          <label htmlFor='time' className='form-label'>Preferred Time</label>
          <input type='time' className='form-control' id='time' name='time' value={form.time} onChange={handleChange} required />
        </div>
        <button type='submit' className='btn btn-pink w-100' style={{padding: '0.875rem', fontSize: '1rem', fontWeight: '700', letterSpacing: '0.5px', transition: 'all 0.3s ease'}}>Book Appointment</button>
      </form>
      <footer className="home-footer py-4 rounded-4">
        <div className="row gy-3 text-center text-md-start">
          <div className="col-12 col-md-3">
            <p className="mb-0">&copy; 2024 Daktari Hub. All rights reserved.</p>
          </div>
          <div className="col-12 col-md-3">
            <p className="mb-0">Designed by Daktari Hub Team</p>
          </div>
          <div className="col-12 col-md-3">
            <p className="mb-0">Follow us on social media: Facebook | Twitter | Instagram</p>
          </div>
          <div className="col-12 col-md-3">
            <p className="mb-0">Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Appointment;
