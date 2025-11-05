import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();

  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-700 text-white shadow-xl">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-bold text-lg">🛡️</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold">Fake Product Detector</h1>
              <p className="text-blue-200 text-sm">Scan & Verify Authenticity</p>
            </div>
          </Link>
          
          <nav className="flex space-x-1 bg-white/10 rounded-lg p-1">
            <Link 
              to="/" 
              className={`px-4 py-2 rounded-md transition-all duration-200 ${
                location.pathname === '/' 
                  ? 'bg-white text-blue-600 shadow-lg' 
                  : 'hover:bg-white/20 text-white'
              }`}
            >
              🏠 Home
            </Link>
            <Link 
              to="/admin" 
              className={`px-4 py-2 rounded-md transition-all duration-200 ${
                location.pathname === '/admin' 
                  ? 'bg-white text-blue-600 shadow-lg' 
                  : 'hover:bg-white/20 text-white'
              }`}
            >
              ⚙️ Admin
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;