const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'health_dashboard',
  password: 'postgres',
  port: 5432,
});

async function testConnection() {
  try {
    const result = await pool.query('SELECT current_database(), current_user');
    console.log('✅ Database connection successful!');
    console.log('Connected to:', result.rows[0].current_database);
    console.log('User:', result.rows[0].current_user);
    
    // Test if health_facilities table exists
    const tableCheck = await pool.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_schema = 'public' 
        AND table_name = 'health_facilities'
      );
    `);
    
    if (tableCheck.rows[0].exists) {
      const count = await pool.query('SELECT COUNT(*) FROM health_facilities');
      console.log('📊 Health facilities table exists with', count.rows[0].count, 'records');
    } else {
      console.log('⚠️  Health facilities table does not exist yet');
    }
    
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
  } finally {
    await pool.end();
  }
}

testConnection();
