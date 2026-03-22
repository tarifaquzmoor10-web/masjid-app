import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Masjid, UserLocation } from '../types';
import { fetchNearbyMasjids, logVisit } from '../services/api';
import { VISIT_THRESHOLD, DEMO_MASJIDS } from '../constants';
import MasjidCard from './MasjidCard';
import ShimmerCard from './ShimmerCard';

interface HomeScreenProps {
  location: UserLocation | null;
  locationError: string | null;
  locationLoading: boolean;
  permissionDenied: boolean;
  onRetryLocation: () => void;
  onSelectMasjid: (masjid: Masjid) => void;
}

export default function HomeScreen({
  location, locationError, locationLoading, permissionDenied,
  onRetryLocation, onSelectMasjid,
}: HomeScreenProps) {
  const [masjids, setMasjids] = useState<Masjid[]>(DEMO_MASJIDS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [visitLogged, setVisitLogged] = useState<string | null>(null);

  // Floating particles
  const particles = useMemo(() =>
    Array.from({ length: 12 }, (_, i) => ({
      id: i,
      size: Math.random() * 3 + 1.5,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: Math.random() * 10 + 8,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.12 + 0.03,
      color: i % 2 === 0 ? 'rgba(212,168,67,0.5)' : 'rgba(74,222,128,0.3)',
    })), []);

  const fetchMasjids = useCallback(async () => {
    if (!location) { setMasjids(DEMO_MASJIDS); setLoading(false); return; }
    try {
      setError(null);
      const result = await fetchNearbyMasjids(location.lat, location.lon);
      setMasjids(result.length > 0 ? result : DEMO_MASJIDS);
    } catch {
      setError('Failed to fetch nearby masjids');
      setMasjids(DEMO_MASJIDS);
    } finally { setLoading(false); setRefreshing(false); }
  }, [location]);

  useEffect(() => { fetchMasjids(); }, [fetchMasjids]);

  useEffect(() => {
    if (!location || masjids.length === 0) return;
    masjids.forEach((m) => {
      if (m.distance <= VISIT_THRESHOLD) {
        const logged = logVisit(m.id);
        if (logged) { setVisitLogged(m.name); setTimeout(() => setVisitLogged(null), 3000); }
      }
    });
  }, [location, masjids]);

  const handleRefresh = async () => {
    setRefreshing(true);
    onRetryLocation();
    await fetchMasjids();
  };

  // Greeting based on time
  const greeting = useMemo(() => {
    const h = new Date().getHours();
    if (h < 6) return { text: 'Fajr Time 🌙', sub: 'Rise & pray' };
    if (h < 12) return { text: 'Good Morning ☀️', sub: 'Start with blessings' };
    if (h < 15) return { text: 'Good Afternoon 🌤', sub: 'Time for Dhuhr' };
    if (h < 18) return { text: 'Good Afternoon 🌅', sub: 'Asr awaits' };
    if (h < 20) return { text: 'Good Evening 🌇', sub: 'Maghrib time' };
    return { text: 'Good Night 🌙', sub: 'Isha blessings' };
  }, []);

  return (
    <div className="min-h-screen pb-24 relative overflow-hidden bg-pattern noise-overlay page-enter">
      {/* Background gradient layers */}
      <div className="fixed inset-0 pointer-events-none z-0" style={{
        background: 'linear-gradient(180deg, #040e08 0%, #06120b 30%, #0b1f13 60%, #06120b 100%)',
      }} />

      {/* Floating particles */}
      {particles.map(p => (
        <div key={p.id} className="particle" style={{
          width: p.size, height: p.size,
          left: `${p.x}%`, top: `${p.y}%`,
          background: `radial-gradient(circle, ${p.color}, transparent)`,
          opacity: p.opacity,
          animation: `floatSlow ${p.duration}s ease-in-out ${p.delay}s infinite`,
        }} />
      ))}

      {/* Ambient blobs */}
      <div className="fixed top-0 right-0 pointer-events-none z-0" style={{
        width: 300, height: 300,
        background: 'radial-gradient(circle, rgba(212,168,67,0.03), transparent 70%)',
        filter: 'blur(40px)',
      }} />
      <div className="fixed bottom-20 left-0 pointer-events-none z-0" style={{
        width: 250, height: 250,
        background: 'radial-gradient(circle, rgba(45,122,79,0.05), transparent 70%)',
        filter: 'blur(40px)',
      }} />

      {/* ===== STICKY GLASS HEADER ===== */}
      <header className="sticky top-0 z-40 px-5 pt-6 pb-4 glass-strong" style={{
        borderTop: 'none', borderLeft: 'none', borderRight: 'none',
        borderBottom: '1px solid rgba(45,122,79,0.08)',
        borderRadius: '0 0 24px 24px',
      }}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs font-medium mb-1" style={{ color: 'rgba(255,255,255,0.35)' }}>
              {greeting.sub}
            </p>
            <h1 className="text-2xl font-bold text-gradient-gold"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              {greeting.text}
            </h1>
          </div>

          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="w-11 h-11 rounded-2xl flex items-center justify-center press-scale glass-light"
            style={{ borderColor: 'rgba(45,122,79,0.15)' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              style={{ animation: refreshing ? 'spin 1s linear infinite' : 'none' }}>
              <polyline points="23 4 23 10 17 10" />
              <polyline points="1 20 1 14 7 14" />
              <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
            </svg>
          </button>
        </div>

        {/* Location status - glass pill */}
        <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl glass-light"
          style={{
            borderColor: locationError ? 'rgba(239,68,68,0.15)' : location ? 'rgba(34,197,94,0.1)' : 'rgba(234,179,8,0.1)',
          }}>
          <div className="relative flex-shrink-0">
            <div className="w-2 h-2 rounded-full" style={{
              backgroundColor: locationError ? '#ef4444' : location ? '#22c55e' : '#eab308',
            }} />
            {!locationError && location && (
              <div className="absolute inset-0 w-2 h-2 rounded-full animate-ping" style={{
                backgroundColor: '#22c55e', opacity: 0.3,
              }} />
            )}
          </div>
          <span className="text-[11px] flex-1" style={{ color: 'rgba(255,255,255,0.5)' }}>
            {locationLoading ? 'Acquiring GPS signal...'
              : locationError ? locationError
              : location ? `Location active • ${location.accuracy.toFixed(0)}m accuracy`
              : 'Using demo location'}
          </span>
          {(locationError || permissionDenied) && (
            <button onClick={onRetryLocation}
              className="text-[10px] font-semibold px-3 py-1 rounded-full press-scale"
              style={{ background: 'rgba(239,68,68,0.15)', color: '#f87171', border: '1px solid rgba(239,68,68,0.15)' }}>
              Retry
            </button>
          )}
        </div>
      </header>

      {/* ===== MAIN CONTENT ===== */}
      <main className="relative z-10 px-5 pt-6">
        {/* Visit logged toast */}
        {visitLogged && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl glass-gold"
            style={{ animation: 'fadeInDown 0.4s cubic-bezier(0.16, 1, 0.3, 1)', borderColor: 'rgba(212,168,67,0.2)' }}>
            <p className="text-xs font-medium text-center" style={{ color: '#f0d78c' }}>
              ✅ Visit logged at {visitLogged}
            </p>
          </div>
        )}

        {/* Section title */}
        <div className="flex items-center justify-between mb-5" style={{ animation: 'fadeInUp 0.5s ease-out' }}>
          <div>
            <h2 className="text-lg font-bold" style={{ color: '#eef2ef', fontFamily: "'Playfair Display', serif" }}>
              🕌 Nearby Masjids
            </h2>
            <p className="text-[11px] mt-0.5" style={{ color: 'rgba(255,255,255,0.3)' }}>
              {masjids.length} mosques found near you
            </p>
          </div>
          <div className="glass-light rounded-xl px-3 py-1.5">
            <p className="text-[10px] font-medium" style={{ color: 'rgba(255,255,255,0.4)' }}>
              {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
            </p>
          </div>
        </div>

        {/* Error state */}
        {error && (
          <div className="rounded-2xl p-5 mb-5 glass" style={{ borderColor: 'rgba(239,68,68,0.15)' }}>
            <div className="flex items-start gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <p className="text-sm font-medium mb-1" style={{ color: '#f87171' }}>{error}</p>
                <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>Showing demo data instead</p>
              </div>
            </div>
          </div>
        )}

        {/* Loading shimmer */}
        {loading ? (
          <div>{[1, 2, 3].map(i => <ShimmerCard key={i} />)}</div>
        ) : (
          <div>
            {masjids.map((masjid, i) => (
              <MasjidCard key={masjid.id} masjid={masjid} index={i} onSelect={onSelectMasjid} />
            ))}
          </div>
        )}

        {/* Quick Stats Section */}
        <div className="mt-6 mb-4" style={{ animation: 'fadeInUp 0.6s ease-out 0.4s both' }}>
          <h3 className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'rgba(255,255,255,0.25)' }}>
            Quick Stats
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: '🕌', label: 'Masjids', value: masjids.length.toString() },
              { icon: '📍', label: 'Nearest', value: masjids.length > 0 ? `${(masjids[0].distance / 1000).toFixed(1)}km` : '-' },
              { icon: '🕐', label: 'Updated', value: 'Now' },
            ].map((stat, i) => (
              <div key={i} className="rounded-2xl p-3 text-center glass-light"
                style={{ borderColor: 'rgba(45,122,79,0.08)' }}>
                <span className="text-xl block mb-1">{stat.icon}</span>
                <p className="text-sm font-bold" style={{ color: '#eef2ef' }}>{stat.value}</p>
                <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.3)' }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
