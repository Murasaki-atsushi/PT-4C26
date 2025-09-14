import React from 'react';
import { Bell, Menu, User } from 'lucide-react';

interface HeaderProps {
  onNotificationClick: () => void;
  showNotifications: boolean;
}

const Header: React.FC<HeaderProps> = ({ onNotificationClick, showNotifications }) => {
  return (
    <header className="bg-gray-900 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-bold">
              IM<span className="text-red-500">T</span>IRED<span className="text-red-500">.POS</span>
            </h1>
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <button
              onClick={onNotificationClick}
              className={`relative p-2 rounded-lg transition-colors ${
                showNotifications ? 'bg-red-600' : 'hover:bg-gray-700'
              }`}
            >
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                2
              </span>
            </button>

            {/* Menu */}
            <button className="p-2 hover:bg-gray-700 rounded-lg">
              <Menu className="w-5 h-5" />
            </button>

            {/* Admin Profile */}
            <div className="flex items-center space-x-2 bg-gray-800 px-3 py-2 rounded-lg">
              <User className="w-4 h-4" />
              <span className="text-sm">Admin</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;