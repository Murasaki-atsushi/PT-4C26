import React, { useState } from 'react';
import { ArrowLeft, Download, TrendingUp, Filter, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const Reports: React.FC = () => {
  const [dateRange, setDateRange] = useState('Last 30 days');
  const [paymentMethod, setPaymentMethod] = useState('All methods');

  const metrics = [
    {
      title: 'Total Sales',
      value: '₱8,990',
      change: '+12%',
      icon: TrendingUp,
      color: 'text-green-600'
    },
    {
      title: 'Transactions',
      value: '10',
      subtitle: 'Total from purchases',
      icon: Filter,
      color: 'text-blue-600'
    },
    {
      title: 'Average Order',
      value: '₱899.00',
      subtitle: 'Average value per transaction',
      icon: TrendingUp,
      color: 'text-red-600'
    }
  ];

  const topProducts = [
    { name: 'Premium All-Season Radial', sales: '₱2,697.00', rank: 1 },
    { name: 'Winter Performance Sport', sales: '₱1,798.00', rank: 2 },
    { name: 'Heavy-duty Truck Tyre', sales: '₱1,798.00', rank: 3 },
    { name: 'Eco-friendly All-Season Tyre', sales: '₱899.00', rank: 4 },
    { name: 'Rugged All-Terrain Tyre', sales: '₱899.00', rank: 5 },
    { name: 'Eco-friendly Low Rolling', sales: '₱899.00', rank: 6 }
  ];

  const paymentMethods = [
    { method: 'Cash', percentage: 33.3, amount: '₱1,033.33' },
    { method: 'Card', percentage: 33.3, amount: '₱1,033.33' },
    { method: 'E-wallet', percentage: 33.3, amount: '₱1,033.33' }
  ];

  const productCatalogue = [
    {
      id: '#001',
      name: 'Premium All-season Radial',
      brand: 'Michelin',
      category: 'All Season',
      acquisitionCost: '₱750.00',
      markupPrice: '₱149.00',
      retailPrice: '₱899.00'
    },
    {
      id: '#002',
      name: 'Ultra Performance Sport',
      brand: 'Toyo Tires',
      category: 'Performance',
      acquisitionCost: '₱750.00',
      markupPrice: '₱149.00',
      retailPrice: '₱899.00'
    },
    {
      id: '#003',
      name: 'Sport Utility Performance',
      brand: 'Pirelli',
      category: 'Performance',
      acquisitionCost: '₱750.00',
      markupPrice: '₱149.00',
      retailPrice: '₱899.00'
    },
    {
      id: '#004',
      name: 'Rugged All-Terrain Tyre',
      brand: 'Maxxis',
      category: 'All-Terrain',
      acquisitionCost: '₱750.00',
      markupPrice: '₱149.00',
      retailPrice: '₱899.00'
    },
    {
      id: '#005',
      name: 'Heavy Duty Truck Tyre',
      brand: 'Continental',
      category: 'Truck',
      acquisitionCost: '₱750.00',
      markupPrice: '₱149.00',
      retailPrice: '₱899.00'
    },
    {
      id: '#006',
      name: 'Winter Performance Tyre',
      brand: 'Bridgestone',
      category: 'Winter',
      acquisitionCost: '₱750.00',
      markupPrice: '₱149.00',
      retailPrice: '₱899.00'
    },
    {
      id: '#007',
      name: 'Eco All-Terrain V2 Tyre',
      brand: 'Michelin',
      category: 'Eco-Friendly',
      acquisitionCost: '₱750.00',
      markupPrice: '₱149.00',
      retailPrice: '₱899.00'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/" className="text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
            <p className="text-gray-600">View sales data and performance metrics</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
          
          <Link
            to="/"
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center space-x-4 bg-white p-4 rounded-lg shadow-sm border">
        <div className="flex items-center space-x-2">
          <Calendar className="w-4 h-4 text-gray-500" />
          <span className="text-sm text-gray-600">Today:</span>
          <span className="text-sm font-medium">1387 days</span>
        </div>
        
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">Last 30 days:</span>
          <span className="text-sm font-medium">1 Year</span>
        </div>
        
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">Payment Method:</span>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="text-sm border border-gray-300 rounded px-2 py-1"
          >
            <option>All methods</option>
            <option>Cash</option>
            <option>Card</option>
            <option>E-wallet</option>
          </select>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {metrics.map((metric, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between mb-4">
              <metric.icon className={`w-6 h-6 ${metric.color}`} />
              {metric.change && (
                <span className="text-green-600 text-sm font-medium">{metric.change}</span>
              )}
            </div>
            
            <h3 className="text-sm font-medium text-gray-600 mb-2">{metric.title}</h3>
            <p className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</p>
            
            {metric.subtitle && (
              <p className="text-sm text-gray-500">{metric.subtitle}</p>
            )}
          </div>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Selling Products */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Selling Products</h3>
          <div className="space-y-3">
            {topProducts.map((product, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-sm font-medium">
                    {product.rank}
                  </span>
                  <span className="text-sm text-gray-900">{product.name}</span>
                </div>
                <span className="text-sm font-medium text-gray-900">{product.sales}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Methods & Total Profit */}
        <div className="space-y-6">
          {/* Total Profit */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-gray-900">Total Profit</h3>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">₱1,636.00</p>
            <p className="text-sm text-gray-500">Profit from goods & services</p>
          </div>

          {/* Payment Methods */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Methods</h3>
            <div className="space-y-3">
              {paymentMethods.map((payment, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded ${
                      payment.method === 'Cash' ? 'bg-green-500' :
                      payment.method === 'Card' ? 'bg-red-500' : 'bg-yellow-500'
                    }`}></div>
                    <span className="text-sm text-gray-900">{payment.method}</span>
                    <span className="text-sm text-gray-500">({payment.percentage}%)</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{payment.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Product Catalogue */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h3 className="text-lg font-semibold text-gray-900">Product Catalogue</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Brand
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acquisition Cost
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Markup Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Retail Price
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {productCatalogue.map((product, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {product.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.brand}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.category}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.acquisitionCost}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.markupPrice}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {product.retailPrice}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;