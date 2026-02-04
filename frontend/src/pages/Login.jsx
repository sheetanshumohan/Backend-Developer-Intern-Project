import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  

  const [alert, setAlert] = useState({ message: '', type: '' });
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
  e.preventDefault();
  setLoading(true);
  setAlert({ message: '', type: '' });

  try {
    const { data } = await API.post('/auth/login', formData);
    localStorage.setItem('token', data.token);
    localStorage.setItem('role', data.role);
    setAlert({ message: 'Login successful! Entering dashboard...', type: 'success' });
    setTimeout(() => {
      navigate('/dashboard');
    }, 1500);

  } catch (err) {
    setLoading(false); 
    const errorMsg = err.response?.data?.message || 'Invalid email or password';
    setAlert({ message: errorMsg, type: 'error' });
  }
};

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Welcome Back</h2>
          <p>Please enter your details to continue</p>
        </div>

        
        {alert.message && (
          <div className={`alert-box ${alert.type}`}>
            {alert.type === 'success' ? '✅ ' : '❌ '}
            {alert.message}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              placeholder="email@example.com" 
              required
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              required
              onChange={(e) => setFormData({...formData, password: e.target.value})} 
            />
          </div>

         
          <button 
            type="submit" 
            className="auth-btn" 
            disabled={loading}
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        <div className="auth-footer">
          Don't have an account? <Link to="/register">Register now</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;