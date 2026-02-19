import React, { useEffect , useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from './Themecontext';

export default function Layout({ children }) {
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();

  const menuItems = [
    { icon: 'fas fa-home', label: 'Home', id: 'home', href: '/dashboard' },
    { icon: 'fas fa-cube', label: 'Stocks', id: 'stocks', href: '/stocks' },
    { icon: 'fas fa-users', label: 'Users', id: 'users', href: '/users', role: 'admin' },
    { icon: 'fas fa-cog', label: 'Settings', id: 'settings', href: '/settings' },
    { icon: 'fas fa-sign-out-alt', label: 'Logout', id: 'logout', href: null },
  ];

  const [name , setName] = useState('User');
  const [role, setRole] = useState(null);

  useEffect(() => {
    fetch('/api/auth/user', {
      credentials: 'include',
    })
      .then(res => res.json())
      .then(data => {
        if (!data.success) {
          navigate('/auth');
          return;
        }
        setName(data.data.name);
        setRole(data.data.role);
      })
      .catch(() => navigate('/auth'));
  }, []);

  const handleLogout = async () => {
    try {
      // Get CSRF token from meta tag
      const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');

      const response = await fetch('/api/auth/logout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-TOKEN': csrfToken,
        },
        credentials: 'include',
      });

      const text = await response.text();

      try {
        const data = JSON.parse(text);

        if (data.success) {
          navigate('/auth');
        } else {
          console.error('Logout failed:', data.message);
        }
      } catch (parseErr) {
      console.error('Logout parse error. Response was:', text.substring(0, 200));
      }
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const handleMenuClick = (item) => {
    if (item.id === 'logout') {
      handleLogout();
    } else {
      navigate(item.href);
    }
  };

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-8 py-2 flex justify-between items-center sticky top-0 z-50">
          <img
            src="/logo.png"
            alt="Logo"
            className="w-15 h-15 object-contain"
          />
          <div className="flex items-center gap-4">
            <span className="text-gray-700 dark:text-gray-300 font-semibold">Welcome, {name}</span>
            <i className="fas fa-user-circle text-gray-700 dark:text-gray-300 text-2xl cursor-pointer"></i>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-8 ml-32">
          {children}
        </div>

        {/* Floating Menu - Left side */}
        <div className="fixed left-6 top-1/2 transform -translate-y-1/2 flex flex-col gap-6">
          {menuItems
            .filter(item => !item.role || item.role === role)
            .map((item) => (
            <div
              key={item.id}
              className="group relative flex items-center gap-3 cursor-pointer"
              onClick={() => handleMenuClick(item)}
            >
              <button className="text-gray-700 dark:text-gray-300 text-3xl hover:text-gray-900 dark:hover:text-white transition-colors">
                <i className={item.icon}></i>
              </button>
              <div className="absolute left-0 hidden group-hover:flex items-center gap-2 bg-white dark:bg-gray-800 px-4 py-2 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 transition-all duration-1000 ease-out opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0">
                <i className={`${item.icon} text-gray-700 dark:text-gray-300 text-3xl`}></i>
                <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Custom scrollbar styles */}
        <style>{`
          .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: rgba(243, 244, 246, 0.5);
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: rgba(209, 213, 219, 0.7);
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: rgba(156, 163, 175, 0.9);
          }
          .dark .custom-scrollbar::-webkit-scrollbar-track {
            background: rgba(55, 65, 81, 0.5);
          }
          .dark .custom-scrollbar::-webkit-scrollbar-thumb {
            background: rgba(107, 114, 128, 0.7);
          }
          .dark .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: rgba(107, 114, 128, 0.9);
          }
        `}</style>
      </div>
    </div>
  );
}
