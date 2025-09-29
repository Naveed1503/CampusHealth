import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  Home, 
  MessageCircle, 
  Heart, 
  Calendar, 
  BookOpen, 
  Users, 
  User, 
  Settings,
  BarChart3,
  Shield,
  X
} from 'lucide-react';

function Sidebar({ isOpen, onClose, isAdminRoute }) {
  const { user } = useAuth();
  const { t } = useLanguage();
  const location = useLocation();

  const studentNavItems = [
    { name: 'Dashboard', href: '/app/dashboard', icon: Home },
    { name: 'AI Chatbot', href: '/app/chatbot', icon: MessageCircle },
    { name: 'Screening', href: '/app/screening', icon: Heart },
    { name: 'Appointments', href: '/app/appointments', icon: Calendar },
    { name: 'Resources', href: '/app/resources', icon: BookOpen },
    { name: 'Forum', href: '/app/forum', icon: Users },
    { name: 'Profile', href: '/app/profile', icon: User },
  ];

  const adminNavItems = [
    { name: 'Dashboard', href: '/app/admin/dashboard', icon: BarChart3 },
    { name: 'Users', href: '/app/admin/users', icon: Users },
    { name: 'Analytics', href: '/app/admin/analytics', icon: BarChart3 },
    { name: 'Resources', href: '/app/admin/resources', icon: BookOpen },
    { name: 'Forum', href: '/app/admin/forum', icon: Users },
    { name: 'Settings', href: '/app/admin/settings', icon: Settings },
  ];

  const counselorNavItems = [
    { name: 'Dashboard', href: '/app/dashboard', icon: Home },
    { name: 'Appointments', href: '/app/appointments', icon: Calendar },
    { name: 'Resources', href: '/app/resources', icon: BookOpen },
    { name: 'Forum', href: '/app/forum', icon: Users },
    { name: 'Profile', href: '/app/profile', icon: User },
  ];

  const getNavItems = () => {
    if (isAdminRoute) return adminNavItems;
    if (user?.role === 'counselor') return counselorNavItems;
    return studentNavItems;
  };

  const navItems = getNavItems();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:fixed lg:inset-y-0 lg:left-0
      `}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-neutral-200">
          <h2 className="text-xl font-semibold text-neutral-900">
            {isAdminRoute ? 'Admin Panel' : 'Campus Mental Health'}
          </h2>
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-md text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-6 px-3">
          <div className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              
              return (
                <NavLink
                  key={item.name}
                  to={item.href}
                  onClick={onClose}
                  className={`
                    group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200
                    ${isActive 
                      ? 'bg-primary-100 text-primary-700 border-r-2 border-primary-600' 
                      : 'text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900'
                    }
                  `}
                >
                  <Icon className={`
                    mr-3 h-5 w-5 flex-shrink-0
                    ${isActive ? 'text-primary-600' : 'text-neutral-400 group-hover:text-neutral-600'}
                  `} />
                  {item.name}
                </NavLink>
              );
            })}
          </div>
        </nav>

        {/* User info */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-neutral-200">
          <div className="flex items-center">
            <div className="h-8 w-8 bg-primary-600 rounded-full flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-neutral-900">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-xs text-neutral-500 capitalize">
                {user?.role?.replace('_', ' ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Sidebar;
