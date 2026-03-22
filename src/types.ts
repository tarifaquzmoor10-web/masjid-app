// ===== MASJID TYPES =====

/** Represents a masjid (mosque) fetched from the API */
export interface Masjid {
  id: string;
  name: string;
  address: string;
  lat: number;
  lon: number;
  distance: number; // distance from user in meters
}

/** A single visit log entry */
export interface Visit {
  masjid_id: string;
  timestamp: number; // Unix timestamp in ms
  user_id: string;
}

/** Prayer time slot definition */
export interface PrayerSlot {
  name: string;
  label: string;
  icon: string;
  startHour: number;
  endHour: number;
  dayOnly?: number; // 5 = Friday for Jummah
}

/** Popular times data for a masjid */
export interface PopularTimesData {
  masjid_id: string;
  slots: {
    name: string;
    label: string;
    icon: string;
    count: number;
    percentage: number;
    level: 'low' | 'medium' | 'high' | 'very_high';
  }[];
  totalVisits: number;
  lastUpdated: number;
}

/** User location coordinates */
export interface UserLocation {
  lat: number;
  lon: number;
  accuracy: number;
  timestamp: number;
}

/** App screen type for navigation */
export type Screen = 'splash' | 'home' | 'detail';

/** Geoapify API response types */
export interface GeoapifyFeature {
  type: string;
  properties: {
    place_id: string;
    name?: string;
    street?: string;
    housenumber?: string;
    city?: string;
    state?: string;
    country?: string;
    formatted?: string;
    lat: number;
    lon: number;
    distance?: number;
    categories?: string[];
  };
  geometry: {
    type: string;
    coordinates: [number, number];
  };
}

export interface GeoapifyResponse {
  type: string;
  features: GeoapifyFeature[];
}
