import React from 'react';
import { FaHeartbeat, FaHandsHelping, FaShieldAlt } from 'react-icons/fa';

const About = () => {
  return (
    <div className='about-page py-5'>
      <section className='about-hero'>
        <div className='about-text'>
          <p className='section-label'>About Us</p>
          <h1>Building trusted care through technology and compassion.</h1>
          <p>
            Daktari Hub brings healthcare and digital convenience together. We connect patients with experienced doctors, deliver secure medical support, and make appointment management beautifully simple.
          </p>
        </div>
        <div className='about-hero-cards'>
          <div className='about-card'>
            <FaHeartbeat className='about-icon' />
            <h3>Patient-first care</h3>
            <p>We design every feature around comfort, clarity, and reliable medical guidance.</p>
          </div>
          <div className='about-card'>
            <FaShieldAlt className='about-icon' />
            <h3>Secure & trusted</h3>
            <p>Your health data is handled with care, and doctor access is secured for professionals only.</p>
          </div>
          <div className='about-card'>
            <FaHandsHelping className='about-icon' />
            <h3>Accessible support</h3>
            <p>From online scheduling to expert consultation, we deliver responsive care every step of the way.</p>
          </div>
        </div>
      </section>

      <section className='about-values py-5'>
        <div className='section-heading text-center mb-4'>
          <p className='section-label'>Why choose Daktari Hub</p>
          <h2>Healthcare made more human, modern, and dependable.</h2>
        </div>
        <div className='row g-4'>
          <div className='col-md-4'>
            <div className='about-feature-card'>
              <h3>Expert doctors</h3>
              <p>Our provider network includes specialists in cardiology, pediatrics, dermatology, neurology, and more.</p>
            </div>
          </div>
          <div className='col-md-4'>
            <div className='about-feature-card'>
              <h3>Transparent experience</h3>
              <p>Patients can book, pay, and monitor visits with clarity and minimal friction.</p>
            </div>
          </div>
          <div className='col-md-4'>
            <div className='about-feature-card'>
              <h3>Trusted outcomes</h3>
              <p>Our platform supports better communication, faster follow-up, and smarter medical choices.</p>
            </div>
          </div>
        </div>
      </section>

      <section className='about-stats row g-4'>
        <div className='col-md-4'>
          <div className='stat-card'>
            <h4>1000+</h4>
            <p>Consultations booked yearly</p>
          </div>
        </div>
        <div className='col-md-4'>
          <div className='stat-card'>
            <h4>95%</h4>
            <p>Patient satisfaction rating</p>
          </div>
        </div>
        <div className='col-md-4'>
          <div className='stat-card'>
            <h4>4.9/5</h4>
            <p>Doctor service quality score</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
