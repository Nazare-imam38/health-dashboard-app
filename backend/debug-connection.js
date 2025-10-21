const { Pool } = require('pg');

console.log('Testing PostgreSQL connection...');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'health_dashboard',
  password: 'password123',
  port: 5432,
});

pool.on('error', (err) => {
  console.error('Pool error:', err);
});

async function test() {
  try {
    console.log('Attempting connection...');
    const client = await pool.connect();
    console.log('✅ Connected successfully!');
    
    const result = await client.query('SELECT current_user, current_database()');
    console.log('User:', result.rows[0].current_user);
    console.log('Database:', result.rows[0].current_database());
    
    client.release();
    await pool.end();
  } catch (error) {
    console.error('❌ Connection failed:');
    console.error('Error code:', error.code);
    console.error('Error message:', error.message);
    console.error('Full error:', error);
  }
}

test(); 