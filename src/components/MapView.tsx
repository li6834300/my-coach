import { useEffect, useRef, useState } from 'react';
import { LatLng } from '../types';
import { calculateDistance } from '../services/geolocation';

interface MapViewProps {
  origin: LatLng;
  destination: LatLng;
  apiKey: string;
}

// Mock Map Component - shows visual representation without API key
const MockMapView: React.FC<{ origin: LatLng; destination: LatLng }> = ({ origin, destination }) => {
  const distance = calculateDistance(origin, destination);

  return (
    <div className="w-full h-64 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg overflow-hidden shadow-md relative">
      {/* Mock Map Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="w-full h-full" style={{
          backgroundImage: `repeating-linear-gradient(0deg, #ddd 0px, #ddd 1px, transparent 1px, transparent 40px),
                           repeating-linear-gradient(90deg, #ddd 0px, #ddd 1px, transparent 1px, transparent 40px)`
        }} />
      </div>

      {/* Route Line */}
      <svg className="absolute inset-0 w-full h-full">
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#10B981" />
          </marker>
        </defs>
        <path
          d="M 80 200 Q 200 100, 320 80"
          stroke="#10B981"
          strokeWidth="4"
          fill="none"
          strokeDasharray="5,5"
          markerEnd="url(#arrowhead)"
        />
      </svg>

      {/* Origin Marker (Your Location) */}
      <div className="absolute" style={{ left: '60px', top: '180px' }}>
        <div className="relative">
          <div className="w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-lg" />
          <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
            <div className="bg-white px-2 py-1 rounded shadow text-xs font-medium">
              📍 You
            </div>
          </div>
        </div>
      </div>

      {/* Destination Marker (POI) */}
      <div className="absolute" style={{ left: '300px', top: '60px' }}>
        <div className="relative">
          <div className="w-8 h-8 bg-red-500 rounded-full border-4 border-white shadow-lg" />
          <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
            <div className="bg-white px-2 py-1 rounded shadow text-xs font-medium">
              🎯 Destination
            </div>
          </div>
        </div>
      </div>

      {/* Info Banner */}
      <div className="absolute top-4 left-4 right-4 bg-white/90 backdrop-blur rounded-lg p-3 shadow-lg">
        <div className="text-xs font-medium text-gray-700 mb-1">
          📏 Walking Route Preview
        </div>
        <div className="text-xs text-gray-600">
          Distance: ~{distance} km • This is a demo visualization
        </div>
      </div>

      {/* Demo Notice */}
      <div className="absolute bottom-4 left-4 right-4 bg-yellow-50/90 backdrop-blur border border-yellow-200 rounded-lg p-2">
        <div className="text-xs text-yellow-800">
          💡 <strong>Demo Mode:</strong> Add a Google Maps API key to .env for interactive map
        </div>
      </div>
    </div>
  );
};

export const MapView: React.FC<MapViewProps> = ({ origin, destination, apiKey }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Use mock map if no API key
  if (!apiKey || apiKey === 'your_google_maps_api_key_here') {
    return <MockMapView origin={origin} destination={destination} />;
  }

  useEffect(() => {

    // Load Google Maps script
    const loadGoogleMaps = () => {
      if (window.google && window.google.maps) {
        initializeMap();
        return;
      }

      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
      script.async = true;
      script.defer = true;
      script.onload = () => {
        initializeMap();
      };
      script.onerror = () => {
        setError('Failed to load Google Maps. Please check your API key and internet connection.');
        setIsLoading(false);
      };
      document.head.appendChild(script);
    };

    const initializeMap = () => {
      if (!mapRef.current) return;

      try {
        // Create map centered between origin and destination
        const center = {
          lat: (origin.lat + destination.lat) / 2,
          lng: (origin.lng + destination.lng) / 2,
        };

        const map = new google.maps.Map(mapRef.current, {
          zoom: 13,
          center,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: true,
        });

        // Add origin marker (user location - blue)
        new google.maps.Marker({
          position: origin,
          map,
          title: 'Your Location',
          icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 8,
            fillColor: '#3B82F6',
            fillOpacity: 1,
            strokeColor: '#ffffff',
            strokeWeight: 2,
          },
        });

        // Add destination marker (POI - red)
        new google.maps.Marker({
          position: destination,
          map,
          title: 'Destination',
          icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 10,
            fillColor: '#EF4444',
            fillOpacity: 1,
            strokeColor: '#ffffff',
            strokeWeight: 2,
          },
        });

        // Draw route using DirectionsService
        const directionsService = new google.maps.DirectionsService();
        const directionsRenderer = new google.maps.DirectionsRenderer({
          map,
          suppressMarkers: true, // We already have custom markers
          polylineOptions: {
            strokeColor: '#10B981',
            strokeWeight: 4,
            strokeOpacity: 0.8,
          },
        });

        directionsService.route(
          {
            origin,
            destination,
            travelMode: google.maps.TravelMode.WALKING,
          },
          (result, status) => {
            if (status === 'OK' && result) {
              directionsRenderer.setDirections(result);
              setIsLoading(false);
            } else {
              console.error('Directions request failed:', status);
              // Still show map with markers even if directions fail
              setIsLoading(false);
            }
          }
        );
      } catch (err) {
        console.error('Error initializing map:', err);
        setError('Failed to initialize map. Please try again.');
        setIsLoading(false);
      }
    };

    loadGoogleMaps();
  }, [origin, destination, apiKey]);

  if (error) {
    return (
      <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center p-4">
        <div className="text-center">
          <div className="text-red-500 text-sm mb-2">⚠️ Map unavailable</div>
          <div className="text-xs text-gray-600">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-64 rounded-lg overflow-hidden shadow-md">
      {isLoading && (
        <div className="absolute inset-0 bg-gray-100 flex items-center justify-center z-10">
          <div className="text-gray-600 text-sm">Loading map...</div>
        </div>
      )}
      <div ref={mapRef} className="w-full h-full" />
    </div>
  );
};
