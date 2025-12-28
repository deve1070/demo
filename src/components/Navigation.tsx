import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, Calendar, User, LogOut } from 'lucide-react';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';

export default function Navigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentProfile, setCurrentProfile } = useStore();
  
  if (!currentProfile) return null;
  
  const handleLogout = () => {
    setCurrentProfile(null);
    navigate('/');
  };
  
  const navItems = [
    { path: '/dashboard', icon: Home, label: 'Home' },
    { path: '/phonics', icon: BookOpen, label: 'Phonics' },
    { path: '/schedule', icon: Calendar, label: 'Schedule' },
    { path: '/profile', icon: User, label: 'Profile' },
  ];
  
  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-semibold transition-colors ${
                    isActive
                      ? 'bg-blue-500 text-white'
                      : 'text-gray-700 hover:bg-blue-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              );
            })}
          </div>
          
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:bg-red-100 rounded-lg font-semibold transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
}



