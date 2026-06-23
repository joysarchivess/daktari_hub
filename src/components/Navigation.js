import React from 'react';
import { Link } from 'react-router-dom';

const Navigation = () => {
  const userRole = localStorage.getItem('userRole');

  return (
    <nav>
      <Link to="/dashboard">Dashboard</Link>
      
      {/* Only show if role is 'doctor' */}
      {userRole === 'doctor' && (
        <Link to="/appointments">View Appointments</Link>
      )}
    </nav>
  );
};

export default Navigation;
