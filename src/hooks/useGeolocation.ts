/**
 * useGeolocation Hook
 * 
 * Handles real-time location tracking using the Web Geolocation API.
 * Equivalent to Android's FusedLocationProviderClient.
 * 
 * Features:
 * - Real-time location updates
 * - Error handling (permission denied, unavailable, timeout)
 * - Accuracy tracking
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import type { UserLocation } from '../types';

interface GeolocationState {
  location: UserLocation | null;
  error: string | null;
  loading: boolean;
  permissionDenied: boolean;
}

export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({
    location: null,
    error: null,
    loading: true,
    permissionDenied: false,
  });

  const watchIdRef = useRef<number | null>(null);

  // Start watching location
  const startTracking = useCallback(() => {
    if (!navigator.geolocation) {
      setState((prev) => ({
        ...prev,
        error: 'Geolocation is not supported by your browser',
        loading: false,
      }));
      return;
    }

    setState((prev) => ({ ...prev, loading: true, error: null }));

    // Options for high accuracy (similar to Android's priority setting)
    const options: PositionOptions = {
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 30000,
    };

    // Success callback
    const onSuccess = (position: GeolocationPosition) => {
      setState({
        location: {
          lat: position.coords.latitude,
          lon: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: position.timestamp,
        },
        error: null,
        loading: false,
        permissionDenied: false,
      });
    };

    // Error callback
    const onError = (error: GeolocationPositionError) => {
      let errorMessage = 'Unable to get location';

      switch (error.code) {
        case error.PERMISSION_DENIED:
          errorMessage = 'Location permission denied. Please enable location access.';
          setState((prev) => ({
            ...prev,
            error: errorMessage,
            loading: false,
            permissionDenied: true,
          }));
          return;
        case error.POSITION_UNAVAILABLE:
          errorMessage = 'Location information is unavailable.';
          break;
        case error.TIMEOUT:
          errorMessage = 'Location request timed out.';
          break;
      }

      setState((prev) => ({
        ...prev,
        error: errorMessage,
        loading: false,
      }));
    };

    // Watch position for continuous updates
    watchIdRef.current = navigator.geolocation.watchPosition(
      onSuccess,
      onError,
      options
    );

    // Also get current position immediately
    navigator.geolocation.getCurrentPosition(onSuccess, onError, options);
  }, []);

  // Stop watching location
  const stopTracking = useCallback(() => {
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
  }, []);

  // Retry getting location
  const retry = useCallback(() => {
    stopTracking();
    startTracking();
  }, [startTracking, stopTracking]);

  // Start tracking on mount, cleanup on unmount
  useEffect(() => {
    startTracking();
    return () => stopTracking();
  }, [startTracking, stopTracking]);

  return {
    ...state,
    retry,
    startTracking,
    stopTracking,
  };
}
