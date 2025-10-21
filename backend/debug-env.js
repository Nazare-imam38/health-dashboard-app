require('dotenv').config();

console.log('🔍 Debugging environment variables...');
console.log('DB_USER:', process.env.DB_USER);
console.log('DB_HOST:', process.env.DB_HOST);
console.log('DB_NAME:', process.env.DB_NAME);
console.log('DB_PASSWORD:', process.env.DB_PASSWORD);
console.log('DB_PORT:', process.env.DB_PORT);

console.log('\n📋 Environment variable types:');
console.log('DB_USER type:', typeof process.env.DB_USER);
console.log('DB_PASSWORD type:', typeof process.env.DB_PASSWORD);
console.log('DB_PORT type:', typeof process.env.DB_PORT);

// Test connection with hardcoded values
const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'health_dashboard',
  password: 'password123',
  port: 5432,
});

async function testConnection() {
  try {
    console.log('\n🔍 Testing connection with hardcoded values...');
    const client = await pool.connect();
    console.log('✅ Connection successful with hardcoded values!');
    client.release();
    await pool.end();
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
  }
}

testConnection(); 