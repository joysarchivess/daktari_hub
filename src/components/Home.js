import React from 'react';
import { Link } from 'react-router-dom';
import { FaStethoscope, FaCalendarAlt, FaUserMd, FaPhone, FaMapMarkerAlt, FaEnvelope, FaClock } from 'react-icons/fa';

const Home = () => {
  return (
    <div className="container home-page py-5">
      <section className="home-hero mb-5">
        <div className="row gx-4 align-items-center">
          <div className="col-12 col-md-6 mb-4 mb-md-0">
            <img
              src={`${process.env.PUBLIC_URL}/images/doc5.jpg`}
              alt="Daktari Joy Liliana Hub"
              className="img-fluid rounded hero-image"
            />
          </div>
          <div className="col-12 col-md-6">
            <div className="hero-copy">
              <span className="hero-badge">Fast, friendly care that fits your schedule</span>
              <h1 className="display-5 fw-bold">Welcome to Daktari Joy Liliana Hub</h1>
              <p className="hero-subtitle fs-5 mb-4">
                Book trusted medical appointments, connect with doctors, and manage your
                health profile in one caring place.
              </p>
              <div className="hero-button-group d-flex gap-3 flex-wrap">
                <Link to="/doctor" className="btn btn-pink btn-lg">
                  Find a Doctor
                </Link>
                <Link to="/login" className="btn btn-outline-light btn-lg">
                  Sign In
                </Link>
                <Link to="/appointment" className="btn btn-success btn-lg">
                  Pay for Appointment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-heading text-center mb-4">
        <p className="section-label">Why choose Daktari Joy Liliana Hub</p>
        <h2>Health care made simple, personal, and beautiful</h2>
      </section>

      <section className="row g-4 feature-card mb-5">
        <div className="col-md-4">
          <div className="card h-100 shadow-sm feature-card-item">
            <div className="card-body text-center">
              <FaUserMd className="text-primary" style={{fontSize: '2.5rem', marginBottom: '1rem'}} />
              <h3 className="h5 text-primary">Trusted Doctors</h3>
              <p>
                Browse specialists with verified credentials and find the right care quickly.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 shadow-sm feature-card-item">
            <div className="card-body text-center">
              <FaCalendarAlt className="text-primary" style={{fontSize: '2.5rem', marginBottom: '1rem'}} />
              <h3 className="h5 text-primary">Easy Booking</h3>
              <p>
                Reserve appointments in just a few clicks and receive timely reminders.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 shadow-sm feature-card-item">
            <div className="card-body text-center">
              <FaStethoscope className="text-primary" style={{fontSize: '2.5rem', marginBottom: '1rem'}} />
              <h3 className="h5 text-primary">Patient Profile</h3>
              <p>
                Keep your information up to date and manage appointments from your profile.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="row gy-4 info-section mb-5">
        <div className="col-12 col-md-3">
          <div className="info-box">
            <div style={{fontSize: '2rem', marginBottom: '0.75rem', color: '#2563eb'}}>
              <FaMapMarkerAlt />
            </div>
            <h3 style={{color: '#1e40af', marginBottom: '1rem'}}>Contact Us</h3>
            <ul style={{listStyle: 'none', padding: 0}}>
              <li style={{marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}><FaMapMarkerAlt style={{fontSize: '0.9rem', color: '#2563eb'}} /> 123 Daktari Hub Street</li>
              <li style={{marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem'}}><FaPhone style={{fontSize: '0.9rem', color: '#2563eb'}} /> +254 792 560 608</li>
              <li style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}><FaEnvelope style={{fontSize: '0.9rem', color: '#2563eb'}} /> joy@gmail.com</li>
            </ul>
          </div>
        </div>
        <div className="col-12 col-md-3">
          <div className="info-box">
            <div style={{fontSize: '2rem', marginBottom: '0.75rem', color: '#2563eb'}}>
              <FaStethoscope />
            </div>
            <h3 style={{color: '#1e40af', marginBottom: '1rem'}}>Services</h3>
            <ul>
              <li>Lab tests</li>
              <li>Physical rehabilitation</li>
              <li>Women care</li>
              <li>Urgent care</li>
              <li>Telemedicine</li>
            </ul>
          </div>
        </div>
        <div className="col-12 col-md-3">
          <div className="info-box">
            <div style={{fontSize: '2rem', marginBottom: '0.75rem', color: '#2563eb'}}>
              <FaUserMd />
            </div>
            <h3 style={{color: '#1e40af', marginBottom: '1rem'}}>Our Practice</h3>
            <ul>
              <li>About Us</li>
              <li>Appointments</li>
              <li>Contact Us</li>
              <li>Doctors</li>
            </ul>
          </div>
        </div>
        <div className="col-12 col-md-3">
          <div className="info-box bg-white shadow-sm rounded-4 p-4">
            <div style={{fontSize: '2rem', marginBottom: '0.75rem', color: '#2563eb'}}>
              <FaClock />
            </div>
            <h3 style={{color: '#1e40af', marginBottom: '1rem'}}>Working Hours</h3>
            <p className="mb-1">Monday - Friday: 9:00 AM - 8:00 PM</p>
            <p className="mb-1">Saturday: 10:00 AM - 4:00 PM</p>
            <p>Sunday: Closed</p>
          </div>
        </div>
      </section>

      <section className="cta-strip mb-5">
        <div className="row align-items-center">
          <div className="col-12 col-md-8">
            <h2>Start your journey toward better health today</h2>
            <p className="mb-0">Get expert care, easy scheduling, and personalized support at Daktari Hub.</p>
          </div>
          <div className="col-12 col-md-4 text-md-end">
            <Link to="/signup" className="btn btn-pink btn-lg mt-3 mt-md-0">Create an Account</Link>
          </div>
        </div>
      </section>

      <footer className="home-footer py-4 rounded-4" style={{background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', borderTop: '2px solid #2563eb'}}>
        <div className="row gy-3 text-center text-md-start">
          <div className="col-12 col-md-3">
            <p className="mb-0" style={{fontWeight: '500', color: '#1e3a8a'}}>&copy; 2024 Daktari Hub. All rights reserved.</p>
          </div>
          <div className="col-12 col-md-3">
            <p className="mb-0" style={{fontWeight: '500', color: '#1e3a8a'}}>Designed by Daktari Hub Team</p>
          </div>
          <div className="col-12 col-md-3">
            <p className="mb-0" style={{fontWeight: '500', color: '#1e3a8a'}}>Follow us on social media: Facebook | Twitter | Instagram</p>
          </div>
          <div className="col-12 col-md-3">
            <p className="mb-0" style={{fontWeight: '500', color: '#1e3a8a'}}>Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
