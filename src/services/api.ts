/**
 * API Service - Handles all data fetching and visit logging
 * 
 * Uses Geoapify Places API (FREE) for masjid data
 * Uses localStorage as a simulated backend for visit tracking
 * In production, this would connect to a Node.js/Express or Firebase backend
 */

import type { Masjid, Visit, PopularTimesData, GeoapifyResponse } from '../types';
import {
  GEOAPIFY_API_KEY,
  SEARCH_RADIUS,
  VISIT_COOLDOWN,
  VISITS_KEY,
  LAST_VISIT_KEY,
  USER_ID_KEY,
  PRAYER_SLOTS,
  DEMO_MASJIDS,
} from '../constants';

// ===== USER ID MANAGEMENT =====

/** Generate or retrieve anonymous user ID (UUID v4 format) */
export function getUserId(): string {
  let userId = localStorage.getItem(USER_ID_KEY);
  if (!userId) {
    // Generate UUID v4
    userId = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
    localStorage.setItem(USER_ID_KEY, userId);
  }
  return userId;
}

// ===== DISTANCE CALCULATION =====

/** Calculate distance between two coordinates using Haversine formula */
export function calculateDistance(
  lat1: number, lon1: number,
  lat2: number, lon2: number
): number {
  const R = 6371000; // Earth's radius in meters
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// ===== MASJID FETCHING =====

/** Fetch nearby masjids from Geoapify Places API */
export async function fetchNearbyMasjids(
  lat: number,
  lon: number
): Promise<Masjid[]> {
  try {
    const url = `https://api.geoapify.com/v2/places?categories=religion.place_of_worship.mosque&filter=circle:${lon},${lat},${SEARCH_RADIUS}&bias=proximity:${lon},${lat}&limit=20&apiKey=${GEOAPIFY_API_KEY}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Geoapify API error: ${response.status}`);
    }

    const data: GeoapifyResponse = await response.json();

    // Transform Geoapify response to our Masjid type
    const masjids: Masjid[] = data.features
      .map((feature) => {
        const props = feature.properties;
        const distance = calculateDistance(lat, lon, props.lat, props.lon);

        return {
          id: props.place_id || `masjid_${props.lat}_${props.lon}`,
          name: props.name || 'Unknown Mosque',
          address: props.formatted || buildAddress(props),
          lat: props.lat,
          lon: props.lon,
          distance: Math.round(distance),
        };
      })
      .filter((m) => m.name !== 'Unknown Mosque') // Filter out unnamed
      .sort((a, b) => a.distance - b.distance); // Sort by distance

    return masjids;
  } catch (error) {
    console.error('Failed to fetch masjids:', error);
    // Return demo data as fallback
    return DEMO_MASJIDS;
  }
}

/** Build address string from individual components */
function buildAddress(props: any): string {
  const parts = [
    props.housenumber,
    props.street,
    props.city,
    props.state,
  ].filter(Boolean);
  return parts.join(', ') || 'Address not available';
}

// ===== VISIT LOGGING =====

/** Log a visit to a masjid (simulated backend) */
export function logVisit(masjidId: string): boolean {
  const userId = getUserId();
  const now = Date.now();

  // Check cooldown - prevent duplicate logs within 30 minutes
  const lastVisits: Record<string, number> = JSON.parse(
    localStorage.getItem(LAST_VISIT_KEY) || '{}'
  );

  const lastVisitTime = lastVisits[masjidId] || 0;
  if (now - lastVisitTime < VISIT_COOLDOWN) {
    console.log('Visit cooldown active, skipping log');
    return false;
  }

  // Create visit entry
  const visit: Visit = {
    masjid_id: masjidId,
    timestamp: now,
    user_id: userId,
  };

  // Store visit
  const visits: Visit[] = JSON.parse(localStorage.getItem(VISITS_KEY) || '[]');
  visits.push(visit);

  // Keep only last 30 days of data
  const thirtyDaysAgo = now - 30 * 24 * 60 * 60 * 1000;
  const filteredVisits = visits.filter((v) => v.timestamp > thirtyDaysAgo);

  localStorage.setItem(VISITS_KEY, JSON.stringify(filteredVisits));

  // Update last visit time
  lastVisits[masjidId] = now;
  localStorage.setItem(LAST_VISIT_KEY, JSON.stringify(lastVisits));

  console.log('Visit logged successfully:', visit);
  return true;
}

// ===== POPULAR TIMES CALCULATION =====

/** Get popular times data for a specific masjid */
export function getPopularTimes(masjidId: string): PopularTimesData {
  const visits: Visit[] = JSON.parse(localStorage.getItem(VISITS_KEY) || '[]');

  // Filter visits for this masjid
  const masjidVisits = visits.filter((v) => v.masjid_id === masjidId);

  // Group visits into prayer slots
  const slotCounts: Record<string, number> = {};
  PRAYER_SLOTS.forEach((slot) => {
    slotCounts[slot.name] = 0;
  });

  masjidVisits.forEach((visit) => {
    const date = new Date(visit.timestamp);
    const hour = date.getHours();
    const day = date.getDay(); // 0=Sunday, 5=Friday

    PRAYER_SLOTS.forEach((slot) => {
      if (hour >= slot.startHour && hour < slot.endHour) {
        // Special case for Jummah - only count Friday visits
        if (slot.name === 'jummah') {
          if (day === 5) {
            slotCounts[slot.name]++;
          }
        } else if (slot.name === 'dhuhr' && day === 5) {
          // On Fridays, Dhuhr counts go to Jummah instead
          slotCounts['jummah']++;
        } else {
          slotCounts[slot.name]++;
        }
      }
    });
  });

  // Find max count for percentage calculation
  const maxCount = Math.max(...Object.values(slotCounts), 1);

  // Generate demo data if no real visits exist
  const hasRealData = masjidVisits.length > 0;

  // Build slot data
  const slots = PRAYER_SLOTS.map((slot) => {
    let count = slotCounts[slot.name];
    let percentage: number;

    if (!hasRealData) {
      // Generate realistic demo percentages
      const demoPercentages: Record<string, number> = {
        fajr: 25 + Math.floor(Math.random() * 30),
        dhuhr: 40 + Math.floor(Math.random() * 35),
        asr: 35 + Math.floor(Math.random() * 30),
        maghrib: 55 + Math.floor(Math.random() * 35),
        isha: 45 + Math.floor(Math.random() * 30),
        jummah: 75 + Math.floor(Math.random() * 25),
      };
      percentage = demoPercentages[slot.name] || 50;
      count = Math.floor(percentage / 10);
    } else {
      percentage = Math.round((count / maxCount) * 100);
    }

    // Determine crowd level
    let level: 'low' | 'medium' | 'high' | 'very_high';
    if (percentage <= 25) level = 'low';
    else if (percentage <= 50) level = 'medium';
    else if (percentage <= 75) level = 'high';
    else level = 'very_high';

    return {
      name: slot.name,
      label: slot.label,
      icon: slot.icon,
      count,
      percentage,
      level,
    };
  });

  return {
    masjid_id: masjidId,
    slots,
    totalVisits: hasRealData ? masjidVisits.length : slots.reduce((a, s) => a + s.count, 0),
    lastUpdated: Date.now(),
  };
}

// ===== FORMAT HELPERS =====

/** Format distance for display */
export function formatDistance(meters: number): string {
  if (meters < 1000) {
    return `${meters}m`;
  }
  return `${(meters / 1000).toFixed(1)}km`;
}

/** Get time ago string */
export function timeAgo(timestamp: number): string {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return 'Just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}
