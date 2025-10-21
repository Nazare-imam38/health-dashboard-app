require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

async function testDatabase() {
  try {
    console.log('🔍 Testing database connection...');
    
    // Test connection
    const client = await pool.connect();
    console.log('✅ Database connected successfully!');
    
    // Check if table exists
    const tableCheck = await client.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_name = 'health_facilities'
      );
    `);
    
    if (tableCheck.rows[0].exists) {
      console.log('✅ Table health_facilities exists');
      
      // Check row count
      const countResult = await client.query('SELECT COUNT(*) FROM health_facilities');
      console.log(`📊 Total facilities: ${countResult.rows[0].count}`);
      
      // Check sample data
      const sampleResult = await client.query('SELECT name, district, province FROM health_facilities LIMIT 3');
      console.log('📋 Sample data:');
      sampleResult.rows.forEach((row, i) => {
        console.log(`${i + 1}. ${row.name} - ${row.district}, ${row.province}`);
      });
      
    } else {
      console.log('❌ Table health_facilities does not exist');
    }
    
    client.release();
    await pool.end();
    
  } catch (error) {
    console.error('❌ Database error:');
    console.error('Error code:', error.code);
    console.error('Error message:', error.message);
    console.error('Full error:', error);
  }
}

testDatabase(); 