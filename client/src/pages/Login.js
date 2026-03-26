import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('http://43.205.142.109:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login failed');
      localStorage.setItem('token', data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>Welcome Back</h2>
      <p>Sign in to your account to continue planning your trips</p>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>Email Address</label>
        <input type="email" placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} required />
        <label>Password</label>
        <input type="password" placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} required />
        <button className="btn gradient" type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
        {error && <div style={{color: '#ef4444', marginTop: '0.5rem', fontWeight: '500'}}>{error}</div>}
      </form>
      <div className="auth-link">Don't have an account? <Link to="/register">Sign up here</Link></div>
    </div>
  );
};

export default Login; 