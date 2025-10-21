import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { MAP_CONFIG, MAP_TILES } from '../utils/constants';
import { createMarkerIcon } from '../utils/geojsonUtils';
import MapToggle from './MapToggle';

// Fix for default markers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Marker Group Component
const MarkerGroup = ({ facilities, onFacilitySelect, selectedFacility }) => {
  const map = useMap();
  const markerGroupRef = useRef(null);

  useEffect(() => {
    if (!markerGroupRef.current) {
      markerGroupRef.current = L.layerGroup();
      map.addLayer(markerGroupRef.current);
    }

    // Clear existing markers
    markerGroupRef.current.clearLayers();

    // Add new markers in batches for better performance
    const batchSize = 500;
    const addMarkersInBatches = async () => {
      for (let i = 0; i < facilities.length; i += batchSize) {
        const batch = facilities.slice(i, i + batchSize);
        
        batch.forEach((facility, batchIndex) => {
          const { latitude, longitude } = facility;
          
          if (latitude && longitude && !isNaN(latitude) && !isNaN(longitude)) {
            const marker = L.marker([latitude, longitude], {
              icon: createMarkerIcon(facility),
              title: facility.name || 'Health Facility'
            });
            
            // Log every 1000th marker for debugging
            if ((i + batchIndex) % 1000 === 0) {
              console.log(`Created marker ${i + batchIndex} for ${facility.name}`);
            }

            // Create popup content with facility info
            const popupContent = `
              <div class="facility-popup p-4 max-w-sm">
                <h3 class="text-lg font-semibold text-gray-900 mb-2">${facility.name || 'Unnamed Facility'}</h3>
                <div class="text-sm text-gray-600 mb-2">
                  <strong>Type:</strong> ${facility.category || 'Unknown'} - ${facility.sub_type || 'Unknown'}<br>
                  <strong>Ownership:</strong> ${facility.gov_pvt || 'Unknown'}<br>
                  <strong>Location:</strong> ${facility.province || ''}, ${facility.district || ''}<br>
                  ${facility.tehsil ? `<strong>Tehsil:</strong> ${facility.tehsil}<br>` : ''}
                  ${facility.locality ? `<strong>Locality:</strong> ${facility.locality}<br>` : ''}
                  ${facility.beds > 0 ? `<strong>Beds:</strong> ${facility.beds}<br>` : ''}
                  ${facility.status && facility.status !== 'Unknown' ? `<strong>Status:</strong> ${facility.status}<br>` : ''}
                </div>
                ${facility.phone && facility.phone !== 'N/A' ? `<div class="text-sm text-blue-600 mb-1">📞 ${facility.phone}</div>` : ''}
                ${facility.mobile && facility.mobile !== 'N/A' ? `<div class="text-sm text-blue-600 mb-1">📱 ${facility.mobile}</div>` : ''}
                ${facility.email && facility.email !== 'N/A' ? `<div class="text-sm text-blue-600 mb-1">📧 ${facility.email}</div>` : ''}
                ${facility.website && facility.website !== 'N/A' ? `<div class="text-sm text-blue-600 mb-1">🌐 <a href="${facility.website}" target="_blank" class="text-blue-600 hover:underline">Visit Website</a></div>` : ''}
                ${facility.address && facility.address !== 'N/A' ? `<div class="text-sm text-gray-600 mb-2"><strong>Address:</strong> ${facility.address}</div>` : ''}
                <div class="mt-3 space-y-2">
                  <button onclick="window.open('https://www.google.com/maps?q=${facility.latitude},${facility.longitude}', '_blank')" 
                          class="w-full bg-blue-600 text-white text-sm py-1 px-3 rounded hover:bg-blue-700 transition-colors">
                    🗺️ Open in Google Maps
                  </button>
                  ${(facility.phone && facility.phone !== 'N/A') || (facility.mobile && facility.mobile !== 'N/A') ? 
                    `<button onclick="window.location.href='tel:${facility.phone || facility.mobile}'" 
                             class="w-full bg-green-600 text-white text-sm py-1 px-3 rounded hover:bg-green-700 transition-colors">
                      📞 Call Now
                    </button>` : ''
                  }
                </div>
              </div>
            `;

            marker.bindPopup(popupContent, {
              maxWidth: 300,
              className: 'facility-popup-container'
            });

            // Highlight selected facility
            if (selectedFacility && selectedFacility.name === facility.name) {
              marker.setZIndexOffset(1000);
              marker.openPopup();
            }

            markerGroupRef.current.addLayer(marker);
          }
        });
        
        // Add a small delay between batches to prevent UI blocking
        await new Promise(resolve => setTimeout(resolve, 10));
      }
    };

    addMarkersInBatches();

    return () => {
      if (markerGroupRef.current) {
        map.removeLayer(markerGroupRef.current);
        markerGroupRef.current = null;
      }
    };
  }, [facilities, map, onFacilitySelect, selectedFacility]);

  return null;
};

const MapView = ({ facilities, selectedFacility, onFacilitySelect, mapType, onMapTypeChange }) => {
  console.log('MapView rendering with', facilities.length, 'facilities');
  
  const currentTile = MAP_TILES[mapType];
  
  return (
    <div className="h-full w-full min-h-[600px] relative">
      <MapContainer
        center={MAP_CONFIG.center}
        zoom={MAP_CONFIG.zoom}
        minZoom={MAP_CONFIG.minZoom}
        maxZoom={MAP_CONFIG.maxZoom}
        className="h-full w-full"
        zoomControl={true}
        attributionControl={true}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          url={currentTile.url}
          attribution={currentTile.attribution}
        />
        
        <MarkerGroup
          facilities={facilities}
          onFacilitySelect={onFacilitySelect}
          selectedFacility={selectedFacility}
        />
      </MapContainer>
      
      {/* Map Toggle Button */}
      <MapToggle 
        mapType={mapType} 
        onMapTypeChange={onMapTypeChange} 
      />
    </div>
  );
};

export default MapView; 