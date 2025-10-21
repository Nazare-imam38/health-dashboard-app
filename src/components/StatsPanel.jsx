import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { BarChart3, Building2, MapPin, TrendingUp } from 'lucide-react';
import { CHART_COLORS } from '../utils/constants';

const StatsPanel = ({ stats }) => {
  const { 
    total = 0, 
    byOwnership = {}, 
    byCategory = {}, 
    byProvince = {}, 
    byStatus = {}, 
    topDistricts = [] 
  } = stats || {};

  // Prepare data for charts
  const ownershipData = Object.entries(byOwnership).map(([name, value]) => ({
    name,
    value
  }));

  const categoryData = Object.entries(byCategory)
    .filter(([name]) => name !== 'Unknown')
    .sort((a, b) => b.value - a.value)
    .slice(0, 8)
    .map(([name, value]) => ({
      name,
      value
    }));

  const provinceData = Object.entries(byProvince)
    .filter(([name]) => name !== 'Unknown')
    .sort((a, b) => b.value - a.value)
    .slice(0, 7)
    .map(([name, value]) => ({
      name,
      value
    }));

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900 dark:text-gray-100">{label}</p>
          <p className="text-primary-600 dark:text-primary-400">{payload[0].value} facilities</p>
        </div>
      );
    }
    return null;
  };

  // Enhanced chart colors for better visibility in dark mode
  const getChartColors = () => {
    return [
      '#3b82f6', // Blue - good in both modes
      '#ef4444', // Red - good in both modes  
      '#10b981', // Green - good in both modes
      '#f59e0b', // Amber - good in both modes
      '#8b5cf6', // Purple - good in both modes
      '#06b6d4', // Cyan - good in both modes
      '#ec4899', // Pink - good in both modes
      '#6366f1', // Indigo - good in both modes
      '#84cc16', // Lime - good in both modes
      '#f97316'  // Orange - good in both modes
    ];
  };

  return (
    <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 dark:border-gray-700/20 p-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-8 flex items-center">
        <BarChart3 className="h-6 w-6 mr-3 text-blue-600" />
        Dashboard Statistics
      </h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-2xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90 font-medium">Total Facilities</p>
              <p className="text-3xl font-bold">{total.toLocaleString()}</p>
            </div>
            <Building2 className="h-10 w-10 opacity-80" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-6 rounded-2xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90 font-medium">Government</p>
              <p className="text-3xl font-bold">
                {byOwnership.Government ? byOwnership.Government.toLocaleString() : '0'}
              </p>
            </div>
            <Building2 className="h-10 w-10 opacity-80" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-500 to-red-600 text-white p-6 rounded-2xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90 font-medium">Private</p>
              <p className="text-3xl font-bold">
                {byOwnership.Private ? byOwnership.Private.toLocaleString() : '0'}
              </p>
            </div>
            <Building2 className="h-10 w-10 opacity-80" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-2xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90 font-medium">Operational</p>
              <p className="text-3xl font-bold">
                {byStatus.Operational ? byStatus.Operational.toLocaleString() : '0'}
              </p>
            </div>
            <TrendingUp className="h-10 w-10 opacity-80" />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Ownership Distribution */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 dark:border-gray-700/20 p-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">Ownership Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={ownershipData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {ownershipData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getChartColors()[index % getChartColors().length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Facility Types */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 dark:border-gray-700/20 p-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Facility Types</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={categoryData} margin={{ top: 10, right: 20, left: 10, bottom: 80 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-600" />
              <XAxis 
                dataKey="name" 
                angle={-45} 
                textAnchor="end" 
                height={80}
                fontSize={11}
                interval={0}
                tick={{ fill: '#6b7280' }}
                className="dark:fill-gray-400"
              />
              <YAxis tick={{ fill: '#6b7280' }} className="dark:fill-gray-400" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Provincial Distribution */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 dark:border-gray-700/20 p-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Provincial Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={provinceData} margin={{ top: 10, right: 20, left: 10, bottom: 80 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-600" />
              <XAxis 
                dataKey="name" 
                angle={-45} 
                textAnchor="end" 
                height={80}
                fontSize={11}
                interval={0}
                tick={{ fill: '#6b7280' }}
                className="dark:fill-gray-400"
              />
              <YAxis tick={{ fill: '#6b7280' }} className="dark:fill-gray-400" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top Districts */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 dark:border-gray-700/20 p-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">Top Districts</h3>
          <div className="space-y-3">
            {topDistricts.map((district, index) => (
              <div key={district.district} className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-bold rounded-full flex items-center justify-center mr-3">
                    {index + 1}
                  </div>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">{district.district}</span>
                </div>
                <span className="text-xl font-bold text-blue-600 dark:text-blue-400">{district.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsPanel; 