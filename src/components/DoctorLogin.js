import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUserMd, FaLock, FaShieldAlt } from 'react-icons/fa';
<<<<<<< HEAD
import { createDoctorSession } from './DoctorAuth';
=======
import { createDoctorSession } from './Doctorschedule';
>>>>>>> cc6c7abe63085a2d61174059ba72057b15b515ac

function DoctorLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email === 'doctor@example.com' && password === '10504') {
      createDoctorSession(email);
      navigate('/doctor-dashboard');
    } else {
      alert('Invalid credentials. Please try again.');
    }
  };

  return (
    <div className="doctor-page py-5">
      <div className="doctor-login-card">
        <div className="doctor-login-header text-center mb-4">
          <div className="doctor-login-badge">
            <FaShieldAlt /> Doctor Access Only
          </div>
          <h2 className="doctor-login-title">Doctor Portal Login</h2>
          <p className="text-muted">Secure login for medical professionals only.</p>
        </div>

        <form onSubmit={handleSubmit} className="doctor-login-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <div className="input-icon">
              <FaUserMd className="icon" />
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="doctor@example.com"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="input-icon">
              <FaLock className="icon" />
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter your secure password"
              />
            </div>
          </div>

          <button type="submit" className="btn btn-pink btn-block mt-3">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default DoctorLogin;