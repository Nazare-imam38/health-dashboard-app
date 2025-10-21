import React, { useState, useEffect } from 'react';

const DataTest = () => {
  const [status, setStatus] = useState('Testing...');
  const [data, setData] = useState(null);

  useEffect(() => {
    const testData = async () => {
      try {
        setStatus('Fetching GeoJSON file...');
        const response = await fetch('/health_facilities.geojson');
        
        if (!response.ok) {
          setStatus(`Error: HTTP ${response.status} - ${response.statusText}`);
          return;
        }
        
        setStatus('Parsing JSON data...');
        const jsonData = await response.json();
        
        if (!jsonData.features) {
          setStatus('Error: No features found in GeoJSON');
          return;
        }
        
        setStatus(`Success! Loaded ${jsonData.features.length} facilities`);
        setData(jsonData);
        
        // Test first few facilities
        if (jsonData.features.length > 0) {
          const firstFacility = jsonData.features[0];
          console.log('First facility:', firstFacility);
        }
        
      } catch (error) {
        setStatus(`Error: ${error.message}`);
        console.error('Data test error:', error);
      }
    };

    testData();
  }, []);

  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-2">Data Loading Test</h2>
      <p className="text-sm text-gray-600">{status}</p>
      {data && (
        <div className="mt-4">
          <h3 className="font-medium">Data Summary:</h3>
          <ul className="text-sm text-gray-700 mt-2">
            <li>Total facilities: {data.features.length}</li>
            <li>Type: {data.type}</li>
            {data.features.length > 0 && (
              <li>First facility: {data.features[0].properties.name || 'Unnamed'}</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default DataTest; 