import { useState } from 'react';
import { GuideRecommendation } from '../types';
import { formatDistance, getGoogleMapsDirectionsUrl } from '../services/poiService';
import { MapView } from './MapView';

interface GuidePanelProps {
  recommendation: GuideRecommendation;
  apiKey: string;
  locationWarning?: string;
}

export const GuidePanel: React.FC<GuidePanelProps> = ({
  recommendation,
  apiKey,
  locationWarning,
}) => {
  const [showMap, setShowMap] = useState(true);
  const { primary, alternatives, userLocation } = recommendation;

  const openInGoogleMaps = () => {
    const url = getGoogleMapsDirectionsUrl(
      userLocation,
      { lat: primary.lat, lng: primary.lng }
    );
    window.open(url, '_blank');
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-6 space-y-4">
      {/* Location Warning */}
      {locationWarning && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-sm text-yellow-800">
          ℹ️ {locationWarning}
        </div>
      )}

      {/* Primary Recommendation */}
      <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-1">
              {primary.name}
            </h2>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
                {primary.type}
              </span>
              <span className="font-medium">
                📍 {formatDistance(primary.distance)} away
              </span>
            </div>
          </div>
        </div>

        <p className="text-gray-700 text-sm leading-relaxed">
          {primary.description}
        </p>

        {/* Map Toggle */}
        <div className="space-y-3">
          <button
            onClick={() => setShowMap(!showMap)}
            className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium"
          >
            {showMap ? '📍 Hide Map' : '🗺️ Show Route on Map'}
          </button>

          {showMap && (
            <MapView
              origin={userLocation}
              destination={{ lat: primary.lat, lng: primary.lng }}
              apiKey={apiKey}
            />
          )}
        </div>

        {/* Open in Google Maps Button */}
        <button
          onClick={openInGoogleMaps}
          className="w-full px-4 py-3 bg-coach-primary text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
        >
          Open in Google Maps →
        </button>
      </div>

      {/* Alternative Recommendations */}
      {alternatives.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-800 px-2">
            Other Options Nearby
          </h3>

          {alternatives.map((poi) => (
            <div
              key={poi.id}
              className="bg-white rounded-lg shadow p-4 space-y-2"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-semibold text-gray-800">{poi.name}</h4>
                  <div className="flex items-center gap-2 text-xs text-gray-600 mt-1">
                    <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded">
                      {poi.type}
                    </span>
                    <span>📍 {formatDistance(poi.distance)} away</span>
                  </div>
                </div>
              </div>
              <p className="text-gray-600 text-sm">{poi.description}</p>
              <button
                onClick={() => {
                  const url = getGoogleMapsDirectionsUrl(
                    userLocation,
                    { lat: poi.lat, lng: poi.lng }
                  );
                  window.open(url, '_blank');
                }}
                className="text-sm text-coach-primary hover:text-blue-600 font-medium"
              >
                Get directions →
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
