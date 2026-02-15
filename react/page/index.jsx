import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import '../../resources/css/app.css'

export default function Landing() {
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 font-sans flex flex-col">
      {/* Header */}
      <header className={`flex justify-between items-center px-12 py-8 transition-all duration-1000 ${
        isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
      }`}>
        <div className="w-20 h-20 flex items-center justify-center">
          <img
            src="/logo.png"
            alt="Logo"
            className="w-15 h-15 object-contain"
          />
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => navigate("/auth?mode=signup")}
            className="text-gray-900 font-semibold text-sm hover:text-black transition-colors">
            Signup
          </button>
          <button 
            onClick={() => navigate("/auth?mode=login")}
            className="bg-black text-white px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-gray-900 transition-colors shadow-lg hover:shadow-xl">
            Login
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-between px-20 gap-12">
        <div className={`flex-1 transition-all duration-1000 delay-200 ${
          isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
        }`}>
          <h1 className="text-7xl font-black text-gray-900 leading-tight tracking-tight">
            Track Smarter.
            <br />
            Manage Faster.
            <br />
            Scale Better.
          </h1>
        </div>
        <div className={`flex-1 flex justify-center transition-all duration-1000 delay-300 ${
          isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
        }`}>
          <img
            src="/canvas.png"
            alt="analytics"
            className="w-200 h-auto object-contain image-rendering-crisp"
            style={{ imageRendering: 'crisp-edges' }}
          />
        </div>
      </main>
    </div>
  );
}