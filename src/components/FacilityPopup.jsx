import React from 'react';
import { Phone, MapPin, ExternalLink, Building2, Shield } from 'lucide-react';
import { FACILITY_TYPES } from '../utils/constants';

const FacilityPopup = ({ facility, onSelect }) => {
  const { properties } = facility;
  const {
    name,
    sub_type,
    gov_pvt,
    province,
    district,
    tehsil,
    status,
    phone,
    mobile,
    address,
    latitude,
    longitude
  } = properties;

  const handleCall = (number) => {
    if (number) {
      window.open(`tel:${number}`, '_self');
    }
  };

  const handleGoogleMaps = () => {
    if (latitude && longitude) {
      const url = `https://www.google.com/maps?q=${latitude},${longitude}`;
      window.open(url, '_blank');
    }
  };

  const getStatusColor = (status) => {
    return status === 'Operational' ? 'text-green-600' : 'text-red-600';
  };

  const getOwnershipColor = (ownership) => {
    return ownership === 'Government' ? 'text-blue-600' : 'text-red-600';
  };

  return (
    <div className="facility-popup p-4 max-w-sm">
      {/* Header */}
      <div className="mb-3">
        <h3 className="text-lg font-semibold text-gray-900 mb-1">
          {name || 'Unnamed Facility'}
        </h3>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Building2 className="h-4 w-4" />
          <span>{FACILITY_TYPES[sub_type] || sub_type || 'Health Facility'}</span>
        </div>
      </div>

      {/* Type and Ownership */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-gray-500" />
          <span className={`text-sm font-medium ${getOwnershipColor(gov_pvt)}`}>
            {gov_pvt || 'Unknown'}
          </span>
        </div>
        <span className={`text-sm font-medium ${getStatusColor(status)}`}>
          {status || 'Unknown'}
        </span>
      </div>

      {/* Location */}
      <div className="mb-3 space-y-1">
        <div className="flex items-start gap-2 text-sm">
          <MapPin className="h-4 w-4 text-gray-500 mt-0.5 flex-shrink-0" />
          <div className="text-gray-700">
            {province && <div>{province}</div>}
            {district && <div>{district}</div>}
            {tehsil && <div>{tehsil}</div>}
            {address && <div className="text-gray-600 text-xs mt-1">{address}</div>}
          </div>
        </div>
      </div>

      {/* Contact Information */}
      {(phone || mobile) && (
        <div className="mb-3 space-y-2">
          {phone && (
            <button
              onClick={() => handleCall(phone)}
              className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>{phone}</span>
            </button>
          )}
          {mobile && (
            <button
              onClick={() => handleCall(mobile)}
              className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800 transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>{mobile}</span>
            </button>
          )}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-2 pt-2 border-t border-gray-200">
        <button
          onClick={handleGoogleMaps}
          className="flex-1 flex items-center justify-center gap-2 bg-primary-600 text-white text-sm py-2 px-3 rounded-lg hover:bg-primary-700 transition-colors"
        >
          <ExternalLink className="h-4 w-4" />
          <span>Directions</span>
        </button>
        <button
          onClick={() => onSelect(facility)}
          className="flex-1 flex items-center justify-center gap-2 bg-gray-100 text-gray-700 text-sm py-2 px-3 rounded-lg hover:bg-gray-200 transition-colors"
        >
          <span>Details</span>
        </button>
      </div>
    </div>
  );
};

export default FacilityPopup; 