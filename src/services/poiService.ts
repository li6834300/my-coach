import { POIWithDistance, LatLng, GuideRecommendation, POIType } from '../types';
import { POIS } from '../data/pois';
import { calculateDistance } from './geolocation';

const MAX_DISTANCE_KM = 5; // Maximum distance for POI recommendations

/**
 * Find POIs near a given location
 */
export const findNearbyPOIs = (
  userLocation: LatLng,
  maxDistanceKm: number = MAX_DISTANCE_KM
): POIWithDistance[] => {
  return POIS.map((poi) => ({
    ...poi,
    distance: calculateDistance(userLocation, { lat: poi.lat, lng: poi.lng }),
  }))
    .filter((poi) => poi.distance <= maxDistanceKm)
    .sort((a, b) => a.distance - b.distance);
};

/**
 * Filter POIs by type
 */
export const filterPOIsByType = (
  pois: POIWithDistance[],
  type: POIType
): POIWithDistance[] => {
  return pois.filter((poi) => poi.type === type);
};

/**
 * Get recommendation based on user intent
 */
export const getGuideRecommendation = (
  userLocation: LatLng,
  cleanedTranscript: string
): GuideRecommendation | null => {
  const nearbyPOIs = findNearbyPOIs(userLocation);

  if (nearbyPOIs.length === 0) {
    return null;
  }

  let filteredPOIs = nearbyPOIs;

  // Check for specific type mentions in transcript
  const transcript = cleanedTranscript.toLowerCase();

  if (transcript.includes('viewpoint') || transcript.includes('view')) {
    const viewpoints = filterPOIsByType(nearbyPOIs, 'viewpoint');
    if (viewpoints.length > 0) {
      filteredPOIs = viewpoints;
    }
  } else if (transcript.includes('park')) {
    const parks = filterPOIsByType(nearbyPOIs, 'park');
    if (parks.length > 0) {
      filteredPOIs = parks;
    }
  } else if (transcript.includes('cafe') || transcript.includes('coffee')) {
    const cafes = filterPOIsByType(nearbyPOIs, 'cafe');
    if (cafes.length > 0) {
      filteredPOIs = cafes;
    }
  } else if (transcript.includes('landmark') || transcript.includes('historic')) {
    const landmarks = filterPOIsByType(nearbyPOIs, 'landmark');
    if (landmarks.length > 0) {
      filteredPOIs = landmarks;
    }
  }

  // Select primary and alternatives
  const [primary, ...alternatives] = filteredPOIs;

  return {
    primary,
    alternatives: alternatives.slice(0, 2), // Max 2 alternatives
    userLocation,
  };
};

/**
 * Format distance for display
 */
export const formatDistance = (distanceKm: number): string => {
  if (distanceKm < 1) {
    return `${Math.round(distanceKm * 1000)}m`;
  }
  return `${distanceKm.toFixed(1)}km`;
};

/**
 * Generate Google Maps URL for directions
 */
export const getGoogleMapsDirectionsUrl = (origin: LatLng, destination: LatLng): string => {
  return `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lng}&destination=${destination.lat},${destination.lng}`;
};
