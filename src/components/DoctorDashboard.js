import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
<<<<<<< HEAD
import { getDoctorAuth, clearDoctorSession, renewDoctorSession } from './DoctorAuth';
=======
import { getDoctorAuth, clearDoctorSession, renewDoctorSession } from './Doctorschedule';
>>>>>>> cc6c7abe63085a2d61174059ba72057b15b515ac
import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const DoctorDashboard = () => {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const logged = getDoctorAuth && getDoctorAuth();
    if (!logged || !logged.loggedIn) {
      navigate('/doctor-login');
      return;
    }

    const data = JSON.parse(localStorage.getItem('appointments') || '[]');
    setAppointments(data);
  }, [navigate]);

  const handleLogout = () => {
    clearDoctorSession();
    navigate('/doctor-login');
  };

  const handleRenew = () => {
    renewDoctorSession();
    alert('Session renewed for 30 minutes.');
  };

  const totalPatients = appointments.length;
  const paidCount = appointments.filter((a) => a.paid).length;
  const unpaidCount = totalPatients - paidCount;
  const totalRevenue = appointments.reduce((sum, a) => sum + (Number(a.fee) || 0), 0);
  const collectedRevenue = appointments.filter((a) => a.paid).reduce((sum, a) => sum + (Number(a.fee) || 0), 0);
  const pendingRevenue = totalRevenue - collectedRevenue;

  const ageValues = appointments
    .map((a) => Number(a.age))
    .filter((age) => !Number.isNaN(age));
  const averageAge = ageValues.length
    ? (ageValues.reduce((sum, age) => sum + age, 0) / ageValues.length).toFixed(1)
    : '—';

  const diseaseCounts = appointments.reduce((acc, a) => {
    const d = (a.reason || 'Unknown').toLowerCase();
    acc[d] = (acc[d] || 0) + 1;
    return acc;
  }, {});

  const now = new Date();
  const msDay = 24 * 60 * 60 * 1000;
  const weekly = appointments.filter((a) => {
    const d = a.date ? new Date(a.date) : null;
    return d && now - d <= 7 * msDay;
  }).length;
  const monthly = appointments.filter((a) => {
    const d = a.date ? new Date(a.date) : null;
    return d && now - d <= 30 * msDay;
  }).length;
  const yearly = appointments.filter((a) => {
    const d = a.date ? new Date(a.date) : null;
    return d && now - d <= 365 * msDay;
  }).length;

  const ageGroups = appointments.reduce(
    (acc, a) => {
      const age = a.age ? Number(a.age) : null;
      if (age === null || Number.isNaN(age)) acc.unknown++;
      else if (age <= 12) acc.child++;
      else if (age <= 19) acc.teen++;
      else acc.adult++;
      return acc;
    },
    { child: 0, teen: 0, adult: 0, unknown: 0 }
  );

  const pieData = {
    labels: ['Child (0-12)', 'Teens (13-19)', 'Adult (20+)', 'Unknown'],
    datasets: [
      {
        data: [ageGroups.child, ageGroups.teen, ageGroups.adult, ageGroups.unknown],
        backgroundColor: ['#60a5fa', '#3b82f6', '#38bdf8', '#94a3b8'],
        hoverBackgroundColor: ['#60a5fa', '#3b82f6', '#38bdf8', '#94a3b8'],
      },
    ],
  };

  return (
    <div className="doctor-page py-5">
      <div className="doctor-dashboard-top mb-4 d-flex justify-content-between align-items-center">
        <div>
          <p className="doctor-badge">Doctor Portal</p>
          <h1 className="section-heading-title">Clinical Dashboard</h1>
          <p className="text-muted">Secure overview of appointments, payments, and patient age trends.</p>
        </div>
        <div className="doctor-controls">
          <button className="btn btn-outline-light me-2" onClick={handleRenew}>Renew Session</button>
          <button className="btn btn-pink" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-sm-6 col-xl-3">
          <div className="doctor-stat-card">
            <p className="stat-label">Total Patients</p>
            <h3>{totalPatients}</h3>
            <span className="stat-note">Tracked appointments</span>
          </div>
        </div>
        <div className="col-sm-6 col-xl-3">
          <div className="doctor-stat-card">
            <p className="stat-label">Paid Visits</p>
            <h3>{paidCount}</h3>
            <span className="stat-note">Revenue collected</span>
          </div>
        </div>
        <div className="col-sm-6 col-xl-3">
          <div className="doctor-stat-card">
            <p className="stat-label">Pending Payments</p>
            <h3>{unpaidCount}</h3>
            <span className="stat-note">Visits awaiting billing</span>
          </div>
        </div>
        <div className="col-sm-6 col-xl-3">
          <div className="doctor-stat-card">
            <p className="stat-label">Avg Patient Age</p>
            <h3>{averageAge}</h3>
            <span className="stat-note">Based on reported ages</span>
          </div>
        </div>
      </div>

      <div className="row g-4 mt-4">
        <div className="col-lg-6">
          <div className="doctor-dashboard-card p-4">
            <div className="card-heading">
              <h3>Payment Summary</h3>
              <span className="badge">Financial</span>
            </div>
            <div className="payment-summary-grid">
              <div>
                <p className="summary-label">Total Billings</p>
                <p className="summary-value">KES {totalRevenue.toLocaleString()}</p>
              </div>
              <div>
                <p className="summary-label">Collected</p>
                <p className="summary-value text-success">KES {collectedRevenue.toLocaleString()}</p>
              </div>
              <div>
                <p className="summary-label">Pending</p>
                <p className="summary-value text-warning">KES {pendingRevenue.toLocaleString()}</p>
              </div>
            </div>
            <div className="mt-3">
              <h6>Recent Payment Status</h6>
              {appointments.length === 0 ? (
                <p className="text-muted">No payment data available yet.</p>
              ) : (
                <ul className="status-list">
                  {appointments.slice(0, 4).map((a, i) => (
                    <li key={i} className={a.paid ? 'status-paid' : 'status-unpaid'}>
                      {a.name || 'Patient'} — {a.date || 'No date'} — {a.paid ? 'Paid' : 'Pending'}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="doctor-dashboard-card p-4">
            <div className="card-heading">
              <h3>Age Overview</h3>
              <span className="badge">Demographics</span>
            </div>
            <div className="row g-3 align-items-center">
              <div className="col-md-6">
                <ul className="age-breakdown-list">
                  <li>Child (0-12): <strong>{ageGroups.child}</strong></li>
                  <li>Teens (13-19): <strong>{ageGroups.teen}</strong></li>
                  <li>Adult (20+): <strong>{ageGroups.adult}</strong></li>
                  <li>Unknown: <strong>{ageGroups.unknown}</strong></li>
                </ul>
              </div>
              <div className="col-md-6">
                <Pie data={pieData} />
              </div>
            </div>
            <p className="text-muted mt-3">Age distribution helps you plan age-specific care and resources.</p>
          </div>
        </div>
      </div>

      <div className="row g-4 mt-4">
        <div className="col-lg-6">
          <div className="doctor-dashboard-card p-4">
            <div className="card-heading">
              <h3>Appointment Insights</h3>
              <span className="badge">Performance</span>
            </div>
            <p>Weekly Visits: <strong>{weekly}</strong></p>
            <p>Monthly Visits: <strong>{monthly}</strong></p>
            <p>Yearly Visits: <strong>{yearly}</strong></p>
            <hr />
            <h6>Upcoming Appointments</h6>
            {appointments.length === 0 ? (
              <p className="text-muted">No upcoming appointments yet.</p>
            ) : (
              <ul className="appointment-list">
                {appointments.slice(0, 5).map((a, i) => (
                  <li key={i}>{a.name || 'Patient'} — {a.date || 'TBD'} {a.time || ''}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <div className="col-lg-6">
          <div className="doctor-dashboard-card p-4">
            <div className="card-heading">
              <h3>Top Conditions</h3>
              <span className="badge">Clinical</span>
            </div>
            {Object.keys(diseaseCounts).length === 0 ? (
              <p className="text-muted">No condition data available yet.</p>
            ) : (
              <ul className="top-conditions-list">
                {Object.entries(diseaseCounts).map(([k, v]) => (
                  <li key={k}>
                    <span>{k.charAt(0).toUpperCase() + k.slice(1)}</span>
                    <strong>{v}</strong>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
