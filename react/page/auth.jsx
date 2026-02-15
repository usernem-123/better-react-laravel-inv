import React, { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

export default function Auth() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const mode = searchParams.get('mode') || 'login';
  const [formData, setFormData] = useState({ 
    username: '',
    email: '', 
    password: '', 
    password_confirmation: '' 
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setErrors({});

  try {
    const endpoint = mode === 'signup' ? '/api/auth/register' : '/api/auth/login';
    const payload = mode === 'signup' 
      ? { 
          username: formData.username,
          email: formData.email, 
          password: formData.password,
          password_confirmation: formData.password_confirmation 
        }
      : { 
          email: formData.email, 
          password: formData.password 
        };

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(payload),
    });

    const text = await response.text();
    console.log('Raw response:', text);
    
    try {
      const data = JSON.parse(text);
      console.log('Parsed data:', data);
      
      if (!data.success) {
        // Handle field-specific errors
        if (data.errors && typeof data.errors === "object") {
          const formattedErrors = {};
          for (const [key, value] of Object.entries(data.errors)) {
            formattedErrors[key] = Array.isArray(value) ? value[0] : value;
          }
          setErrors(formattedErrors);
        } else {
          setErrors({ general: data.message || 'An error occurred' });
        }
        return;
      }

      localStorage.setItem('user', JSON.stringify(data.data));
      navigate('/dashboard');
    } catch (parseErr) {
      console.error('JSON parse error. Response was:', text);
      setErrors({ general: 'Server error: ' + text.substring(0, 100) });
    }

  } catch (err) {
    setErrors({ general: 'Network error. Please try again.' });
    console.error('Auth error:', err);
  } finally {
    setLoading(false);
  }
};

  const handleRegister = () => {
    navigate('?mode=signup');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {/* Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 max-w-4xl w-full bg-white rounded-lg shadow-lg overflow-hidden">
        
        {/* Left Side - Image */}
        <div className="hidden md:flex items-center justify-center bg-gray-100">
          <img
            src="/3.jpg"
            alt="Auth illustration"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Side - Form */}
        <div className="p-6 flex flex-col justify-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 flex items-center justify-center cursor-pointer" onClick={() => navigate('/')}>
              <img
                src="/logo.png"
                alt="Logo"
                className="w-16 h-16 object-contain"
              />
            </div>
          </div>

          <h1 className="text-xl font-bold text-black mb-4 text-center">
            {mode === 'signup' ? 'Sign Up' : 'Login'}
          </h1>

          {errors.general && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 text-xs rounded">
              {errors.general}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === 'signup' && (
              <div>
                <label className="block text-black font-bold mb-1 text-xs">Username</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full px-2 py-1 border-2 border-black bg-white focus:outline-none text-sm"
                  placeholder=""
                  required
                />
                {errors.username && (
                  <p className="text-red-500 text-xs mt-1">{errors.username}</p>
                )}
              </div>
            )}

            <div>
              <label className="block text-black font-bold mb-1 text-xs">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-2 py-1 border-2 border-black bg-white focus:outline-none text-sm"
                placeholder=""
                required
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-black font-bold mb-1 text-xs">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-2 py-1 border-2 border-black bg-white focus:outline-none text-sm"
                placeholder=""
                required
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            {mode === 'signup' && (
              <div>
                <label className="block text-black font-bold mb-1 text-xs">Confirm Password</label>
                <input
                  type="password"
                  name="password_confirmation"
                  value={formData.password_confirmation}
                  onChange={handleChange}
                  className="w-full px-2 py-1 border-2 border-black bg-white focus:outline-none text-sm"
                  placeholder=""
                  required
                />
                {errors.password_confirmation && (
                  <p className="text-red-500 text-xs mt-1">{errors.password_confirmation}</p>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-1 font-bold hover:bg-gray-900 disabled:bg-gray-400 transition-colors text-sm"
            >
              {loading ? 'Loading...' : (mode === 'signup' ? 'Sign Up' : 'Login')}
            </button>
          </form>

          <div className="mt-4 space-y-2">
            <button className="w-full flex items-center justify-center gap-2 py-1 border-2 border-black bg-white hover:bg-gray-50 text-sm">
              <i className="fab fa-github"></i>
              <span className="font-semibold">Sign in with Github</span>
            </button>
            <button className="w-full flex items-center justify-center gap-2 py-1 border-2 border-black bg-white hover:bg-gray-50 text-sm">
              <i className="fab fa-facebook"></i>
              <span className="font-semibold">Sign in with facebook</span>
            </button>
          </div>

          <p className="text-center text-xs mt-3">
            {mode === 'login' ? (
              <>
                Don't have an account? <button onClick={handleRegister} className="text-blue-600 hover:underline font-semibold bg-none border-none cursor-pointer">Register</button>
              </>
            ) : (
              <>
                Already have an account? <button onClick={() => navigate('?mode=login')} className="text-blue-600 hover:underline font-semibold bg-none border-none cursor-pointer">Login</button>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}