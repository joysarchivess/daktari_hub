import { Navigate } from 'react-router-dom';
<<<<<<< HEAD
import { isDoctorLoggedIn } from './DoctorAuth';
=======
import { isDoctorLoggedIn } from './Doctorschedule';
>>>>>>> cc6c7abe63085a2d61174059ba72057b15b515ac

function DoctorProtectedRoute({ children }) {
  return isDoctorLoggedIn() ? children : <Navigate to="/doctor-login" replace />;
}

export default DoctorProtectedRoute;
