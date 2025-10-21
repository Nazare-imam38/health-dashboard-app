const API_BASE_URL = 'http://localhost:5000/api';

export const apiService = {
  // Get facilities with filters
  async getFacilities(filters = {}, search = '', limit = 50000, offset = 0) {
    const params = new URLSearchParams();
    
    // Only add non-empty filter values
    Object.entries(filters).forEach(([key, value]) => {
      if (value && value !== '') {
        params.append(key, value);
      }
    });
    
    if (search) params.append('search', search);
    if (limit) params.append('limit', limit);
    if (offset) params.append('offset', offset);

    console.log('🌐 API Request:', `${API_BASE_URL}/facilities?${params}`);
    const response = await fetch(`${API_BASE_URL}/facilities?${params}`);
    if (!response.ok) throw new Error('Failed to fetch facilities');
    return response.json();
  },

  // Get total count
  async getFacilitiesCount() {
    const response = await fetch(`${API_BASE_URL}/facilities/count`);
    if (!response.ok) throw new Error('Failed to fetch count');
    return response.json();
  },

  // Get statistics
  async getStats() {
    const response = await fetch(`${API_BASE_URL}/stats`);
    if (!response.ok) throw new Error('Failed to fetch stats');
    return response.json();
  },

  // Get provinces
  async getProvinces() {
    const response = await fetch(`${API_BASE_URL}/provinces`);
    if (!response.ok) throw new Error('Failed to fetch provinces');
    return response.json();
  },

  // Get districts for a province
  async getDistricts(province) {
    const response = await fetch(`${API_BASE_URL}/districts/${encodeURIComponent(province)}`);
    if (!response.ok) throw new Error('Failed to fetch districts');
    return response.json();
  },

  // Get categories
  async getCategories() {
    const response = await fetch(`${API_BASE_URL}/categories`);
    if (!response.ok) throw new Error('Failed to fetch categories');
    return response.json();
  }
}; 