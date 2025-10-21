# 🏥 Pakistan Health Facilities Dashboard

A comprehensive React-based interactive dashboard for visualizing and analyzing health facilities across Pakistan. Built with modern web technologies and featuring powerful filtering, search, and mapping capabilities.

## ✨ Features

### 🗺️ Interactive Map
- **Leaflet + Mapbox Integration**: High-performance mapping with Mapbox tiles
- **Marker Clustering**: Efficient rendering of thousands of facilities
- **Color-coded Markers**: Different colors for Government vs Private facilities
- **Detailed Popups**: Complete facility information with contact details
- **Google Maps Integration**: Direct navigation to facility locations

### 🔍 Advanced Filtering
- **Province & District**: Hierarchical location filtering
- **Facility Type**: Filter by BHU, DHQ, THQ, RHC, etc.
- **Ownership**: Government vs Private facilities
- **Operational Status**: Operational vs Closed facilities
- **Bed Capacity**: Minimum bed count filtering

### 📊 Real-time Statistics
- **Total Facility Count**: Real-time updates based on filters
- **Ownership Distribution**: Pie chart showing Govt vs Private breakdown
- **Facility Types**: Bar chart of different facility categories
- **Provincial Distribution**: Geographic facility distribution
- **Top Districts**: Ranking of districts by facility count

### 🔎 Smart Search
- **Fuzzy Matching**: Search by facility name, address, or district
- **Debounced Input**: Optimized search performance
- **Real-time Results**: Instant filtering as you type

### 📱 Responsive Design
- **Mobile-First**: Optimized for all screen sizes
- **Modern UI**: Clean, professional interface with Tailwind CSS
- **Accessibility**: Keyboard navigation and screen reader support

## 🛠️ Technology Stack

- **Frontend**: React 18 with Vite
- **Mapping**: Leaflet + react-leaflet + Mapbox
- **Styling**: Tailwind CSS + Lucide React Icons
- **Charts**: Recharts for data visualization
- **Data**: GeoJSON format with health facility data

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd health-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
health-dashboard/
├── public/
│   └── health_facilities.geojson    # Health facility data
├── src/
│   ├── components/
│   │   ├── MapView.jsx             # Main map component
│   │   ├── Sidebar.jsx             # Filter controls
│   │   ├── SearchBar.jsx           # Search functionality
│   │   ├── FacilityPopup.jsx       # Marker popup content
│   │   └── StatsPanel.jsx          # Statistics and charts
│   ├── utils/
│   │   ├── constants.js            # Configuration and mappings
│   │   └── geojsonUtils.js        # Data processing utilities
│   ├── App.jsx                     # Main application component
│   ├── main.jsx                    # Application entry point
│   └── index.css                   # Global styles
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 📊 Data Format

The application expects GeoJSON data with the following structure:

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [longitude, latitude]
      },
      "properties": {
        "name": "Facility Name",
        "category": "Hospital",
        "sub_type": "DHQ",
        "gov_pvt": "Government",
        "district": "Lahore",
        "province": "Punjab",
        "tehsil": "Lahore City",
        "status": "Operational",
        "phone": "042-123456",
        "mobile": "0300-1234567",
        "address": "Mall Road, Lahore",
        "latitude": 31.5204,
        "longitude": 74.3587
      }
    }
  ]
}
```

## 🎨 Customization

### Colors and Styling
- Modify `src/utils/constants.js` to change marker colors
- Update `tailwind.config.js` for theme customization
- Edit `src/index.css` for global styles

### Map Configuration
- Update `MAP_CONFIG` in constants.js for default map settings
- Modify `MAPBOX_CONFIG` for different map styles
- Adjust clustering parameters in `MapView.jsx`

### Filter Options
- Add new filter types in `Sidebar.jsx`
- Update filter logic in `geojsonUtils.js`
- Modify chart configurations in `StatsPanel.jsx`

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

## 🔧 Configuration

### Mapbox Access Token
Update the Mapbox access token in `src/utils/constants.js`:
```javascript
export const MAPBOX_CONFIG = {
  accessToken: 'your-mapbox-access-token',
  style: 'mapbox://styles/mapbox/light-v11',
};
```

### Custom Data Source
Replace the GeoJSON file in `public/` with your own data, ensuring it follows the expected format.

## 📈 Performance Optimization

- **Marker Clustering**: Handles thousands of facilities efficiently
- **Debounced Search**: Prevents excessive API calls
- **Lazy Loading**: Components load only when needed
- **Optimized Rendering**: React.memo for expensive components

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Mapbox** for mapping services
- **Leaflet** for the mapping library
- **Recharts** for data visualization
- **Tailwind CSS** for styling
- **Lucide React** for icons

## 📞 Support

For support, please open an issue in the GitHub repository or contact the development team.

---

**Built with ❤️ for Pakistan's Healthcare System** 