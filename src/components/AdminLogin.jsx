import React, { useState } from 'react';
import axios from 'axios';
import './Login.css';

const AdminLogin = ({ onLoginSuccess, onNavigate }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await axios.post('http://localhost:5000/api/auth/login', {
                email,
                password
            });

            const { token, user } = response.data;

            if (user.role !== 'admin') {
                setError('Access denied. Admin role required.');
                setLoading(false);
                return;
            }

            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            
            onLoginSuccess(user, token);
            onNavigate('admin-panel');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <div className="login-header">
                    <h2>Admin Access</h2>
                </div>
                
                <div className="login-step-content">
                    <p className="sub-text">Enter your admin credentials</p>

                    {error && <div style={{ color: 'red', marginBottom: '15px', fontSize: '0.9rem' }}>{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <input
                                type="email"
                                placeholder="Admin Email"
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
                            {loading ? 'Logging in...' : 'Login as Admin'}
                        </button>
                    </form>
                    
                    <div className="back-link" onClick={() => onNavigate('home')} style={{ marginTop: '20px', cursor: 'pointer', color: '#666' }}>
                        Back to Store
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;
