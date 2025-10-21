import React from 'react';

const LoadingProgress = ({ message = "Loading data...", progress = 0, totalChunks = 13 }) => {
  const percentage = Math.min((progress / totalChunks) * 100, 100);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-white animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Loading Health Dashboard</h2>
        <p className="text-gray-600">{message}</p>
        <div className="mt-4">
          <div className="w-64 bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            Loading chunk {progress} of {totalChunks} ({Math.round(percentage)}%)
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoadingProgress; 