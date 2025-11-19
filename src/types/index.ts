// Location types
export interface LatLng {
  lat: number;
  lng: number;
}

// POI types
export type POIType = 'viewpoint' | 'park' | 'cafe' | 'landmark';

export interface POI {
  id: string;
  name: string;
  lat: number;
  lng: number;
  type: POIType;
  description: string;
}

export interface POIWithDistance extends POI {
  distance: number; // in kilometers
}

// Buddy/Ideas types
export interface BuddyIdea {
  id: string;
  title: string;
  bullets: string[];
  tags: string[];
  createdAt: string;
}

// Intent detection types
export type IntentType = 'guide' | 'buddy' | 'unknown';

export interface DetectedIntent {
  type: IntentType;
  originalTranscript: string;
  cleanedTranscript: string;
}

// App state types
export type AppStatus = 'idle' | 'listening' | 'processing' | 'error';

export type ViewMode = 'home' | 'guide' | 'buddy' | 'ideas';

// Speech recognition types
export interface SpeechRecognitionResult {
  transcript: string;
  isFinal: boolean;
  confidence: number;
}

// Guide recommendation types
export interface GuideRecommendation {
  primary: POIWithDistance;
  alternatives: POIWithDistance[];
  userLocation: LatLng;
}
