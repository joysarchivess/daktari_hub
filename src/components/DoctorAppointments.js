
import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
<<<<<<< HEAD
import { isDoctorLoggedIn } from './DoctorAuth';
=======
import { isDoctorLoggedIn } from './Doctorschedule';
>>>>>>> cc6c7abe63085a2d61174059ba72057b15b515ac

const doctorProfiles = [
  { id: 'dr-sarah', name: 'Dr. Sarah Mwangi', specialty: 'Cardiology' },
  { id: 'dr-david', name: 'Dr. David Otieno', specialty: 'Pediatrics' },
  { id: 'dr-grace', name: 'Dr. Grace Kimani', specialty: 'Dermatology' },
  { id: 'dr-michael', name: 'Dr. Michael Njuguna', specialty: 'Neurology' },
];

function DoctorAppointments() {
  const [appointments, setAppointments] = useState([]);
  const isLoggedIn = isDoctorLoggedIn();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('appointments') || '[]');
    setAppointments(stored);
  }, []);

  if (!isLoggedIn) {
    return <Navigate to='/doctor-login' />;
  }

  return (
    <div className='container py-5'>
      <div className='mb-4'>
        <h1 className='fw-bold' style={{ color: '#1e3a8a' }}>Doctor Appointments</h1>
        <p className='text-muted'>All four doctors can review bookings and cancellations in the Daktari Hub clinic dashboard.</p>
      </div>

      <div className='row g-4'>
        {doctorProfiles.map((doctor) => {
          const doctorAppointments = appointments.filter((appointment) => appointment.doctor === doctor.id);
          const cancelledCount = doctorAppointments.filter((appointment) => appointment.status === 'Cancelled').length;

          return (
            <div className='col-12 col-lg-6' key={doctor.id}>
              <div className='card shadow-sm border-0 h-100'>
                <div className='card-body'>
                  <div className='d-flex justify-content-between align-items-start mb-3'>
                    <div>
                      <h5>{doctor.name}</h5>
                      <p className='text-muted mb-0'>{doctor.specialty}</p>
                    </div>
                    <div className='text-end'>
                      <span className='badge bg-primary me-2'>Total {doctorAppointments.length}</span>
                      <span className='badge bg-danger'>Cancelled {cancelledCount}</span>
                    </div>
                  </div>

                  {doctorAppointments.length === 0 ? (
                    <p className='text-muted'>No appointments assigned yet.</p>
                  ) : (
                    <div className='list-group'>
                      {doctorAppointments.map((appointment) => (
                        <div key={appointment.id} className='list-group-item rounded-4 mb-3 p-3' style={{ border: '1px solid #e2e8f0' }}>
                          <div className='d-flex justify-content-between align-items-start mb-2'>
                            <div>
                              <h6 className='mb-1'>{appointment.name}</h6>
                              <p className='text-muted mb-1'>{appointment.reason}</p>
                            </div>
                            <span className={`badge ${appointment.status === 'Cancelled' ? 'bg-danger' : 'bg-success'}`} style={{ fontSize: '0.8rem' }}>{appointment.status}</span>
                          </div>
                          <div className='row text-muted small'>
                            <div className='col-6'>Date: {appointment.date}</div>
                            <div className='col-6'>Time: {appointment.time}</div>
                            <div className='col-6'>Phone: {appointment.phone}</div>
                            <div className='col-6'>Fee: KES {appointment.fee || '0'}</div>
                          </div>
                          <div className='mt-3'>
                            <small>Team notification: all doctors have been updated.</small>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className='mt-5 p-4 rounded-4 shadow-sm' style={{ border: '1px solid #e2e8f0', background: '#f8fafc' }}>
        <h5 style={{ color: '#1e3a8a' }}>Clinic team overview</h5>
        <p className='mb-0 text-muted'>Every booking and cancellation is visible to the full doctor roster so the clinic remains coordinated and ready.</p>
      </div>
    </div>
  );
}

export default DoctorAppointments;





 