import { LatLng } from '../types';
import { MOCK_USER_LOCATION } from '../data/pois';

/**
 * Check if geolocation is supported
 */
export const isGeolocationSupported = (): boolean => {
  return 'geolocation' in navigator;
};

/**
 * Get user's current location
 * Falls back to mock location if permission denied or unavailable
 */
export const getUserLocation = async (): Promise<{
  location: LatLng;
  isMock: boolean;
  error?: string;
}> => {
  if (!isGeolocationSupported()) {
    return {
      location: MOCK_USER_LOCATION,
      isMock: true,
      error: 'Geolocation is not supported by your browser.',
    };
  }

  return new Promise((resolve) => {
    const options: PositionOptions = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 30000,
    };

    navigator.geolocation.getCurrentPosition(
      (position) => {
        // Success - use real location
        resolve({
          location: {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          },
          isMock: false,
        });
      },
      (error) => {
        // Error - use mock location
        let errorMessage = 'Unable to get your location.';

        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location permission denied. Using approximate location.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location unavailable. Using approximate location.';
            break;
          case error.TIMEOUT:
            errorMessage = 'Location request timed out. Using approximate location.';
            break;
        }

        resolve({
          location: MOCK_USER_LOCATION,
          isMock: true,
          error: errorMessage,
        });
      },
      options
    );
  });
};

/**
 * Calculate distance between two points using Haversine formula
 * Returns distance in kilometers
 */
export const calculateDistance = (point1: LatLng, point2: LatLng): number => {
  const R = 6371; // Earth's radius in kilometers

  const lat1 = toRadians(point1.lat);
  const lat2 = toRadians(point2.lat);
  const deltaLat = toRadians(point2.lat - point1.lat);
  const deltaLng = toRadians(point2.lng - point1.lng);

  const a =
    Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLng / 2) * Math.sin(deltaLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  const distance = R * c;

  return Math.round(distance * 100) / 100; // Round to 2 decimal places
};

/**
 * Convert degrees to radians
 */
const toRadians = (degrees: number): number => {
  return degrees * (Math.PI / 180);
};
