import L from 'leaflet';

// Utility functions for processing and filtering GeoJSON data

/**
 * Filter facilities based on multiple criteria
 */
export const filterFacilities = (facilities, filters) => {
  return facilities.filter(facility => {
    // Province filter
    if (filters.province && facility.province !== filters.province) {
      return false;
    }
    
    // District filter
    if (filters.district && facility.district !== filters.district) {
      return false;
    }
    
    // Category/Sub Type filter
    if (filters.category && facility.sub_type !== filters.category) {
      return false;
    }
    
    // Ownership filter
    if (filters.ownership && facility.gov_pvt !== filters.ownership) {
      return false;
    }
    
    // Status filter
    if (filters.status && facility.status !== filters.status) {
      return false;
    }
    
    // Beds filter (if available)
    if (filters.minBeds && facility.beds) {
      const beds = parseInt(facility.beds);
      if (beds < filters.minBeds) {
        return false;
      }
    }
    
    return true;
  });
};

/**
 * Search facilities by name (fuzzy match)
 */
export const searchFacilities = (facilities, searchTerm) => {
  if (!searchTerm.trim()) return facilities;
  
  const term = searchTerm.toLowerCase();
  return facilities.filter(facility => {
    const name = facility.name?.toLowerCase() || '';
    const address = facility.address?.toLowerCase() || '';
    const district = facility.district?.toLowerCase() || '';
    
    return name.includes(term) || 
           address.includes(term) || 
           district.includes(term);
  });
};

/**
 * Get unique districts for a province
 */
export const getDistrictsForProvince = (facilities, province) => {
  if (!province) return [];
  
  const districts = facilities
    .filter(f => f.province === province)
    .map(f => f.district)
    .filter((district, index, arr) => arr.indexOf(district) === index)
    .sort();
  
  return districts;
};

/**
 * Get unique categories/sub types
 */
export const getUniqueCategories = (facilities) => {
  const categories = facilities
    .map(f => f.sub_type)
    .filter((cat, index, arr) => arr.indexOf(cat) === index && cat)
    .sort();
  
  return categories;
};

/**
 * Calculate statistics from facilities
 */
export const calculateStats = (facilities) => {
  const stats = {
    total: facilities.length,
    byOwnership: {},
    byCategory: {},
    byProvince: {},
    byStatus: {},
    topDistricts: []
  };
  
  // Count by ownership
  facilities.forEach(f => {
    const ownership = f.gov_pvt || 'Unknown';
    stats.byOwnership[ownership] = (stats.byOwnership[ownership] || 0) + 1;
  });
  
  // Count by category
  facilities.forEach(f => {
    const category = f.sub_type || 'Unknown';
    stats.byCategory[category] = (stats.byCategory[category] || 0) + 1;
  });
  
  // Count by province
  facilities.forEach(f => {
    const province = f.province || 'Unknown';
    stats.byProvince[province] = (stats.byProvince[province] || 0) + 1;
  });
  
  // Count by status
  facilities.forEach(f => {
    const status = f.status || 'Unknown';
    stats.byStatus[status] = (stats.byStatus[status] || 0) + 1;
  });
  
  // Top districts
  const districtCounts = {};
  facilities.forEach(f => {
    const district = f.district || 'Unknown';
    districtCounts[district] = (districtCounts[district] || 0) + 1;
  });
  
  stats.topDistricts = Object.entries(districtCounts)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5)
    .map(([district, count]) => ({ district, count }));
  
  return stats;
};

/**
 * Create marker icon based on facility properties
 */
export const createMarkerIcon = (facility) => {
  const { gov_pvt, sub_type } = facility;
  
  // Determine color based on ownership and type
  let color = '#3b82f6'; // Default blue
  
  if (gov_pvt === 'Private') {
    color = '#ef4444'; // Red for private
  } else if (sub_type) {
    // Use type-specific colors for government facilities
    const typeColors = {
      'BHU': '#10b981',
      'DHQ': '#f59e0b',
      'THQ': '#8b5cf6',
      'RHC': '#06b6d4',
      'MCH': '#ec4899',
      'Hospital': '#6366f1',
      'Clinic': '#84cc16',
      'Dispensary': '#f97316'
    };
    color = typeColors[sub_type] || color;
  }
  
  return L.divIcon({
    html: `<div style="
      background-color: ${color};
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 2px solid white;
      box-shadow: 0 2px 4px rgba(0,0,0,0.3);
    "></div>`,
    className: 'custom-marker',
    iconSize: [12, 12],
    iconAnchor: [6, 6]
  });
}; 