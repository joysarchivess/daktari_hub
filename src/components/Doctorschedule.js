export const DOCTOR_SESSION_KEY = 'doctorAuthData';

export const getDoctorAuth = () => {
  try {
    return JSON.parse(localStorage.getItem(DOCTOR_SESSION_KEY) || 'null');
  } catch (error) {
    return null;
  }
};

export const isDoctorLoggedIn = () => {
  const auth = getDoctorAuth();
  if (!auth || auth.loggedIn !== true) return false;
  if (!auth.secret || typeof auth.secret !== 'string') return false;
  if (!auth.expiry) return false;

  const expiry = new Date(auth.expiry);
  return expiry > new Date();
};

const makeDoctorSecret = () => {
  return Array.from({ length: 6 }, () => Math.floor(Math.random() * 10)).join('');
};

export const createDoctorSession = (email = 'doctor@example.com') => {
  const secret = makeDoctorSecret();
  const expiry = new Date(Date.now() + 30 * 60 * 1000).toISOString();
  const doctorName = `Dr. ${email.split('@')[0].replace(/[^a-zA-Z]/g, '') || 'Doctor'}`;
  const auth = { loggedIn: true, secret, expiry, doctorName };
  localStorage.setItem(DOCTOR_SESSION_KEY, JSON.stringify(auth));
  return auth;
};

export const renewDoctorSession = () => {
  const auth = getDoctorAuth();
  if (!auth) return createDoctorSession();
  const updated = {
    ...auth,
    secret: makeDoctorSecret(),
    expiry: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
  };
  localStorage.setItem(DOCTOR_SESSION_KEY, JSON.stringify(updated));
  return updated;
};

export const clearDoctorSession = () => {
  localStorage.removeItem(DOCTOR_SESSION_KEY);
};
