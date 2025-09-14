import React from 'react';
import { Package, TrendingUp, AlertTriangle, RotateCcw, Eye, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const stats = [
    {
      title: "Pending Orders",
      value: "10",
      icon: Package,
      color: "bg-orange-100 text-orange-600",
      action: "View reports"
    },
    {
      title: "Sale's report",
      value: "",
      icon: TrendingUp,
      color: "bg-green-100 text-green-600",
      action: "View reports"
    },
    {
      title: "Inventory Alert",
      value: "0",
      subtitle: "Items",
      icon: AlertTriangle,
      color: "bg-red-100 text-red-600",
      action: "View requests"
    },
    {
      title: "Return Requests",
      value: "1",
      icon: RotateCcw,
      color: "bg-red-100 text-red-600",
      action: "View requests"
    }
  ];

  const sections = [
    {
      title: "Manage Orders",
      subtitle: "Manage latest customer orders",
      value: "10 Items",
      action: "View all orders",
      link: "/orders"
    },
    {
      title: "Inventory Management",
      subtitle: "Manage your product inventory",
      icon: Settings,
      action: "Manage Inventory",
      link: "/inventory"
    },
    {
      title: "Order History",
      subtitle: "View past order history",
      icon: Eye,
      action: "View History",
      link: "/orders"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">DASHBOARD</h1>
        <p className="text-gray-600">Welcome back to your POS System</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              {stat.title === "Inventory Alert" && (
                <AlertTriangle className="w-6 h-6 text-red-500" />
              )}
              {stat.title === "Return Requests" && (
                <AlertTriangle className="w-6 h-6 text-red-500" />
              )}
            </div>
            
            <h3 className="font-semibold text-gray-900 mb-1">{stat.title}</h3>
            
            <div className="flex items-baseline space-x-2 mb-3">
              <span className="text-3xl font-bold text-gray-900">{stat.value}</span>
              {stat.subtitle && (
                <span className="text-gray-600">{stat.subtitle}</span>
              )}
            </div>
            
            <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
              {stat.action}
            </button>
          </div>
        ))}
      </div>

      {/* Main Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {sections.map((section, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">{section.title}</h3>
            <p className="text-gray-600 mb-4">{section.subtitle}</p>
            
            {section.value && (
              <div className="mb-4">
                <span className="text-3xl font-bold text-gray-900">{section.value}</span>
              </div>
            )}
            
            {section.icon && (
              <div className="mb-4">
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                  <section.icon className="w-8 h-8 text-gray-400" />
                </div>
              </div>
            )}
            
            <Link
              to={section.link}
              className="inline-block bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              {section.action}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;