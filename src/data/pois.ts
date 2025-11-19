import { POI } from '../types';

// Static POI data for Maastricht, Netherlands
// Mock fallback location: Maastricht city center
export const MOCK_USER_LOCATION = {
  lat: 50.8514,
  lng: 5.6909,
};

export const POIS: POI[] = [
  {
    id: 'poi-1',
    name: 'Mount Saint Peter',
    lat: 50.8391,
    lng: 5.6897,
    type: 'viewpoint',
    description: 'Spectacular hilltop viewpoint overlooking the Meuse Valley. Popular spot for sunrise and sunset views. Elevation: 171m.',
  },
  {
    id: 'poi-2',
    name: 'Jekerdal Valley',
    lat: 50.8445,
    lng: 5.7123,
    type: 'viewpoint',
    description: 'Scenic valley with hiking trails along the Jeker river. Beautiful natural landscape with panoramic views.',
  },
  {
    id: 'poi-3',
    name: 'Stadspark Maastricht',
    lat: 50.8478,
    lng: 5.7045,
    type: 'park',
    description: 'Historic city park with walking paths, old trees, and peaceful atmosphere. Great for jogging and relaxation.',
  },
  {
    id: 'poi-4',
    name: 'Frontenpark',
    lat: 50.8556,
    lng: 5.6789,
    type: 'park',
    description: 'Large green park along the Maas river. Perfect for cycling and running with riverside trails.',
  },
  {
    id: 'poi-5',
    name: 'Helpoort Medieval Gate',
    lat: 50.8456,
    lng: 5.6934,
    type: 'landmark',
    description: 'The oldest surviving city gate in the Netherlands (1229). Historic landmark on popular walking routes.',
  },
  {
    id: 'poi-6',
    name: 'Markt Square Café Area',
    lat: 50.8498,
    lng: 5.6889,
    type: 'cafe',
    description: 'Central square surrounded by cafes and restaurants. Perfect rest stop after a run or bike ride.',
  },
];
