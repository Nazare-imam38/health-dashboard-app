const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'health_dashboard',
  password: 'password123',
  port: 5432,
});

async function simpleTest() {
  try {
    console.log('🔍 Simple database test...');
    
    const client = await pool.connect();
    console.log('✅ Connected!');
    
    // Test basic query
    const result = await client.query('SELECT COUNT(*) FROM health_facilities');
    console.log('📊 Total rows:', result.rows[0].count);
    
    client.release();
    await pool.end();
    console.log('✅ Test completed!');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('Full error:', error);
  }
}

simpleTest(); 