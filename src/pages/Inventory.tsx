import React, { useState } from 'react';
import { ArrowLeft, Search, Settings, Plus, AlertTriangle, Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import AddProductModal from '../components/AddProductModal';
import EditProductModal from '../components/EditProductModal';
import AdjustStockModal from '../components/AdjustStockModal';

const Inventory: React.FC = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAdjustModal, setShowAdjustModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const stats = [
    { title: 'Total Products', value: '7', icon: Package, color: 'text-blue-600' },
    { title: 'Categories', value: '7', icon: Package, color: 'text-purple-600' },
    { title: 'Low Stock', value: '1', icon: AlertTriangle, color: 'text-orange-600', action: 'Update' },
    { title: 'Out of Stock', value: '0', icon: AlertTriangle, color: 'text-red-600', action: 'Update' }
  ];

  const products = [
    {
      id: '#001',
      name: 'Premium All-season Radial',
      brand: 'Michelin',
      category: 'All Season',
      price: '₱899.00',
      stock: 35
    },
    {
      id: '#002',
      name: 'Ultra Performance Sport',
      brand: 'Toyo Tires',
      category: 'Performance',
      price: '₱899.00',
      stock: 12
    },
    {
      id: '#003',
      name: 'Sport Utility Performance',
      brand: 'Pirelli',
      category: 'Performance',
      price: '₱899.00',
      stock: 23
    },
    {
      id: '#004',
      name: 'Rugged All-Terrain Tyre',
      brand: 'Maxxis',
      category: 'All-Terrain',
      price: '₱899.00',
      stock: 23
    },
    {
      id: '#005',
      name: 'Heavy Duty Truck Tyre',
      brand: 'Continental',
      category: 'Truck',
      price: '₱899.00',
      stock: 3,
      lowStock: true
    },
    {
      id: '#006',
      name: 'Winter Performance Tyre',
      brand: 'Bridgestone',
      category: 'Winter',
      price: '₱899.00',
      stock: 25
    },
    {
      id: '#007',
      name: 'Eco All-Terrain V2 Tyre',
      brand: 'Michelin',
      category: 'Eco-Friendly',
      price: '₱899.00',
      stock: 18
    }
  ];

  const handleEditProduct = (product: any) => {
    setSelectedProduct(product);
    setShowEditModal(true);
  };

  const handleAdjustStock = (product: any) => {
    setSelectedProduct(product);
    setShowAdjustModal(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/" className="text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Inventory Management</h1>
            <p className="text-gray-600">Manage your product inventory</p>
          </div>
        </div>
        
        <Link
          to="/"
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          Back to Dashboard
        </Link>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center space-x-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search products..."
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <button
          onClick={() => setShowAdjustModal(true)}
          className="flex items-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          <Settings className="w-4 h-4" />
          <span>Adjust Stock</span>
        </button>
        
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Product</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between mb-2">
              <stat.icon className={`w-8 h-8 ${stat.color}`} />
              {stat.action && (
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  {stat.action}
                </button>
              )}
            </div>
            <h3 className="text-sm font-medium text-gray-600 mb-1">{stat.title}</h3>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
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
                Price
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Stock
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {products.map((product, index) => (
              <tr key={index} className={`hover:bg-gray-50 ${product.lowStock ? 'bg-red-50' : ''}`}>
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
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {product.price}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <div className="flex items-center space-x-2">
                    <span>{product.stock}</span>
                    {product.lowStock && (
                      <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                        <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                        <span>Low stock</span>
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <button
                    onClick={() => handleEditProduct(product)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <Settings className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modals */}
      {showAddModal && (
        <AddProductModal onClose={() => setShowAddModal(false)} />
      )}
      
      {showEditModal && selectedProduct && (
        <EditProductModal
          product={selectedProduct}
          onClose={() => {
            setShowEditModal(false);
            setSelectedProduct(null);
          }}
        />
      )}
      
      {showAdjustModal && (
        <AdjustStockModal
          product={selectedProduct}
          onClose={() => {
            setShowAdjustModal(false);
            setSelectedProduct(null);
          }}
        />
      )}
    </div>
  );
};

export default Inventory;