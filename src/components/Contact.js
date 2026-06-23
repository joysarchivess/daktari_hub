import React from 'react';


const Contact = () => {
  return (
    <div className='contact-page'>
      <section className='contact-hero'>

        <h1>Contact Us</h1>
        <p>Have questions or need assistance? We're here to help! Reach out to us through any of the following methods:</p>
      </section>
      <section className='contact-container'>
        <div className='contact-info'>
          <h2>Get in Touch</h2>
          <div className='info-box'>
            <h4>Address</h4>
            <p>123 Health St, Wellness City, Country</p>
          </div>
          <div className='info-box'>
            <h4>Email</h4>
            <p>info@daktari.com</p>
          </div>
          <div className='info-box'>
            <h4>Phone</h4>
            <p>+1 (123) 456-7890</p>
          </div>
          <div className='social'>
            <h4>Follow Us</h4>
            <div>
              <span>Facebook</span>
              
              <span>Twitter</span>
              <span>Instagram</span>
            </div>
          </div>
        </div>
        <div className='contact-form'>
          <h2>Send Us a Message</h2>
          <form>
            <div className='form-group'>
              <label htmlFor='name'>Name</label>
              <input type='text' id='name' name='name' required />
            </div>
            <div className='form-group'>
              <label htmlFor='email'>Email</label>
              <input type='email' id='email' name='email' required />
            </div>
            <div className='form-group'>
              <label htmlFor='message'>Message</label>
              <textarea id='message' name='message' rows='5' required></textarea>
            </div>
            <button type='submit'>Send Message</button>
          </form>
        </div>
      </section>
      {/* map section */}
      <section className='map-section'>
        <h2>Our Location</h2>
        <div className='map-container'>
          <iframe
            title='Daktari Hub Location'
            src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086678567714!2d-122.4194154846818!3d37.77492977975971!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c5b5b5b5%3A0x123456789abcdef0!2sDaktari%20Hub%20Clinic!5e0!3m2!1sen!2sus!4v1700000000000'
            width='100%'
            height='450'
            style={{ border: 0 }}
            allowFullScreen=''
            loading='lazy'
          ></iframe>
        </div>
      </section>
      <section className="cta-strip mb-5">
        <div className="row align-items-center">
          <div className="col-12 col-md-8">
            <h2>Start your journey toward better health today</h2>
            <p className="mb-0">Get expert care, easy scheduling, and personalized support at Daktari Hub.</p>
          </div>
          <div className="col-12 col-md-4 text-md-end">
            <a href="/message" className="btn btn-pink btn-lg mt-3 mt-md-0">Chat with Daktari</a>
          </div>
        </div>
      </section>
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
        </div>
      </footer>
    </div>
  );
};

export default Contact;
