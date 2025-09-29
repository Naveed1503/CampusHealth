import React from 'react';
import { NavLink } from 'react-router-dom';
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
  X
} from 'lucide-react';

function MobileMenu({ isOpen, onClose }) {
  const { user } = useAuth();
  const { t } = useLanguage();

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
    if (user?.role === 'admin') return adminNavItems;
    if (user?.role === 'counselor') return counselorNavItems;
    return studentNavItems;
  };

  const navItems = getNavItems();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose} />
      
      <div className="fixed top-0 left-0 right-0 bg-white shadow-lg">
        <div className="flex items-center justify-between h-16 px-4 border-b border-neutral-200">
          <h2 className="text-xl font-semibold text-neutral-900">
            {user?.role === 'admin' ? 'Admin Panel' : 'Campus Mental Health'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-md text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="px-4 py-4">
          <div className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              
              return (
                <NavLink
                  key={item.name}
                  to={item.href}
                  onClick={onClose}
                  className="group flex items-center px-3 py-2 text-sm font-medium rounded-lg text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900"
                >
                  <Icon className="mr-3 h-5 w-5 text-neutral-400 group-hover:text-neutral-600" />
                  {item.name}
                </NavLink>
              );
            })}
          </div>
        </nav>

        {/* User info */}
        <div className="px-4 py-4 border-t border-neutral-200">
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
    </div>
  );
}

export default MobileMenu;
