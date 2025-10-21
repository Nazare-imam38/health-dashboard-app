// Color mappings for different facility types
export const FACILITY_COLORS = {
  'Government': '#3b82f6', // Blue
  'Private': '#ef4444',    // Red
  'BHU': '#10b981',        // Green
  'DHQ': '#f59e0b',        // Amber
  'THQ': '#8b5cf6',        // Purple
  'RHC': '#06b6d4',        // Cyan
  'MCH': '#ec4899',        // Pink
  'Hospital': '#6366f1',   // Indigo
  'Clinic': '#84cc16',     // Lime
  'Dispensary': '#f97316', // Orange
};

// Facility types and their display names
export const FACILITY_TYPES = {
  'BHU': 'Basic Health Unit',
  'DHQ': 'District Headquarter Hospital',
  'THQ': 'Tehsil Headquarter Hospital',
  'RHC': 'Rural Health Centre',
  'MCH': 'Mother & Child Health',
  'Hospital': 'Hospital',
  'Clinic': 'Clinic',
  'Dispensary': 'Dispensary',
};

// Provinces of Pakistan
export const PROVINCES = [
  'Punjab',
  'Sindh',
  'Khyber Pakhtunkhwa',
  'Balochistan',
  'Gilgit-Baltistan',
  'Azad Jammu and Kashmir',
  'Islamabad Capital Territory'
];

// Map configuration
export const MAP_CONFIG = {
  center: [30.3753, 69.3451], // Pakistan center
  zoom: 6,
  minZoom: 5,
  maxZoom: 18,
};

// Mapbox configuration
export const MAPBOX_CONFIG = {
  accessToken: 'pk.eyJ1IjoibmF6YXJpbWFtNCIsImEiOiJjbWdzY3A2dmUwcDE1MmtzMXB3dngyYjdtIn0.Vql7DCpJ_h79oFyW8U1QTw',
  style: 'mapbox://styles/mapbox/streets-v12',
};

// Map tile configurations
export const MAP_TILES = {
  openstreetmap: {
    name: 'OpenStreetMap',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    icon: null
  },
  mapbox: {
    name: 'Mapbox',
    url: `https://api.mapbox.com/styles/v1/mapbox/streets-v12/tiles/{z}/{x}/{y}?access_token=${MAPBOX_CONFIG.accessToken}`,
    attribution: '© <a href="https://www.mapbox.com/about/maps/">Mapbox</a> © <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    icon: null
  }
};

// Chart colors for statistics
export const CHART_COLORS = [
  '#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6',
  '#06b6d4', '#ec4899', '#6366f1', '#84cc16', '#f97316'
]; 