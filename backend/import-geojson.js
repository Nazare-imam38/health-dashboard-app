require('dotenv').config();
const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

// Use the cleaned GeoJSON file
const geojsonPath = path.join(__dirname, '../public/health_facilities_clean.geojson');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'health_dashboard',
  password: 'postgres',
  port: 5432,
});

async function importGeoJSON() {
  try {
    console.log('Reading cleaned GeoJSON file...');
    const rawData = fs.readFileSync(geojsonPath, 'utf8');
    const geojson = JSON.parse(rawData);
    
    console.log(`Found ${geojson.features.length} features to import`);
    
    // Clear existing data
    console.log('Clearing existing data...');
    await pool.query('DELETE FROM health_facilities');
    
    // Insert features in batches
    const batchSize = 1000;
    let insertedCount = 0;
    
    for (let i = 0; i < geojson.features.length; i += batchSize) {
      const batch = geojson.features.slice(i, i + batchSize);
      
      const values = batch.map((feature, index) => {
        const props = feature.properties;
        const coords = feature.geometry.coordinates;
        
        return [
          props.name || 'Unknown',
          props.category || 'Unknown',
          props.sub_type || 'Unknown',
          props.gov_pvt || 'Unknown',
          props.beds || 0,
          props.status || 'Unknown',
          props.locality || null,
          props.uc || null,
          props.town || null,
          props.muza || null,
          props.tehsil || null,
          props.district || null,
          props.province || null,
          props.phone || null,
          props.mobile || null,
          props.email || null,
          props.website || null,
          props.address || null,
          coords[1], // latitude
          coords[0]  // longitude
        ];
      });
      
      const query = `
        INSERT INTO health_facilities (
          name, category, sub_type, gov_pvt, beds, status,
          locality, uc, town, muza, tehsil, district, province,
          phone, mobile, email, website, address, latitude, longitude
        ) VALUES ${batch.map((_, index) => `($${index * 20 + 1}, $${index * 20 + 2}, $${index * 20 + 3}, $${index * 20 + 4}, $${index * 20 + 5}, $${index * 20 + 6}, $${index * 20 + 7}, $${index * 20 + 8}, $${index * 20 + 9}, $${index * 20 + 10}, $${index * 20 + 11}, $${index * 20 + 12}, $${index * 20 + 13}, $${index * 20 + 14}, $${index * 20 + 15}, $${index * 20 + 16}, $${index * 20 + 17}, $${index * 20 + 18}, $${index * 20 + 19}, $${index * 20 + 20})`).join(', ')}
      `;
      
      const flatValues = values.flat();
      await pool.query(query, flatValues);
      
      insertedCount += batch.length;
      console.log(`Imported ${insertedCount}/${geojson.features.length} features`);
    }
    
    console.log('Import completed successfully!');
    
    // Verify the import
    const result = await pool.query('SELECT COUNT(*) FROM health_facilities');
    console.log(`Total records in database: ${result.rows[0].count}`);
    
    // Show some sample data
    const sampleResult = await pool.query('SELECT name, category, gov_pvt, province, district FROM health_facilities LIMIT 5');
    console.log('\nSample imported data:');
    sampleResult.rows.forEach(row => {
      console.log(`- ${row.name} (${row.category}, ${row.gov_pvt}) - ${row.province}, ${row.district}`);
    });
    
  } catch (error) {
    console.error('Import error:', error);
  } finally {
    await pool.end();
  }
}

importGeoJSON(); 