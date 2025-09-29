import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { Menu, X, Bell, Settings, LogOut, User, Moon, Sun, Globe } from 'lucide-react';

function Header({ onMenuClick, onSidebarToggle, isAdminRoute }) {
  const { user, logout } = useAuth();
  const { t, currentLanguage, changeLanguage, languages } = useLanguage();
  const { currentTheme, changeTheme, fontSize, changeFontSize } = useTheme();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  const handleLanguageChange = (langCode) => {
    changeLanguage(langCode);
    setShowLanguageMenu(false);
  };

  const handleThemeChange = (theme) => {
    changeTheme(theme);
    setShowSettingsMenu(false);
  };

  const handleFontSizeChange = (size) => {
    changeFontSize(size);
    setShowSettingsMenu(false);
  };

  return (
    <header className="bg-white shadow-sm border-b border-neutral-200 sticky top-0 z-40">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between h-16">
          {/* Left side */}
          <div className="flex items-center space-x-2">
            <button
              onClick={onMenuClick}
              className="lg:hidden p-2 rounded-md text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
            >
              <Menu className="h-6 w-6" />
            </button>
            
            <button
              onClick={onSidebarToggle}
              className="hidden lg:block p-2 rounded-md text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
            >
              <Menu className="h-6 w-6" />
            </button>
            
            <div className="ml-2">
              <h1 className="text-xl font-semibold text-neutral-900">
                {isAdminRoute ? 'Admin Dashboard' : 'Campus Mental Health'}
              </h1>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-2">
            {/* Language selector */}
            <div className="relative">
              <button
                onClick={() => setShowLanguageMenu(!showLanguageMenu)}
                className="flex items-center space-x-2 p-2 rounded-md text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100"
              >
                <Globe className="h-5 w-5" />
                <span className="text-sm font-medium">
                  {languages[currentLanguage]?.name || 'English'}
                </span>
              </button>
              
              {showLanguageMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-neutral-200 z-100">
                  <div className="py-1">
                    {Object.values(languages).map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => handleLanguageChange(lang.code)}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-neutral-100 transition-colors ${
                          currentLanguage === lang.code ? 'bg-primary-50 text-primary-700' : 'text-neutral-700'
                        }`}
                      >
                        {lang.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Settings */}
            <div className="relative">
              <button
                onClick={() => setShowSettingsMenu(!showSettingsMenu)}
                className="p-2 rounded-md text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100"
              >
                <Settings className="h-5 w-5" />
              </button>
              
              {showSettingsMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-md shadow-lg border border-neutral-200 z-100">
                  <div className="p-4">
                    <h3 className="text-sm font-medium text-neutral-900 mb-3">Settings</h3>
                    
                    {/* Theme */}
                    <div className="mb-4">
                      <label className="block text-xs font-medium text-neutral-700 mb-2">Theme</label>
                      <div className="flex space-x-2">
                        {Object.keys({ light: 'Light', dark: 'Dark', highContrast: 'High Contrast' }).map((theme) => (
                          <button
                            key={theme}
                            onClick={() => handleThemeChange(theme)}
                            className={`px-3 py-1 text-xs rounded ${
                              currentTheme === theme 
                                ? 'bg-primary-600 text-white' 
                                : 'bg-neutral-200 text-neutral-700 hover:bg-neutral-300'
                            }`}
                          >
                            {theme === 'light' ? 'Light' : theme === 'dark' ? 'Dark' : 'High Contrast'}
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    {/* Font Size */}
                    <div>
                      <label className="block text-xs font-medium text-neutral-700 mb-2">Font Size</label>
                      <div className="flex space-x-2">
                        {['small', 'medium', 'large'].map((size) => (
                          <button
                            key={size}
                            onClick={() => handleFontSizeChange(size)}
                            className={`px-3 py-1 text-xs rounded ${
                              fontSize === size 
                                ? 'bg-primary-600 text-white' 
                                : 'bg-neutral-200 text-neutral-700 hover:bg-neutral-300'
                            }`}
                          >
                            {size.charAt(0).toUpperCase() + size.slice(1)}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Notifications */}
            <button className="p-2 rounded-md text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-2 w-2 bg-danger-500 rounded-full"></span>
            </button>

            {/* User menu */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center space-x-2 p-2 rounded-md text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100"
              >
                <div className="h-8 w-8 bg-primary-600 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-white" />
                </div>
                <span className="text-sm font-medium">{user?.firstName}</span>
              </button>
              
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-neutral-200 z-100">
                  <div className="py-1">
                    <div className="px-4 py-2 text-sm text-neutral-500 border-b border-neutral-200">
                      {user?.firstName} {user?.lastName}
                    </div>
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        // Navigate to profile
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100 transition-colors"
                    >
                      Profile
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100 flex items-center transition-colors"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
