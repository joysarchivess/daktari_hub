

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;


import './App.css';
import "bootstrap/dist/css/bootstrap.css";
import{BrowserRouter,Routes,Route} from 'react-router-dom';
import Home from './components/Home';
import Doctor from './components/Doctor';
import Contact from './components/Contact';
import About from './components/About';
import Login from './components/Login';
import Signup from './components/SignUp';
import MyAppointment from './components/MyAppointment';
import DoctorLogin  from './components/DoctorLogin';
import Appointment from './components/Appointment';
<<<<<<< HEAD
import DoctorAuth from './components/DoctorAuth'
=======
>>>>>>> cc6c7abe63085a2d61174059ba72057b15b515ac
import DoctorAppointments from './components/DoctorAppointments';
import DoctorDashboard from './components/DoctorDashboard';
import DoctorProtectedRoute from './components/DoctorProtectedRoute';
import  Navbar  from './pages/Navbar';
import Message from './components/Message';
<<<<<<< HEAD
=======
import Payment from './components/Payment';
>>>>>>> cc6c7abe63085a2d61174059ba72057b15b515ac
import { FaUserMd } from 'react-icons/fa';
// import Signin from './ components/Signin';
// import Addproducts from './ components/Addproducts';
// import Getproducts from './ components/Getproducts';
// import Makepayment from './ components/Makepayment';



function App() {
  return (
    <BrowserRouter>
      <div className='App'>
        <FaUserMd size={22}/>
        <Navbar />
        {/* Routes */}
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/doctor' element={<Doctor />} />
          <Route path='/message' element={<Message />} />
<<<<<<< HEAD

          <Route path='/doctorAuth' element={<doctorAuth />} />
=======
    
>>>>>>> cc6c7abe63085a2d61174059ba72057b15b515ac
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/myappointment' element={<MyAppointment />} />
<<<<<<< HEAD
=======
          <Route path='/payment' element={<Payment />} />
>>>>>>> cc6c7abe63085a2d61174059ba72057b15b515ac
          <Route path='/doctor-login' element={<DoctorLogin />} />
          <Route path='/doctor-dashboard' element={<DoctorProtectedRoute><DoctorDashboard/></DoctorProtectedRoute>} />
          <Route path='/appointment' element={<Appointment />} />
          <Route path='/doctorappointments' element={<DoctorAppointments />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;



