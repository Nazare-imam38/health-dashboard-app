import React, { useState, useEffect } from 'react';
import MapView from './components/MapView';
import Sidebar from './components/Sidebar';
import StatsPanel from './components/StatsPanel';
import SearchBar from './components/SearchBar';
import LoadingProgress from './components/LoadingProgress';
import ThemeToggle from './components/ThemeToggle';
import { apiService } from './services/api';

function App() {
  const [facilities, setFacilities] = useState([]);
  const [filteredFacilities, setFilteredFacilities] = useState([]);
  const [filters, setFilters] = useState({
    province: '',
    district: '',
    category: '',
    ownership: '',
    status: '',
    minBeds: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFacility, setSelectedFacility] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [stats, setStats] = useState({});
  const [mapType, setMapType] = useState('openstreetmap'); // 'openstreetmap' or 'mapbox'
  const [theme, setTheme] = useState('light'); // 'light' or 'dark'

  // Load initial data with pagination (100 facilities by default)
  useEffect(() => {
    const loadData = async () => {
      try {
        console.log('🚀 Starting to load initial data from API...');
        setLoading(true);
        setLoadingProgress(30);
        
        // Load stats first
        const statsData = await apiService.getStats();
        setStats(statsData);
        setLoadingProgress(60);
        
        // Load initial 100 facilities only
        const initialFacilities = await apiService.getFacilities({}, '', 100, 0);
        console.log('📊 Loaded initial facilities:', initialFacilities.length);
        setFacilities(initialFacilities);
        setFilteredFacilities(initialFacilities);
        
        setLoadingProgress(100);
        setLoading(false);
      } catch (error) {
        console.error('❌ Error loading data:', error);
        setLoading(false);
      }
    };

    loadData();
  }, []); // Empty dependency array - only run once

  // Apply filters and search using database queries
  useEffect(() => {
    // Skip if we're still loading initial data
    if (loading) return;

    const applyFilters = async () => {
      try {
        const filtersToApply = {};
        
        // Only apply filters if they have meaningful values
        if (filters.province && filters.province !== 'All') filtersToApply.province = filters.province;
        if (filters.district && filters.district !== 'All Districts') filtersToApply.district = filters.district;
        if (filters.category && filters.category !== 'All') filtersToApply.category = filters.category;
        if (filters.ownership && filters.ownership !== 'All') filtersToApply.ownership = filters.ownership;
        if (filters.status && filters.status !== 'All') filtersToApply.status = filters.status;
        if (filters.minBeds && filters.minBeds > 0) filtersToApply.minBeds = filters.minBeds;

        console.log('🔍 Applying database filters:', filtersToApply);
        
        // Use database filtering with pagination (limit to 1000 for performance)
        const filteredData = await apiService.getFacilities(filtersToApply, searchTerm, 1000, 0);
        console.log('✅ Database filtered data count:', filteredData.length);
        setFilteredFacilities(filteredData);
      } catch (error) {
        console.error('❌ Error applying filters:', error);
      }
    };

    applyFilters();
  }, [filters, searchTerm, loading]);

  const handleFilterChange = (newFilters) => {
    console.log('🔄 Filter change:', newFilters);
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const handleSearch = (term) => {
    console.log('🔍 Search term:', term);
    setSearchTerm(term);
  };

  const handleFacilitySelect = (facility) => {
    setSelectedFacility(facility);
  };

  const handleMapTypeChange = (newMapType) => {
    setMapType(newMapType);
  };

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
  };

  // Apply theme to document
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const resetFilters = () => {
    setFilters({
      province: '',
      district: '',
      category: '',
      ownership: '',
      status: '',
      minBeds: ''
    });
    setSearchTerm('');
  };

  if (loading) {
    return <LoadingProgress 
      message="Fetching health facilities data..." 
      progress={loadingProgress}
      totalChunks={13}
    />;
  }

  // Debug info
  console.log('🔍 App render state:', {
    loading,
    facilitiesCount: facilities.length,
    filteredCount: filteredFacilities.length,
    stats: Object.keys(stats)
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Theme Toggle */}
      <ThemeToggle theme={theme} onThemeChange={handleThemeChange} />
      
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg border-b border-white/20 dark:border-gray-700/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-6">
            <div className="flex items-center">
              <div className="flex-shrink-0 mr-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Pakistan Health Facilities Dashboard
                </h1>
                <p className="text-gray-600 dark:text-gray-300">
                  Interactive map of public and private health facilities
                  <span className="ml-2 text-sm bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-full">
                    {mapType === 'openstreetmap' ? 'OpenStreetMap' : 'Mapbox'}
                  </span>
                </p>
              </div>
            </div>
            <div className="mt-4 sm:mt-0">
              <SearchBar onSearch={handleSearch} />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-6 h-[600px] overflow-y-auto">
              <Sidebar
                filters={filters}
                onFilterChange={handleFilterChange}
                onReset={resetFilters}
                facilities={facilities}
                filteredCount={filteredFacilities.length}
              />
            </div>
          </div>

          {/* Map */}
          <div className="lg:col-span-3">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 dark:border-gray-700/20 overflow-hidden h-[600px]">
              <MapView
                facilities={filteredFacilities}
                selectedFacility={selectedFacility}
                onFacilitySelect={handleFacilitySelect}
                mapType={mapType}
                onMapTypeChange={handleMapTypeChange}
              />
            </div>
          </div>
        </div>

        {/* Stats Panel */}
        <div className="mt-6">
          <StatsPanel stats={stats} />
        </div>
      </div>
      
    </div>
  );
}

export default App; 