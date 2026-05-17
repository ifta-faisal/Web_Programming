
import React, { useState } from 'react';
import axios from 'axios';
import './Login.css';

const Login = ({ onNavigate, onLoginSuccess }) => {
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [code, setCode] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleEmailSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await axios.post('http://localhost:5000/api/auth/signup', { email, password });
            setStep(2);
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    const handleCodeSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await axios.post('http://localhost:5000/api/auth/verify', { email, otp: code });
            
            // After verification, we need to login to get the token
            const loginRes = await axios.post('http://localhost:5000/api/auth/login', { email, password });
            const { token, user } = loginRes.data;
            
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            
            onLoginSuccess(user, token);
            alert('Logged in successfully!');
            onNavigate('home');
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid code');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <div className="login-header">
                    {/* Logo SVG matching the one in Header */}
                    <svg width="200" height="60" viewBox="0 0 300 60" fill="none">
                        {/* Improved NewBeeDrone Logo approximation */}
                        <g transform="translate(20, 10)">
                            <path d="M25 0 L40 10 L40 30 L25 40 L10 30 L10 10 Z" fill="none" stroke="black" strokeWidth="2.5" />
                            <circle cx="25" cy="20" r="8" fill="none" stroke="black" strokeWidth="2.5" />
                            {/* Propeller arms */}
                            <circle cx="10" cy="5" r="5" stroke="black" strokeWidth="2" />
                            <circle cx="40" cy="5" r="5" stroke="black" strokeWidth="2" />
                            <circle cx="10" cy="35" r="5" stroke="black" strokeWidth="2" />
                            <circle cx="40" cy="35" r="5" stroke="black" strokeWidth="2" />
                        </g>
                        <text x="70" y="38" fontFamily="Arial" fontWeight="bold" fontSize="32" fill="black">RoboXpressbd</text>
                    </svg>
                </div>

                {step === 1 ? (
                    <div className="login-step-content">
                        <h2>Sign in</h2>
                        <p className="sub-text">Sign in or create an account</p>

                        <button className="btn-shop-pay" style={{ background: '#4285F4' }}>
                            Continue with <span className="shop-text">gmail</span>
                        </button>

                        <div className="divider">
                            <span>or</span>
                        </div>

                        {error && <p style={{ color: 'red', fontSize: '0.8rem' }}>{error}</p>}

                        <form onSubmit={handleEmailSubmit}>
                            <div className="input-group">
                                <input
                                    type="email"
                                    placeholder="Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="input-group">
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                            <button type="submit" className="btn-continue" disabled={loading}>
                                {loading ? 'Sending OTP...' : 'Continue'}
                            </button>
                        </form>
                        <p style={{ fontSize: '0.7rem', marginTop: '10px', color: '#666' }}>
                            If you already have an account, this will log you in.
                        </p>
                    </div>
                ) : (
                    <div className="login-step-content">
                        <h2>Enter code</h2>
                        <p className="sub-text">Sent to {email}</p>

                        {error && <p style={{ color: 'red', fontSize: '0.8rem' }}>{error}</p>}

                        <form onSubmit={handleCodeSubmit}>
                            <div className="input-group">
                                <input
                                    type="text"
                                    placeholder="6-digit code"
                                    value={code}
                                    onChange={(e) => setCode(e.target.value)}
                                    required
                                />
                            </div>
                            <button type="submit" className="btn-continue" disabled={loading}>
                                {loading ? 'Verifying...' : 'Submit'}
                            </button>
                        </form>

                        <div className="back-link" onClick={() => setStep(1)}>
                            Sign in with a different email
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Login;
