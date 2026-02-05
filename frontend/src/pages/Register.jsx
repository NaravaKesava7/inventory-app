import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    // 1. STOP THE PAGE REFRESH (Crucial to prevent "Cannot GET" error)
    e.preventDefault();

    try {
      // 2. Ensure this is axios.post and the URL is correct
      const response = await axios.post('http://localhost:5000/api/users/register', {
        name,
        email,
        password,
        role: 'employee' // Force default role for security
      });

      alert("User registered successfully! Please login.");
      navigate('/'); // Redirect to login page
    } catch (error) {
      console.error("Registration Error:", error.response);
      alert("Registration failed: " + (error.response?.data?.message || "Server Error"));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-6">Create Account</h2>
        
        {/* The onSubmit here handles the button click */}
        <form onSubmit={handleRegister} className="space-y-6">
          <input 
            type="text" 
            placeholder="Full Name"
            className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-green-500"
            onChange={(e) => setName(e.target.value)}
            required 
          />
          <input 
            type="email" 
            placeholder="Email Address"
            className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-green-500"
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
          <input 
            type="password" 
            placeholder="Password"
            className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-green-500"
            onChange={(e) => setPassword(e.target.value)}
            required 
          />
          <button 
            type="submit" 
            className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-3 rounded-lg shadow-lg transition"
          >
            Register User
          </button>
        </form>
        
        <p className="mt-4 text-center">
          <Link to="/" className="text-blue-600 hover:underline">Back to Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;