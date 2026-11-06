import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpenCheck, AlertCircle, LogIn, ShieldCheck, UserCheck } from 'lucide-react';
import { authService } from '../services/api';

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.email.trim() || !formData.password) {
      setError('Please provide both email and password.');
      return;
    }

    try {
      setLoading(true);
      const res = await authService.login(formData);

      if (res.student?.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.message || 'Login failed. Invalid credentials.');
    } finally {
      setLoading(false);
    }
  };

  // Helper to fill demo credentials quickly during viva
  const fillCredentials = (email, password) => {
    setFormData({ email, password });
    setError('');
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <div className="logo-badge">
            <BookOpenCheck size={28} />
          </div>
          <h1>Student & TPO Portal Login</h1>
          <p>Sign in to your Academic & Placement Hub account</p>
        </div>

        {error && (
          <div className="alert alert-danger" role="alert">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="email">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="form-input"
              placeholder="e.g. priyanshu.it@college.edu or admin@college.edu"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', padding: '12px', marginTop: '12px' }}
            disabled={loading}
          >
            {loading ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="spinner spinner-light"></span>
                <span>Authenticating with Atlas...</span>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <LogIn size={18} />
                <span>Log In</span>
              </div>
            )}
          </button>
        </form>

        {/* Quick Viva Demo Credentials Box */}
        <div
          style={{
            marginTop: '24px',
            padding: '14px',
            background: '#f8fafc',
            borderRadius: '10px',
            border: '1px dashed #cbd5e1',
          }}
        >
          <div
            style={{
              fontSize: '0.78rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              color: '#64748b',
              marginBottom: '8px',
              letterSpacing: '0.04em',
            }}
          >
            ⚡ Quick Viva Demo Logins:
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => fillCredentials('priyanshu.it@college.edu', 'StudentPassword123')}
              className="btn btn-secondary btn-sm"
              style={{ fontSize: '0.8rem', flex: 1, padding: '6px 10px' }}
              title="Click to auto-fill Student credentials"
            >
              <UserCheck size={14} color="#1d4ed8" />
              <span>Fill Student</span>
            </button>
            <button
              type="button"
              onClick={() => fillCredentials('admin@college.edu', 'AdminPassword123')}
              className="btn btn-secondary btn-sm"
              style={{ fontSize: '0.8rem', flex: 1, padding: '6px 10px' }}
              title="Click to auto-fill TPO Admin credentials"
            >
              <ShieldCheck size={14} color="#7c3aed" />
              <span>Fill Admin (TPO)</span>
            </button>
          </div>
        </div>

        <div className="auth-footer">
          Don't have an account yet? <Link to="/register">Register here</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
