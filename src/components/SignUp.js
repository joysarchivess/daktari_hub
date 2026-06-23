import "bootstrap/dist/css/bootstrap.min.css";
import {Link} from "react-router-dom"; 


const Signup = () => {

    return (
        <div className="container home-page py-5">
            <div className="row justify-content-center">
                <div className="col-md-7 col-lg-5">
                    <div className="card shadow-lg p-4 border-0" style={{ borderRadius: '1.5rem', background: 'rgba(255,255,255,0.97)' }}>
                        <div className="text-center mb-4">
                            <span className="hero-badge">Create your account</span>
                            <h2 className="fw-bold mb-2" style={{ color: '#2563eb' }}>Sign Up</h2>
                            <p className="text-muted mb-0">Join Daktari Hub for better health</p>
                        </div>
                        <form>
                            <div className="mb-3">
                                <input
                                    type="text"
                                    placeholder="Enter username"
                                    className="form-control form-control-lg"
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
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
                            <div className="mb-3">
                                <input
                                    type="text"
                                    placeholder="Enter phone number"
                                    className="form-control form-control-lg"
                                    required
                                />
                            </div>
                            <div className="d-grid mb-3">
                                <button type="submit" className="btn btn-pink btn-lg">Sign Up</button>
                            </div>
                        </form>
                        <div className="text-center mt-2">
                            <span className="text-muted">Already have an account? </span>
                            <Link to="/login" className="fw-bold" style={{ color: '#2563eb' }}>Sign In</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Signup;