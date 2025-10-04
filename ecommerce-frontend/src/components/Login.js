import React, { useState } from 'react';
import { authAPI } from '../services/api';

const Login = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({
    username: '',
    password: '',
    email: ''
  });
  const [isRegister, setIsRegister] = useState(false);
  const [isAdminRegister, setIsAdminRegister] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      let response;
      
      if (isAdminRegister) {
        response = await authAPI.registerAdmin(credentials);
      } else if (isRegister) {
        response = await authAPI.register(credentials);
      } else {
        response = await authAPI.login(credentials);
      }
      
      if (response.data) {
        onLogin(response.data);
      }
    } catch (error) {
      setError(error.response?.data || error.message);
    }
  };

  return (
    <div className="login-container">
      <h2>{isAdminRegister ? 'Admin Register' : isRegister ? 'Register' : 'Login'}</h2>
      
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={credentials.username}
          onChange={(e) => setCredentials({...credentials, username: e.target.value})}
          required
        />
        
        <input
          type="password"
          placeholder="Password"
          value={credentials.password}
          onChange={(e) => setCredentials({...credentials, password: e.target.value})}
          required
        />
        
        {(isRegister || isAdminRegister) && (
          <input
            type="email"
            placeholder="Email"
            value={credentials.email}
            onChange={(e) => setCredentials({...credentials, email: e.target.value})}
          />
        )}
        
        <button type="submit">
          {isAdminRegister ? 'Register Admin' : isRegister ? 'Register' : 'Login'}
        </button>
      </form>
      
      <div className="auth-options">
        <button onClick={() => { setIsRegister(!isRegister); setIsAdminRegister(false); }}>
          {isRegister ? 'Already have account? Login' : 'Need an account? Register'}
        </button>
        
        {!isRegister && (
          <button onClick={() => setIsAdminRegister(!isAdminRegister)}>
            {isAdminRegister ? 'Back to Login' : 'Register as Admin'}
          </button>
        )}
      </div>
    </div>
  );
};

export default Login;