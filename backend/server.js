require('dotenv').config();
const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// PostgreSQL connection using hardcoded values (since .env isn't working)
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'health_dashboard',
  password: 'postgres',
  port: 5432,
});

// API Routes
app.get('/api/facilities', async (req, res) => {
  try {
    const { province, district, category, ownership, status, search, limit = 1000, offset = 0, minBeds } = req.query;
    
    let query = `
      SELECT 
        id, name, category, sub_type, gov_pvt, beds, status,
        locality, uc, town, muza, tehsil, district, province,
        phone, mobile, email, website, address, latitude, longitude
      FROM health_facilities 
      WHERE 1=1
    `;
    const params = [];
    let paramCount = 0;

    if (province && province !== 'All') {
      paramCount++;
      query += ` AND province = $${paramCount}`;
      params.push(province);
    }

    if (district && district !== 'All Districts') {
      paramCount++;
      query += ` AND district = $${paramCount}`;
      params.push(district);
    }

    if (category && category !== 'All') {
      paramCount++;
      query += ` AND (category = $${paramCount} OR sub_type = $${paramCount})`;
      params.push(category);
    }

    if (ownership && ownership !== 'All') {
      paramCount++;
      query += ` AND gov_pvt = $${paramCount}`;
      params.push(ownership);
    }

    if (status && status !== 'All') {
      paramCount++;
      query += ` AND status = $${paramCount}`;
      params.push(status);
    }

    if (req.query.minBeds) {
      paramCount++;
      query += ` AND beds >= $${paramCount}`;
      params.push(parseInt(req.query.minBeds));
    }

    if (search) {
      paramCount++;
      query += ` AND (name ILIKE $${paramCount} OR address ILIKE $${paramCount} OR district ILIKE $${paramCount})`;
      params.push(`%${search}%`);
    }

    query += ` LIMIT $${paramCount + 1} OFFSET $${paramCount + 2}`;
    params.push(parseInt(limit), parseInt(offset));

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Database error' });
  }
});

app.get('/api/facilities/count', async (req, res) => {
  try {
    const result = await pool.query('SELECT COUNT(*) as total FROM health_facilities');
    res.json({ total: parseInt(result.rows[0].total) });
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.get('/api/stats', async (req, res) => {
  try {
    console.log('Fetching stats...');
    
    const stats = await pool.query(`
      SELECT 
        COUNT(*) as total,
        COUNT(CASE WHEN gov_pvt = 'Government' THEN 1 END) as government_count,
        COUNT(CASE WHEN gov_pvt = 'Private' THEN 1 END) as private_count,
        COUNT(CASE WHEN status = 'Operational' THEN 1 END) as operational_count
      FROM health_facilities
    `);
    
    const statusStats = await pool.query(`
      SELECT status, COUNT(*) as count 
      FROM health_facilities 
      WHERE status IS NOT NULL AND status != 'Unknown'
      GROUP BY status
    `);
    
    const ownershipStats = await pool.query(`
      SELECT gov_pvt, COUNT(*) as count 
      FROM health_facilities 
      GROUP BY gov_pvt
    `);
    
    const categoryStats = await pool.query(`
      SELECT sub_type, COUNT(*) as count 
      FROM health_facilities 
      GROUP BY sub_type 
      ORDER BY count DESC 
      LIMIT 10
    `);
    
    const provinceStats = await pool.query(`
      SELECT province, COUNT(*) as count 
      FROM health_facilities 
      GROUP BY province 
      ORDER BY count DESC
    `);
    
    const districtStats = await pool.query(`
      SELECT district, COUNT(*) as count 
      FROM health_facilities 
      GROUP BY district 
      ORDER BY count DESC 
      LIMIT 5
    `);

    const response = {
      total: parseInt(stats.rows[0].total),
      government: parseInt(stats.rows[0].government_count),
      private: parseInt(stats.rows[0].private_count),
      operational: parseInt(stats.rows[0].operational_count),
      byOwnership: Object.fromEntries(ownershipStats.rows.map(row => [row.gov_pvt, parseInt(row.count)])),
      byCategory: Object.fromEntries(categoryStats.rows.map(row => [row.sub_type, parseInt(row.count)])),
      byProvince: Object.fromEntries(provinceStats.rows.map(row => [row.province, parseInt(row.count)])),
      byStatus: Object.fromEntries(statusStats.rows.map(row => [row.status, parseInt(row.count)])),
      topDistricts: districtStats.rows.map(row => ({ district: row.district, count: parseInt(row.count) }))
    };
    
    console.log('Stats response:', response);
    res.json(response);
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ error: 'Database error', details: error.message });
  }
});

app.get('/api/provinces', async (req, res) => {
  try {
    const result = await pool.query('SELECT DISTINCT province FROM health_facilities ORDER BY province');
    res.json(result.rows.map(row => row.province));
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.get('/api/districts/:province', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT DISTINCT district FROM health_facilities WHERE province = $1 ORDER BY district',
      [req.params.province]
    );
    res.json(result.rows.map(row => row.district));
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.get('/api/categories', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT DISTINCT category FROM health_facilities WHERE category IS NOT NULL ORDER BY category'
    );
    res.json(result.rows.map(row => row.category));
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}); 