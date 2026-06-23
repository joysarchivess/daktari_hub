import React, { useEffect, useState } from 'react';
import { FaUserMd } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const [isDoctor, setIsDoctor] = useState(false);

  useEffect(() => {
    setIsDoctor(localStorage.getItem('doctorloggedIn') === 'true');
  }, []);
  return (
    <header className="site-navbar navbar-pink">
      <div className="logo">
        <NavLink to="/" className="navbar-brand">
          Daktari Hub
        </NavLink>
      </div>
      <nav>
        <ul>
          <li>
            <NavLink to='/' className={({ isActive }) => (isActive ? 'active' : '')}>
              HOME
            </NavLink>
          </li>
          <li>
            <NavLink to='/doctor' className={({ isActive }) => (isActive ? 'active' : '')}>
              ALL DOCTORS
            </NavLink>
          </li>
<<<<<<< HEAD
         
=======
          <li>
            <NavLink to='/payment' className={({ isActive }) => (isActive ? 'active' : '')}>
              PAY
            </NavLink>
          </li>
>>>>>>> cc6c7abe63085a2d61174059ba72057b15b515ac
          <li>
            <NavLink to='/contact' className={({ isActive }) => (isActive ? 'active' : '')}>
              CONTACT
            </NavLink>
          </li>
          <li>
            <NavLink to='/about' className={({ isActive }) => (isActive ? 'active' : '')}>
              ABOUT
            </NavLink>
          </li>
           
           <li>
            {isDoctor ? (
              <NavLink to='/doctor-dashboard' className={({ isActive }) => (isActive ? 'active' : '')}>
                Dashboard
              </NavLink>
            ) : (
              <NavLink to='/doctor-login' className={({ isActive }) => (isActive ? 'active' : '')}>
                <FaUserMd size={22}/> 
              </NavLink>
            )}
          </li>
          
          

        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
