import { Navigate } from 'react-router-dom';
import { isDoctorLoggedIn } from './doctorAuth';

function DoctorProtectedRoute({ children }) {
  return isDoctorLoggedIn() ? children : <Navigate to="/doctor-login" replace />;
}

export default DoctorProtectedRoute;
