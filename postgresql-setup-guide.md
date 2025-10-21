# 🐘 **POSTGRESQL SETUP GUIDE - Health Dashboard**

## **📋 PREREQUISITES**

- Windows 10/11
- Node.js installed
- Git (optional)

---

## **STEP 1: Install PostgreSQL**

### **Option A: Download from Official Website**
1. Go to https://www.postgresql.org/download/windows/
2. Download PostgreSQL 15 or 16 for Windows
3. Run the installer
4. **Important Settings:**
   - Password: `health123` (remember this!)
   - Port: `5432` (default)
   - Locale: `Default locale`

### **Option B: Using Chocolatey (if installed)**
```bash
choco install postgresql15
```

### **Option C: Using Docker**
```bash
docker run --name postgres-health -e POSTGRES_PASSWORD=health123 -e POSTGRES_DB=health_dashboard -p 5432:5432 -d postgres:15
```

---

## **STEP 2: Verify PostgreSQL Installation**

1. **Open Command Prompt as Administrator**
2. **Test connection:**
```bash
psql -U postgres -h localhost
# Enter password: health123
```

3. **If successful, you'll see:**
```
psql (15.x)
Type "help" for help.
postgres=#
```

4. **Exit psql:**
```sql
\q
```

---

## **STEP 3: Create Database and Tables**

### **3.1 Create Database**
```bash
psql -U postgres -h localhost
# Enter password: health123
```

```sql
-- Create database
CREATE DATABASE health_dashboard;

-- Connect to the database
\c health_dashboard;

-- Create health_facilities table
CREATE TABLE health_facilities (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255),
    category VARCHAR(100),
    sub_type VARCHAR(100),
    gov_pvt VARCHAR(50),
    district VARCHAR(100),
    province VARCHAR(100),
    tehsil VARCHAR(100),
    uc VARCHAR(100),
    status VARCHAR(50),
    phone VARCHAR(50),
    mobile VARCHAR(50),
    address TEXT,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    beds INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_health_facilities_province ON health_facilities(province);
CREATE INDEX idx_health_facilities_district ON health_facilities(district);
CREATE INDEX idx_health_facilities_gov_pvt ON health_facilities(gov_pvt);
CREATE INDEX idx_health_facilities_sub_type ON health_facilities(sub_type);
CREATE INDEX idx_health_facilities_status ON health_facilities(status);
CREATE INDEX idx_health_facilities_location ON health_facilities(latitude, longitude);

-- Exit psql
\q
```

---

## **STEP 4: Set Up Backend**

### **4.1 Install Backend Dependencies**
```bash
cd backend
npm install
```

### **4.2 Update Database Connection**
Edit `backend/server.js` and update the password:

```javascript
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'health_dashboard',
  password: 'health123', // Change this to your password
  port: 5432,
});
```

### **4.3 Create Import Script**
Create `backend/import-geojson.js`:

```javascript
const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'health_dashboard',
  password: 'health123',
  port: 5432,
});

async function importGeoJSON() {
  try {
    console.log('🚀 Starting GeoJSON import...');
    
    const geojsonPath = path.join(__dirname, '../public/health_facilities.geojson');
    const geojsonData = JSON.parse(fs.readFileSync(geojsonPath, 'utf8'));
    
    console.log(`📊 Found ${geojsonData.features.length} facilities to import`);
    
    // Clear existing data
    await pool.query('DELETE FROM health_facilities');
    
    // Import facilities
    for (const feature of geojsonData.features) {
      const props = feature.properties;
      const coords = feature.geometry.coordinates;
      
      await pool.query(`
        INSERT INTO health_facilities (
          name, category, sub_type, gov_pvt, district, province, 
          tehsil, uc, status, phone, mobile, address, 
          latitude, longitude, beds
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
      `, [
        props.name || 'Unnamed Facility',
        props.category || null,
        props.sub_type || null,
        props.gov_pvt || null,
        props.district || null,
        props.province || null,
        props.tehsil || null,
        props.uc || null,
        props.status || null,
        props.phone || null,
        props.mobile || null,
        props.address || null,
        coords[1] || null,
        coords[0] || null,
        props.beds ? parseInt(props.beds) : null
      ]);
    }
    
    console.log('✅ Import completed successfully!');
    
  } catch (error) {
    console.error('❌ Import failed:', error);
  } finally {
    await pool.end();
  }
}

importGeoJSON();
```

---

## **STEP 5: Import Your GeoJSON Data**

### **5.1 Run Import Script**
```bash
cd backend
node import-geojson.js
```

### **5.2 Verify Import**
```bash
psql -U postgres -d health_dashboard
# Enter password: health123
```

```sql
-- Check total count
SELECT COUNT(*) FROM health_facilities;

-- Check sample data
SELECT name, district, province FROM health_facilities LIMIT 5;

-- Check provinces
SELECT DISTINCT province FROM health_facilities ORDER BY province;

-- Exit
\q
```

---

## **STEP 6: Start Backend Server**

```bash
cd backend
npm run dev
```

**Expected output:**
```
Server running on port 5000
```

---

## **STEP 7: Update Frontend to Use Real API**

### **7.1 Update API Service**
Edit `src/services/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';

export const apiService = {
  // Get facilities with filters
  async getFacilities(filters = {}, search = '', limit = 1000, offset = 0) {
    const params = new URLSearchParams();
    
    if (filters.province) params.append('province', filters.province);
    if (filters.district) params.append('district', filters.district);
    if (filters.category) params.append('category', filters.category);
    if (filters.ownership) params.append('ownership', filters.ownership);
    if (filters.status) params.append('status', filters.status);
    if (search) params.append('search', search);
    if (limit) params.append('limit', limit);
    if (offset) params.append('offset', offset);

    const response = await fetch(`${API_BASE_URL}/facilities?${params}`);
    if (!response.ok) throw new Error('Failed to fetch facilities');
    return response.json();
  },

  // Get total count
  async getFacilitiesCount() {
    const response = await fetch(`${API_BASE_URL}/facilities/count`);
    if (!response.ok) throw new Error('Failed to fetch count');
    return response.json();
  },

  // Get statistics
  async getStats() {
    const response = await fetch(`${API_BASE_URL}/stats`);
    if (!response.ok) throw new Error('Failed to fetch stats');
    return response.json();
  },

  // Get provinces
  async getProvinces() {
    const response = await fetch(`${API_BASE_URL}/provinces`);
    if (!response.ok) throw new Error('Failed to fetch provinces');
    return response.json();
  },

  // Get districts for a province
  async getDistricts(province) {
    const response = await fetch(`${API_BASE_URL}/districts/${encodeURIComponent(province)}`);
    if (!response.ok) throw new Error('Failed to fetch districts');
    return response.json();
  }
};
```

### **7.2 Start Frontend**
```bash
npm run dev
```

---

## **STEP 8: Test the Application**

1. **Open browser:** http://localhost:3000
2. **Test features:**
   - ✅ Map loads with real facilities
   - ✅ Filters work (Province, District, Type, Ownership)
   - ✅ Search functionality
   - ✅ Statistics panel
   - ✅ Marker popups with facility details

---

## **🔧 TROUBLESHOOTING**

### **Common Issues:**

**1. Connection Refused**
```bash
# Check if PostgreSQL is running
services.msc
# Look for "postgresql-x64-15" service
# Start if stopped
```

**2. Password Authentication Failed**
```bash
# Reset password
psql -U postgres
ALTER USER postgres PASSWORD 'health123';
```

**3. Database Not Found**
```sql
-- Create database
CREATE DATABASE health_dashboard;
```

**4. Import Script Fails**
```bash
# Check file path
ls public/health_facilities.geojson

# Check file size
dir public\health_facilities.geojson
```

**5. Backend Server Won't Start**
```bash
# Check if port 5000 is free
netstat -ano | findstr :5000

# Kill process if needed
taskkill /PID <process_id> /F
```

---

## **📊 VERIFICATION COMMANDS**

### **Check Database:**
```sql
-- Connect to database
psql -U postgres -d health_dashboard

-- Check table structure
\d health_facilities

-- Check data
SELECT COUNT(*) FROM health_facilities;
SELECT DISTINCT province FROM health_facilities;

-- Check indexes
\di health_facilities*
```

### **Test API Endpoints:**
```bash
# Test facilities endpoint
curl http://localhost:5000/api/facilities

# Test stats endpoint
curl http://localhost:5000/api/stats

# Test provinces endpoint
curl http://localhost:5000/api/provinces
```

---

## **🚀 PERFORMANCE OPTIMIZATION**

### **For Large Datasets:**

1. **Add More Indexes:**
```sql
CREATE INDEX idx_health_facilities_name ON health_facilities USING gin(to_tsvector('english', name));
CREATE INDEX idx_health_facilities_address ON health_facilities USING gin(to_tsvector('english', address));
```

2. **Partition by Province:**
```sql
-- For very large datasets
CREATE TABLE health_facilities_punjab PARTITION OF health_facilities
FOR VALUES IN ('Punjab');
```

3. **Add Caching:**
```bash
npm install redis
# Add Redis caching to backend
```

---

## **✅ SUCCESS CHECKLIST**

- [ ] PostgreSQL installed and running
- [ ] Database `health_dashboard` created
- [ ] Table `health_facilities` created with indexes
- [ ] GeoJSON data imported successfully
- [ ] Backend server running on port 5000
- [ ] Frontend updated to use real API
- [ ] All features working (map, filters, search, stats)
- [ ] Performance acceptable (< 2 seconds load time)

---

## **🎯 NEXT STEPS**

1. **Production Deployment:**
   - Use AWS RDS PostgreSQL
   - Deploy backend to AWS/Heroku
   - Use environment variables for secrets

2. **Advanced Features:**
   - Add user authentication
   - Implement facility reviews/ratings
   - Add real-time updates
   - Mobile app development

3. **Data Management:**
   - Set up automated backups
   - Create data update procedures
   - Add data validation rules

**Your health dashboard is now ready with a robust PostgreSQL backend! 🎉** 