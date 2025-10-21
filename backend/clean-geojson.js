const fs = require('fs');
const path = require('path');

// Read the original GeoJSON file
const geojsonPath = path.join(__dirname, '../public/health_facilities.geojson');
const outputPath = path.join(__dirname, '../public/health_facilities_clean.geojson');

console.log('Reading GeoJSON file...');
const rawData = fs.readFileSync(geojsonPath, 'utf8');
const geojson = JSON.parse(rawData);

console.log(`Original features: ${geojson.features.length}`);

// Analyze the structure of first few features
console.log('\n=== ANALYZING DATA STRUCTURE ===');
const sampleFeatures = geojson.features.slice(0, 3);
sampleFeatures.forEach((feature, index) => {
  console.log(`\nFeature ${index + 1}:`);
  console.log('Properties:', Object.keys(feature.properties));
  console.log('Sample values:', feature.properties);
});

// Clean the GeoJSON
console.log('\n=== CLEANING DATA ===');
const cleanedFeatures = geojson.features.map((feature, index) => {
  const props = feature.properties;
  
  // Clean and extract all relevant fields with correct mapping
  const cleanedProps = {
    // Basic info - map from actual field names
    name: props.Name || props.name || 'Unknown Facility',
    category: props.Category || props.category || 'Unknown',
    sub_type: props.Sub_Cat || props.sub_type || 'Unknown',
    
    // Ownership - map from actual field names
    gov_pvt: props.Gov_Pvt || props.gov_pvt || 'Unknown',
    
    // Location info - map from actual field names
    province: props.Province || props.province || 'Unknown',
    district: props.District || props.district || 'Unknown',
    tehsil: props.Tehsil || props.tehsil || 'Unknown',
    locality: props.Locality || props.locality || 'Unknown',
    address: props.Address || props.address || 'Unknown',
    
    // Contact info - map from actual field names
    phone: props.Phone || props.phone || 'N/A',
    mobile: props.Mobile || props.mobile || 'N/A',
    email: props.Email || props.email || 'N/A',
    website: props.WEBSITE || props.website || props.Url || 'N/A',
    
    // Facility details - map from actual field names
    beds: props.Beds || props.beds || 0,
    status: props.Status || props.status || 'Unknown',
    
    // Additional fields - map from actual field names
    uc: props.Uc || props.uc || 'Unknown',
    town: props.Town || props.town || 'Unknown',
    muza: props.Muza || props.muza || 'Unknown',
    
    // Coordinates - map from actual field names
    latitude: props.Latitude || props.latitude || 
             (feature.geometry && feature.geometry.coordinates ? feature.geometry.coordinates[1] : null),
    longitude: props.Longitude || props.longitude || 
              (feature.geometry && feature.geometry.coordinates ? feature.geometry.coordinates[0] : null)
  };
  
  // Convert beds to number if it's a string
  if (cleanedProps.beds === '-' || cleanedProps.beds === 'null' || cleanedProps.beds === '') {
    cleanedProps.beds = 0;
  } else if (typeof cleanedProps.beds === 'string') {
    cleanedProps.beds = parseInt(cleanedProps.beds) || 0;
  }
  
  // Clean ownership values
  if (cleanedProps.gov_pvt === 'PRIVATE') {
    cleanedProps.gov_pvt = 'Private';
  } else if (cleanedProps.gov_pvt === 'GOVERNMENT') {
    cleanedProps.gov_pvt = 'Government';
  }
  
  // Remove null/undefined/empty values but keep meaningful defaults
  Object.keys(cleanedProps).forEach(key => {
    if (cleanedProps[key] === null || cleanedProps[key] === undefined || 
        cleanedProps[key] === '' || cleanedProps[key] === 'null' || 
        cleanedProps[key] === 'NULL') {
      delete cleanedProps[key];
    }
  });
  
  // Ensure we have coordinates
  if (!cleanedProps.latitude || !cleanedProps.longitude) {
    console.log(`Warning: Feature ${index} missing coordinates`);
    return null;
  }
  
  return {
    type: 'Feature',
    geometry: {
      type: 'Point',
      coordinates: [parseFloat(cleanedProps.longitude), parseFloat(cleanedProps.latitude)]
    },
    properties: cleanedProps
  };
}).filter(feature => feature !== null);

console.log(`Cleaned features: ${cleanedFeatures.length}`);

// Create cleaned GeoJSON
const cleanedGeojson = {
  type: 'FeatureCollection',
  features: cleanedFeatures
};

// Save cleaned file
fs.writeFileSync(outputPath, JSON.stringify(cleanedGeojson, null, 2));
console.log(`\nCleaned GeoJSON saved to: ${outputPath}`);

// Analyze cleaned data
console.log('\n=== CLEANED DATA ANALYSIS ===');
const sampleCleaned = cleanedFeatures.slice(0, 2);
sampleCleaned.forEach((feature, index) => {
  console.log(`\nCleaned Feature ${index + 1}:`);
  console.log('Properties:', Object.keys(feature.properties));
  console.log('Sample values:', feature.properties);
});

// Count by ownership
const ownershipCount = {};
cleanedFeatures.forEach(feature => {
  const ownership = feature.properties.gov_pvt || 'Unknown';
  ownershipCount[ownership] = (ownershipCount[ownership] || 0) + 1;
});
console.log('\nOwnership distribution:', ownershipCount);

// Count by province
const provinceCount = {};
cleanedFeatures.forEach(feature => {
  const province = feature.properties.province || 'Unknown';
  provinceCount[province] = (provinceCount[province] || 0) + 1;
});
console.log('\nProvince distribution:', provinceCount);

// Count by category
const categoryCount = {};
cleanedFeatures.forEach(feature => {
  const category = feature.properties.category || 'Unknown';
  categoryCount[category] = (categoryCount[category] || 0) + 1;
});
console.log('\nCategory distribution:', categoryCount);

console.log('\n=== CLEANING COMPLETE ==='); 