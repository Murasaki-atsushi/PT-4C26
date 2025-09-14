import React from 'react';
import { X, Eye } from 'lucide-react';

interface NotificationPanelProps {
  onClose: () => void;
}

const NotificationPanel: React.FC<NotificationPanelProps> = ({ onClose }) => {
  const notifications = [
    {
      id: 1,
      message: "Customer #1 Has requested order cancellation",
      action: "view"
    },
    {
      id: 2,
      message: "Customer #1 Has left a review on product #001",
      action: "view"
    }
  ];

  return (
    <div className="absolute top-16 right-4 w-80 bg-white rounded-lg shadow-xl border z-50">
      <div className="p-4 border-b">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">Notifications</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
      
      <div className="max-h-96 overflow-y-auto">
        {notifications.map((notification) => (
          <div key={notification.id} className="p-4 border-b hover:bg-gray-50">
            <p className="text-sm text-gray-700 mb-2">{notification.message}</p>
            <button className="text-blue-600 hover:text-blue-800 text-sm flex items-center space-x-1">
              <Eye className="w-4 h-4" />
              <span>{notification.action}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationPanel;