import type { PrayerSlot } from './types';

// ===== APP CONFIGURATION =====

/** Geoapify API key - FREE tier */
export const GEOAPIFY_API_KEY = '0f8b0dcc45284a3d9be6be78ca25b48c';

/** Radius to search for nearby masjids (in meters) */
export const SEARCH_RADIUS = 5000; // 5km

/** Distance threshold to log a visit (in meters) */
export const VISIT_THRESHOLD = 50; // 50 meters

/** Minimum time between visit logs for same masjid (in ms) */
export const VISIT_COOLDOWN = 30 * 60 * 1000; // 30 minutes

/** Location update interval (in ms) */
export const LOCATION_UPDATE_INTERVAL = 10000; // 10 seconds

/** Anonymous user ID storage key */
export const USER_ID_KEY = 'masjid_popular_times_user_id';

/** Visit logs storage key */
export const VISITS_KEY = 'masjid_popular_times_visits';

/** Last visit log per masjid storage key */
export const LAST_VISIT_KEY = 'masjid_popular_times_last_visit';

// ===== PRAYER TIME SLOTS =====
export const PRAYER_SLOTS: PrayerSlot[] = [
  {
    name: 'fajr',
    label: 'Fajr',
    icon: '🌙',
    startHour: 4,
    endHour: 6,
  },
  {
    name: 'dhuhr',
    label: 'Dhuhr',
    icon: '☀️',
    startHour: 12,
    endHour: 14,
  },
  {
    name: 'asr',
    label: 'Asr',
    icon: '🌤️',
    startHour: 15,
    endHour: 17,
  },
  {
    name: 'maghrib',
    label: 'Maghrib',
    icon: '🌅',
    startHour: 18,
    endHour: 19,
  },
  {
    name: 'isha',
    label: 'Isha',
    icon: '🌃',
    startHour: 20,
    endHour: 22,
  },
  {
    name: 'jummah',
    label: 'Jummah',
    icon: '🕌',
    startHour: 12,
    endHour: 14,
    dayOnly: 5, // Friday
  },
];

// ===== CROWD LEVEL THRESHOLDS =====
export const CROWD_LEVELS = {
  low: { max: 25, color: '#22c55e', label: 'Quiet' },
  medium: { max: 50, color: '#eab308', label: 'Moderate' },
  high: { max: 75, color: '#f97316', label: 'Busy' },
  very_high: { max: 100, color: '#ef4444', label: 'Very Busy' },
};

// ===== DEMO DATA =====
// Realistic demo masjids for when geolocation is unavailable
export const DEMO_MASJIDS = [
  {
    id: 'demo_1',
    name: 'Al-Noor Mosque',
    address: '123 Islamic Center Drive, Downtown',
    lat: 40.7128,
    lon: -74.0060,
    distance: 120,
  },
  {
    id: 'demo_2',
    name: 'Masjid Al-Rahman',
    address: '456 Peace Street, Midtown',
    lat: 40.7148,
    lon: -74.0080,
    distance: 350,
  },
  {
    id: 'demo_3',
    name: 'Islamic Cultural Center',
    address: '789 Unity Avenue, Uptown',
    lat: 40.7168,
    lon: -74.0100,
    distance: 780,
  },
  {
    id: 'demo_4',
    name: 'Masjid Al-Taqwa',
    address: '321 Faith Boulevard, East Side',
    lat: 40.7108,
    lon: -74.0040,
    distance: 1200,
  },
  {
    id: 'demo_5',
    name: 'Baitul Mukarram Mosque',
    address: '654 Crescent Road, West End',
    lat: 40.7188,
    lon: -74.0120,
    distance: 2100,
  },
  {
    id: 'demo_6',
    name: 'Masjid As-Salam',
    address: '987 Harmony Lane, North District',
    lat: 40.7208,
    lon: -74.0140,
    distance: 3400,
  },
];
