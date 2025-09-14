import React, { useState } from 'react';
import { X, Plus, Minus } from 'lucide-react';

interface AdjustStockModalProps {
  product?: any;
  onClose: () => void;
}

const AdjustStockModal: React.FC<AdjustStockModalProps> = ({ product, onClose }) => {
  const [formData, setFormData] = useState({
    productName: product?.name || 'Heavy Duty Truck Tyre',
    brandName: product?.brand || 'Continental',
    stock: product?.stock || 15,
    category: product?.category || 'Truck',
    vehicleType: 'Truck'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Adjusting stock:', formData);
    onClose();
  };

  const handleStockChange = (increment: boolean) => {
    setFormData({
      ...formData,
      stock: increment ? formData.stock + 1 : Math.max(0, formData.stock - 1)
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const value = e.target.name === 'stock' ? parseInt(e.target.value) || 0 : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-900">Adjust Stock Level</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <p className="text-gray-600 mb-4">Adjust product stock level.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Product Name
              </label>
              <select
                name="productName"
                value={formData.productName}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="Heavy Duty Truck Tyre">Heavy Duty Truck Tyre</option>
                <option value="Premium All-season Radial">Premium All-season Radial</option>
                <option value="Ultra Performance Sport">Ultra Performance Sport</option>
                <option value="Sport Utility Performance">Sport Utility Performance</option>
                <option value="Rugged All-Terrain Tyre">Rugged All-Terrain Tyre</option>
                <option value="Winter Performance Tyre">Winter Performance Tyre</option>
                <option value="Eco All-Terrain V2 Tyre">Eco All-Terrain V2 Tyre</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Brand Name
              </label>
              <select
                name="brandName"
                value={formData.brandName}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="Continental">Continental</option>
                <option value="Michelin">Michelin</option>
                <option value="Toyo Tires">Toyo Tires</option>
                <option value="Pirelli">Pirelli</option>
                <option value="Maxxis">Maxxis</option>
                <option value="Bridgestone">Bridgestone</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Stock
              </label>
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => handleStockChange(false)}
                  className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-lg flex items-center justify-center"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center"
                  required
                />
                <button
                  type="button"
                  onClick={() => handleStockChange(true)}
                  className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-lg flex items-center justify-center"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="Truck">Truck</option>
                <option value="All Season">All Season</option>
                <option value="Performance">Performance</option>
                <option value="All-Terrain">All-Terrain</option>
                <option value="Winter">Winter</option>
                <option value="Eco-Friendly">Eco-Friendly</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Vehicle Type
            </label>
            <select
              name="vehicleType"
              value={formData.vehicleType}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value="Truck">Truck</option>
              <option value="Car">Car</option>
              <option value="SUV">SUV</option>
              <option value="Off-road">Off-road</option>
            </select>
          </div>

          <div className="flex justify-end space-x-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdjustStockModal;