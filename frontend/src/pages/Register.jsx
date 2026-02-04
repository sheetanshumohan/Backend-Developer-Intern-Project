import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [alert, setAlert] = useState({ message: '', type: '' }); 
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true); 
    setAlert({ message: '', type: '' });

    try {
      const response = await API.post('/auth/register', formData);
      
      setAlert({ 
        message: response.data?.message || 'Registration successful! Redirecting...', 
        type: 'success' 
      });


      setTimeout(() => {
        navigate('/login');
      }, 2000);

    } catch (err) {
     
      setLoading(false); 
      const errorMsg = err.response?.data?.message || 'Something went wrong. Please try again.';
      setAlert({ message: errorMsg, type: 'error' });
    }
    
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Create Account</h2>
          <p>Join our platform today</p>
        </div>

        {alert.message && (
          <div className={`alert-box ${alert.type}`}>
            {alert.type === 'success' ? '✅ ' : '❌ '}
            {alert.message}
          </div>
        )}

        <form onSubmit={handleRegister}>
          <div className="form-group">
            <label>Full Name</label>
            <input 
              type="text" 
              placeholder="John Doe" 
              required
              onChange={(e) => setFormData({...formData, name: e.target.value})} 
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              placeholder="name@company.com" 
              required
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              placeholder="Min. 6 characters" 
              minLength="6" 
              required
              onChange={(e) => setFormData({...formData, password: e.target.value})} 
            />
          </div>

          <button 
            type="submit" 
            className="auth-btn" 
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Register'}
          </button>
        </form>

        <div className="auth-footer">
          Already a member? <Link to="/login">Login here</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;