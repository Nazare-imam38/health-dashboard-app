import React, { useState, useEffect } from 'react';
import { Filter, RotateCcw } from 'lucide-react';
import { apiService } from '../services/api';

const Sidebar = ({ filters, onFilterChange, onReset, facilities, filteredCount }) => {
  const [provinces, setProvinces] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load provinces from database
  useEffect(() => {
    const loadProvinces = async () => {
      try {
        const provincesData = await apiService.getProvinces();
        setProvinces(provincesData);
      } catch (error) {
        console.error('Error loading provinces:', error);
      }
    };
    loadProvinces();
  }, []);

  // Load districts when province changes
  useEffect(() => {
    const loadDistricts = async () => {
      if (filters.province) {
        try {
          setLoading(true);
          const districtsData = await apiService.getDistricts(filters.province);
          setDistricts(districtsData);
        } catch (error) {
          console.error('Error loading districts:', error);
        } finally {
          setLoading(false);
        }
      } else {
        setDistricts([]);
      }
    };
    loadDistricts();
  }, [filters.province]);

  // Load categories from database
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const categoriesData = await apiService.getCategories();
        setCategories(categoriesData);
      } catch (error) {
        console.error('Error loading categories:', error);
      }
    };
    loadCategories();
  }, []);

  const handleFilterChange = (key, value) => {
    // Reset dependent filters when province changes
    if (key === 'province') {
      onFilterChange({ [key]: value, district: '' });
    } else {
      onFilterChange({ [key]: value });
    }
  };

  return (
    <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 dark:border-gray-700/20 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 flex items-center">
          <Filter className="h-5 w-5 mr-2 text-blue-600" />
          Filters
        </h2>
        <button
          onClick={onReset}
          className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center bg-gray-100 dark:bg-gray-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 px-3 py-1 rounded-lg"
        >
          <RotateCcw className="h-4 w-4 mr-1" />
          Reset
        </button>
      </div>

      <div className="text-sm text-gray-600 dark:text-gray-300 mb-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-3 rounded-xl border border-blue-100 dark:border-blue-800">
        <span className="font-semibold text-blue-700 dark:text-blue-300">Showing {filteredCount} of {facilities.length} facilities</span>
      </div>

      <div className="space-y-6">
        {/* Province Filter */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Province
          </label>
          <select
            value={filters.province}
            onChange={(e) => handleFilterChange('province', e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80 dark:bg-gray-700/80 backdrop-blur-sm transition-all duration-200 hover:border-blue-300 dark:hover:border-blue-500 text-gray-900 dark:text-gray-100"
          >
            <option value="">All Provinces</option>
            {provinces.map(province => (
              <option key={province} value={province}>{province}</option>
            ))}
          </select>
        </div>

        {/* District Filter */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            District
          </label>
          <select
            value={filters.district}
            onChange={(e) => handleFilterChange('district', e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80 dark:bg-gray-700/80 backdrop-blur-sm transition-all duration-200 hover:border-blue-300 dark:hover:border-blue-500 disabled:opacity-50 text-gray-900 dark:text-gray-100"
            disabled={!filters.province || loading}
          >
            <option value="">
              {loading ? 'Loading districts...' : 'All Districts'}
            </option>
            {districts.map(district => (
              <option key={district} value={district}>{district}</option>
            ))}
          </select>
        </div>

        {/* Category Filter */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Facility Type
          </label>
          <select
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80 dark:bg-gray-700/80 backdrop-blur-sm transition-all duration-200 hover:border-blue-300 dark:hover:border-blue-500 text-gray-900 dark:text-gray-100"
          >
            <option value="">All Types</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        {/* Ownership Filter */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Ownership
          </label>
          <div className="space-y-2">
            {['Government', 'Private', 'All'].map(option => (
              <label key={option} className="flex items-center p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors">
                <input
                  type="radio"
                  name="ownership"
                  value={option}
                  checked={filters.ownership === option}
                  onChange={(e) => handleFilterChange('ownership', e.target.value)}
                  className="mr-3 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">{option}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Status Filter */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Status
          </label>
          <div className="space-y-2">
            {['Operational', 'Closed', 'All'].map(option => (
              <label key={option} className="flex items-center p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors">
                <input
                  type="radio"
                  name="status"
                  value={option}
                  checked={filters.status === option}
                  onChange={(e) => handleFilterChange('status', e.target.value)}
                  className="mr-3 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">{option}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Minimum Beds Filter */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Minimum Beds
          </label>
          <input
            type="number"
            value={filters.minBeds}
            onChange={(e) => handleFilterChange('minBeds', e.target.value)}
            placeholder="Enter minimum beds"
            className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80 dark:bg-gray-700/80 backdrop-blur-sm transition-all duration-200 hover:border-blue-300 dark:hover:border-blue-500 text-gray-900 dark:text-gray-100"
          />
        </div>
      </div>

      {/* Active Filters */}
      {Object.values(filters).some(value => value && value !== '') && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Active Filters:</h3>
          <div className="space-y-2">
            {filters.province && (
              <div className="text-sm text-gray-600 bg-gradient-to-r from-blue-50 to-purple-50 p-2 rounded-lg border border-blue-100">Province: {filters.province}</div>
            )}
            {filters.district && (
              <div className="text-sm text-gray-600 bg-gradient-to-r from-blue-50 to-purple-50 p-2 rounded-lg border border-blue-100">District: {filters.district}</div>
            )}
            {filters.category && (
              <div className="text-sm text-gray-600 bg-gradient-to-r from-blue-50 to-purple-50 p-2 rounded-lg border border-blue-100">Type: {filters.category}</div>
            )}
            {filters.ownership && filters.ownership !== 'All' && (
              <div className="text-sm text-gray-600 bg-gradient-to-r from-blue-50 to-purple-50 p-2 rounded-lg border border-blue-100">Ownership: {filters.ownership}</div>
            )}
            {filters.status && filters.status !== 'All' && (
              <div className="text-sm text-gray-600 bg-gradient-to-r from-blue-50 to-purple-50 p-2 rounded-lg border border-blue-100">Status: {filters.status}</div>
            )}
            {filters.minBeds && (
              <div className="text-sm text-gray-600 bg-gradient-to-r from-blue-50 to-purple-50 p-2 rounded-lg border border-blue-100">Min Beds: {filters.minBeds}</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar; 