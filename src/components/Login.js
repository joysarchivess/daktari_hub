import React from 'react';
import { Link } from "react-router-dom";
// // import axios from "axios"; //this is a library that allows access to backend API
// import { useState om "react";  //used for state management


const Login = () => {
    //create hooks
    // const [success, setSuccess] = useState("");
    // const [email, setEmail] = useState("");
    // const [password, setPassword] = useState("");
    // const navigation = useNavigate();

    // // set of hooks to assist in monitoring signup process 
    // const [error, setError] = useState("");
    // const [loading, setLoading] = useState("");


    // function to assist us in form submission 
 

        return (
            <div className="container home-page py-5">
                <div className="row justify-content-center">
                    <div className="col-md-7 col-lg-5">
                        <div className="card shadow-lg p-4 border-0" style={{ borderRadius: '1.5rem', background: 'rgba(255,255,255,0.97)' }}>
                            <div className="text-center mb-4">
                                <span className="hero-badge">Welcome Back!</span>
                                <h2 className="fw-bold mb-2" style={{ color: '#d6336c' }}>Sign In</h2>
                                <p className="text-muted mb-0">Access your Daktari Hub account</p>
                            </div>
                            <form>
                                <div className="mb-3">
                                    <input
                                        type="email"
                                        placeholder="Enter email"
                                        className="form-control form-control-lg"
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <input
                                        type="password"
                                        placeholder="Enter password"
                                        className="form-control form-control-lg"
                                        required
                                    />
                                </div>
                                <div className="d-grid mb-3">
                                    <button type="submit" className="btn btn-pink btn-lg">Sign In</button>
                                </div>
                            </form>
                            <div className="text-center mt-2">
                                <span className="text-muted">Don't have an account? </span>
                                <Link to="/signup" className="fw-bold" style={{ color: '#d6336c' }}>Sign Up</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
};


export default Login;
