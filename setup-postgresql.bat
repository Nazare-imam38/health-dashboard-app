@echo off
echo 🐘 PostgreSQL Setup for Health Dashboard
echo ========================================

echo.
echo 📋 Checking prerequisites...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

echo ✅ Node.js found

REM Check if PostgreSQL is installed
psql --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ PostgreSQL is not installed.
    echo.
    echo 📥 Please install PostgreSQL:
    echo 1. Go to https://www.postgresql.org/download/windows/
    echo 2. Download PostgreSQL 15 or 16
    echo 3. Run installer with password: health123
    echo 4. Run this script again
    echo.
    pause
    exit /b 1
)

echo ✅ PostgreSQL found

echo.
echo 🚀 Setting up database...

REM Test PostgreSQL connection
echo Testing PostgreSQL connection...
psql -U postgres -h localhost -c "SELECT version();" >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Cannot connect to PostgreSQL.
    echo Please check:
    echo 1. PostgreSQL service is running
    echo 2. Password is correct (health123)
    echo 3. Port 5432 is available
    pause
    exit /b 1
)

echo ✅ PostgreSQL connection successful

REM Create database
echo Creating database...
psql -U postgres -h localhost -c "CREATE DATABASE health_dashboard;" >nul 2>&1
if %errorlevel% neq 0 (
    echo ⚠️ Database might already exist, continuing...
)

REM Create table
echo Creating table...
psql -U postgres -h localhost -d health_dashboard -c "
CREATE TABLE IF NOT EXISTS health_facilities (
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
);" >nul 2>&1

REM Create indexes
echo Creating indexes...
psql -U postgres -h localhost -d health_dashboard -c "
CREATE INDEX IF NOT EXISTS idx_health_facilities_province ON health_facilities(province);
CREATE INDEX IF NOT EXISTS idx_health_facilities_district ON health_facilities(district);
CREATE INDEX IF NOT EXISTS idx_health_facilities_gov_pvt ON health_facilities(gov_pvt);
CREATE INDEX IF NOT EXISTS idx_health_facilities_sub_type ON health_facilities(sub_type);
CREATE INDEX IF NOT EXISTS idx_health_facilities_status ON health_facilities(status);
CREATE INDEX IF NOT EXISTS idx_health_facilities_location ON health_facilities(latitude, longitude);" >nul 2>&1

echo ✅ Database setup complete

echo.
echo 📦 Installing backend dependencies...
cd backend
npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install backend dependencies
    pause
    exit /b 1
)

echo ✅ Backend dependencies installed

echo.
echo 📊 Checking GeoJSON file...
if not exist "..\public\health_facilities.geojson" (
    echo ❌ GeoJSON file not found at public/health_facilities.geojson
    echo Please place your GeoJSON file in the public folder
    pause
    exit /b 1
)

echo ✅ GeoJSON file found

echo.
echo 🚀 Importing data...
node import-geojson.js
if %errorlevel% neq 0 (
    echo ❌ Import failed
    pause
    exit /b 1
)

echo.
echo 🎉 Setup complete!
echo.
echo 📋 Next steps:
echo 1. Start backend: cd backend && npm run dev
echo 2. Start frontend: npm run dev
echo 3. Open browser: http://localhost:3000
echo.
echo 🎯 Your health dashboard is ready!
pause 