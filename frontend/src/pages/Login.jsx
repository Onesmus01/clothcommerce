import React, { useState, useContext, useEffect } from 'react';
import { ShopContext } from '../context/ShopContext';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [currentState, setCurrentState] = useState('login');
  const { setToken, token } = useContext(ShopContext);
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const validateInputs = () => {
    if (!email || !password) {
      toast.error('Email and password are required');
      return false;
    }
    if (currentState === 'signup' && name.trim().length < 3) {
      toast.error('Name must be at least 3 characters');
      return false;
    }
    if (password.length < 8) {
      toast.error('Password must be at least 8 characters long');
      return false;
    }
    return true;
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (!validateInputs()) return;
    
    setLoading(true);
    try {
      const url = `http://localhost:7000/api/user/${currentState === 'signup' ? 'register' : 'login'}`;
      const payload = currentState === 'signup' ? { name, email, password } : { email, password };
      
      const response = await axios.post(url, payload);

      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem('token', response.data.token);
        toast.success(currentState === 'signup' ? 'Signup successful' : 'Login successful');
        navigate('/');
      } else {
        toast.error(response.data.msg);
      }
    } catch (error) {
      toast.error(error.response?.data?.msg || error.message || 'An error occurred');
    }
    setLoading(false);
  };

  useEffect(() => {
    if (token) {
      navigate('/');
    }
  }, [token, navigate]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-400 to-blue-500 p-4">
      <form
        onSubmit={onSubmitHandler}
        className="w-[90%] sm:max-w-md bg-white shadow-2xl rounded-lg p-8 flex flex-col gap-4 text-gray-800"
      >
        <div className="text-center mb-4">
          <h2 className="text-3xl font-bold text-blue-700">
            {currentState === 'login' ? 'Welcome Back' : 'Join Us'}
          </h2>
          <hr className="mt-2 w-16 mx-auto border-blue-600" />
        </div>

        {currentState === 'signup' && (
          <input
            onChange={(e) => setName(e.target.value)}
            value={name}
            type="text"
            className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
            placeholder="Full Name"
            required
          />
        )}

        <input
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          type="email"
          className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
          placeholder="Email Address"
          required
        />

        <input
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          type="password"
          className="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
          placeholder="Password"
          required
        />

        <div className="w-full flex justify-between text-sm mt-1">
          <p className="cursor-pointer text-gray-600 hover:text-blue-600">Forgot password?</p>
          <p
            onClick={() => setCurrentState(currentState === 'login' ? 'signup' : 'login')}
            className="cursor-pointer text-gray-600 hover:text-blue-600"
          >
            {currentState === 'login' ? 'Create Account' : 'Login Here'}
          </p>
        </div>

        <button
          type="submit"
          className={`w-full py-2 mt-4 rounded text-white font-medium transition ${
            loading ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'
          }`}
          disabled={loading}
        >
          {loading ? 'Processing...' : currentState === 'login' ? 'Sign In' : 'Sign Up'}
        </button>
      </form>
    </div>
  );
};

export default Login;
