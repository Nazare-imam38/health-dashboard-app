const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'health_dashboard',
  password: 'password123',
  port: 5432,
});

async function updateSchema() {
  try {
    console.log('Updating database schema...');
    
    // Drop existing table
    await pool.query('DROP TABLE IF EXISTS health_facilities');
    console.log('Dropped existing table');
    
    // Create new table with all columns
    const createTableQuery = `
      CREATE TABLE health_facilities (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        category VARCHAR(100),
        sub_type VARCHAR(100),
        gov_pvt VARCHAR(50),
        beds INTEGER DEFAULT 0,
        status VARCHAR(100),
        locality VARCHAR(255),
        uc VARCHAR(100),
        town VARCHAR(100),
        muza VARCHAR(100),
        tehsil VARCHAR(100),
        district VARCHAR(100),
        province VARCHAR(100),
        phone VARCHAR(50),
        mobile VARCHAR(50),
        email VARCHAR(255),
        website VARCHAR(255),
        address TEXT,
        latitude DECIMAL(10, 8),
        longitude DECIMAL(11, 8),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    
    await pool.query(createTableQuery);
    console.log('Created new table with all columns');
    
    // Create indexes
    const indexes = [
      'CREATE INDEX idx_health_facilities_province ON health_facilities(province)',
      'CREATE INDEX idx_health_facilities_district ON health_facilities(district)',
      'CREATE INDEX idx_health_facilities_category ON health_facilities(category)',
      'CREATE INDEX idx_health_facilities_gov_pvt ON health_facilities(gov_pvt)',
      'CREATE INDEX idx_health_facilities_status ON health_facilities(status)',
      'CREATE INDEX idx_health_facilities_coordinates ON health_facilities(latitude, longitude)'
    ];
    
    for (const indexQuery of indexes) {
      await pool.query(indexQuery);
    }
    console.log('Created indexes');
    
    console.log('Schema update completed successfully!');
    
  } catch (error) {
    console.error('Schema update error:', error);
  } finally {
    await pool.end();
  }
}

updateSchema(); 