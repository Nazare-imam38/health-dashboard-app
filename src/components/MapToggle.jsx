import React from 'react';
import { Map, Layers } from 'lucide-react';
import { MAP_TILES } from '../utils/constants';

const MapToggle = ({ mapType, onMapTypeChange }) => {
  return (
    <div className="absolute top-4 right-4 z-[1000] bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20 p-2">
      <div className="flex items-center space-x-1">
        <div className="flex items-center space-x-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
          {Object.entries(MAP_TILES).map(([key, tile]) => (
            <button
              key={key}
              onClick={() => onMapTypeChange(key)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                mapType === key
                  ? 'bg-blue-600 text-white shadow-md transform scale-105'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:text-gray-800 dark:hover:text-gray-100 hover:scale-105'
              }`}
              title={`Switch to ${tile.name}`}
            >
              {tile.icon && <span className="text-lg">{tile.icon}</span>}
              <span className="hidden sm:inline">{tile.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MapToggle;
