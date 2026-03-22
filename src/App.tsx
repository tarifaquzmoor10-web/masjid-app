import { useState, useCallback } from 'react';
import type { Masjid, Screen } from './types';
import { useGeolocation } from './hooks/useGeolocation';
import SplashScreen from './components/SplashScreen';
import HomeScreen from './components/HomeScreen';
import MasjidDetail from './components/MasjidDetail';
import Footer from './components/Footer';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [selectedMasjid, setSelectedMasjid] = useState<Masjid | null>(null);
  const [transitioning, setTransitioning] = useState(false);

  const {
    location, error: locationError, loading: locationLoading,
    permissionDenied, retry: retryLocation,
  } = useGeolocation();

  const handleSplashComplete = useCallback(() => {
    setCurrentScreen('home');
  }, []);

  const handleSelectMasjid = useCallback((masjid: Masjid) => {
    setTransitioning(true);
    setTimeout(() => {
      setSelectedMasjid(masjid);
      setCurrentScreen('detail');
      setTransitioning(false);
      window.scrollTo({ top: 0 });
    }, 200);
  }, []);

  const handleBack = useCallback(() => {
    setTransitioning(true);
    setTimeout(() => {
      setCurrentScreen('home');
      setSelectedMasjid(null);
      setTransitioning(false);
    }, 200);
  }, []);

  return (
    <div
      className="relative min-h-screen max-w-lg mx-auto overflow-hidden"
      style={{
        fontFamily: "'Inter', sans-serif",
        background: '#040e08',
        opacity: transitioning ? 0 : 1,
        transform: transitioning ? 'scale(0.98)' : 'scale(1)',
        transition: 'opacity 0.2s ease, transform 0.2s ease',
      }}
    >
      {currentScreen === 'splash' && (
        <SplashScreen onComplete={handleSplashComplete} />
      )}

      {currentScreen === 'home' && (
        <HomeScreen
          location={location}
          locationError={locationError}
          locationLoading={locationLoading}
          permissionDenied={permissionDenied}
          onRetryLocation={retryLocation}
          onSelectMasjid={handleSelectMasjid}
        />
      )}

      {currentScreen === 'detail' && selectedMasjid && (
        <MasjidDetail masjid={selectedMasjid} onBack={handleBack} />
      )}

      {currentScreen !== 'splash' && <Footer />}
    </div>
  );
}
