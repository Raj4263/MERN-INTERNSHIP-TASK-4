import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaFacebookF, FaGooglePlusG, FaLinkedinIn } from 'react-icons/fa';
import './Auth.css';

const AuthPage = () => {
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAuth = async (e, type) => {
    e.preventDefault();
    
    // API endpoint based on form type
    const endpoint = type === 'signup' ? '/api/auth/register' : '/api/auth/login';

    try {
      const response = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        // 1. Store the JWT token
        localStorage.setItem('token', data.token); 

        // 2. Store the user's name
        localStorage.setItem('userName', data.name || "User");

        // 3. FIXED: Redirect to '/inbox'
        navigate('/inbox'); 
      } else {
        // Handle backend errors
        alert(data.msg || "Authentication failed. Please check your credentials.");
      }
      
    } catch (err) {
      console.error("Connection error:", err);
      alert("Could not connect to the server. Please ensure your backend is running.");
    }
  };

  return (
     
  
  <div className="auth-screen">
     <div className={`container ${isSignUp ? "right-panel-active" : ""}`}>
      
      {/* Sign Up Form */}
      <div className="form-container sign-up-container">
        <form onSubmit={(e) => handleAuth(e, 'signup')}>
          <h1>Create Account</h1>
          <span>Use your email for registration</span>
          <input 
            type="text" 
            name="name" 
            placeholder="Name" 
            required={isSignUp} 
            value={formData.name}
            onChange={handleChange} 
          />
          <input 
            type="email" 
            name="email" 
            placeholder="Email" 
            required 
            value={formData.email}
            onChange={handleChange} 
          />
          <input 
            type="password" 
            name="password" 
            placeholder="Password" 
            required 
            value={formData.password}
            onChange={handleChange} 
          />
          <button type="submit" className="main-btn">Sign Up</button>
        </form>
      </div>

      {/* Sign In Form */}
      <div className="form-container sign-in-container">
        <form onSubmit={(e) => handleAuth(e, 'signin')}>
          <h1>Sign in to To-Do</h1>
          
          <input 
            type="email" 
            name="email" 
            placeholder="Email" 
            required 
            value={formData.email}
            onChange={handleChange} 
          />
          <input 
            type="password" 
            name="password" 
            placeholder="Password" 
            required 
            value={formData.password}
            onChange={handleChange} 
          />
          <a href="#">Forgot your password?</a>
          <button type="submit" className="main-btn">Sign In</button>
        </form>
      </div>

      {/* Overlay Container */}
      <div className="overlay-container">
        <div className="overlay">
          <div className="overlay-panel overlay-left">
            <h1>Welcome!</h1>
            <p>To keep connected with us please login</p>
            <button className="ghost" type="button" onClick={() => setIsSignUp(false)}>SIGN IN</button>
          </div>
          <div className="overlay-panel overlay-right">
            <h1>New Here?</h1>
            <p>Stop procrastinating and start organizing your life today!</p>
            <button className="ghost" type="button" onClick={() => setIsSignUp(true)}>SIGN UP</button>
          </div>
        </div>
      </div>
    </div>
  </div>





   
  );
};

export default AuthPage;