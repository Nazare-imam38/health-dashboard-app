-- Drop existing table if it exists
DROP TABLE IF EXISTS health_facilities;

-- Create updated table with all necessary columns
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
);

-- Create indexes for better performance
CREATE INDEX idx_health_facilities_province ON health_facilities(province);
CREATE INDEX idx_health_facilities_district ON health_facilities(district);
CREATE INDEX idx_health_facilities_category ON health_facilities(category);
CREATE INDEX idx_health_facilities_gov_pvt ON health_facilities(gov_pvt);
CREATE INDEX idx_health_facilities_status ON health_facilities(status);
CREATE INDEX idx_health_facilities_coordinates ON health_facilities(latitude, longitude);

-- Create a GIST index for spatial queries (if PostGIS is available)
-- CREATE INDEX idx_health_facilities_spatial ON health_facilities USING GIST (ST_SetSRID(ST_MakePoint(longitude, latitude), 4326));

COMMENT ON TABLE health_facilities IS 'Health facilities data imported from GeoJSON';
COMMENT ON COLUMN health_facilities.name IS 'Facility name';
COMMENT ON COLUMN health_facilities.category IS 'Facility category (e.g., GENERAL HOSPITALS, BASIC HEALTH UNIT)';
COMMENT ON COLUMN health_facilities.sub_type IS 'Facility sub-category (e.g., CLINIC, HOSPITAL)';
COMMENT ON COLUMN health_facilities.gov_pvt IS 'Ownership type (Government/Private)';
COMMENT ON COLUMN health_facilities.beds IS 'Number of beds available';
COMMENT ON COLUMN health_facilities.status IS 'Operational status';
COMMENT ON COLUMN health_facilities.locality IS 'Locality/Area name';
COMMENT ON COLUMN health_facilities.uc IS 'Union Council';
COMMENT ON COLUMN health_facilities.town IS 'Town name';
COMMENT ON COLUMN health_facilities.muza IS 'Muza name';
COMMENT ON COLUMN health_facilities.tehsil IS 'Tehsil name';
COMMENT ON COLUMN health_facilities.district IS 'District name';
COMMENT ON COLUMN health_facilities.province IS 'Province name';
COMMENT ON COLUMN health_facilities.phone IS 'Phone number';
COMMENT ON COLUMN health_facilities.mobile IS 'Mobile number';
COMMENT ON COLUMN health_facilities.email IS 'Email address';
COMMENT ON COLUMN health_facilities.website IS 'Website URL';
COMMENT ON COLUMN health_facilities.address IS 'Full address';
COMMENT ON COLUMN health_facilities.latitude IS 'Latitude coordinate';
COMMENT ON COLUMN health_facilities.longitude IS 'Longitude coordinate'; 