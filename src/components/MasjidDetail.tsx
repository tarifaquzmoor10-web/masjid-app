import { useState, useEffect, useMemo } from 'react';
import type { Masjid, PopularTimesData } from '../types';
import { getPopularTimes, formatDistance } from '../services/api';
import PopularTimesChart from './PopularTimesChart';

interface MasjidDetailProps {
  masjid: Masjid;
  onBack: () => void;
}

export default function MasjidDetail({ masjid, onBack }: MasjidDetailProps) {
  const [popularTimes, setPopularTimes] = useState<PopularTimesData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPopularTimes(getPopularTimes(masjid.id));
      setLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [masjid.id]);

  const currentPrayer = useMemo(() => {
    const h = new Date().getHours();
    if (h >= 4 && h < 6) return 'fajr';
    if (h >= 12 && h < 14) return new Date().getDay() === 5 ? 'jummah' : 'dhuhr';
    if (h >= 15 && h < 17) return 'asr';
    if (h >= 18 && h < 19) return 'maghrib';
    if (h >= 20 && h < 22) return 'isha';
    return null;
  }, []);

  const crowdStyles: Record<string, { bg: string; color: string; label: string; glow: string }> = {
    low: { bg: 'rgba(34,197,94,0.08)', color: '#4ade80', label: 'Quiet', glow: 'rgba(34,197,94,0.15)' },
    medium: { bg: 'rgba(234,179,8,0.08)', color: '#facc15', label: 'Moderate', glow: 'rgba(234,179,8,0.15)' },
    high: { bg: 'rgba(249,115,22,0.08)', color: '#fb923c', label: 'Busy', glow: 'rgba(249,115,22,0.15)' },
    very_high: { bg: 'rgba(239,68,68,0.08)', color: '#f87171', label: 'Very Busy', glow: 'rgba(239,68,68,0.15)' },
  };

  // Floating particles for this page
  const particles = useMemo(() =>
    Array.from({ length: 8 }, (_, i) => ({
      id: i, size: Math.random() * 3 + 1,
      x: Math.random() * 100, y: Math.random() * 100,
      dur: Math.random() * 12 + 8, delay: Math.random() * 4,
      opacity: Math.random() * 0.1 + 0.03,
    })), []);

  return (
    <div className="min-h-screen pb-28 relative overflow-hidden bg-pattern noise-overlay page-enter">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none" style={{
        background: 'linear-gradient(180deg, #040e08 0%, #06120b 30%, #0b1f13 60%, #06120b 100%)',
      }} />

      {/* Particles */}
      {particles.map(p => (
        <div key={p.id} className="particle" style={{
          width: p.size, height: p.size,
          left: `${p.x}%`, top: `${p.y}%`,
          background: `radial-gradient(circle, ${p.id % 2 === 0 ? 'rgba(212,168,67,0.5)' : 'rgba(74,222,128,0.3)'}, transparent)`,
          opacity: p.opacity,
          animation: `floatSlow ${p.dur}s ease-in-out ${p.delay}s infinite`,
        }} />
      ))}

      {/* ===== GLASS HEADER ===== */}
      <header className="sticky top-0 z-40 px-5 pt-5 pb-4 glass-strong" style={{
        borderRadius: '0 0 24px 24px',
        borderTop: 'none', borderLeft: 'none', borderRight: 'none',
        borderBottom: '1px solid rgba(45,122,79,0.08)',
      }}>
        <div className="flex items-center gap-3">
          <button onClick={onBack}
            className="w-10 h-10 rounded-2xl flex items-center justify-center press-scale glass-light"
            style={{ borderColor: 'rgba(45,122,79,0.15)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f0d78c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <div className="min-w-0 flex-1">
            <h1 className="text-[15px] font-semibold truncate" style={{ color: '#eef2ef' }}>
              {masjid.name}
            </h1>
            <p className="text-[11px] truncate" style={{ color: 'rgba(255,255,255,0.3)' }}>
              Masjid Details & Popular Times
            </p>
          </div>
          {/* Share button placeholder */}
          <div className="w-10 h-10 rounded-2xl flex items-center justify-center glass-light"
            style={{ borderColor: 'rgba(45,122,79,0.1)' }}>
            <span className="text-sm">📤</span>
          </div>
        </div>
      </header>

      <main className="relative z-10 px-5 pt-5">
        {/* ===== HERO BANNER (Glass) ===== */}
        <div className="rounded-3xl overflow-hidden mb-5 relative glass-strong"
          style={{
            height: 180,
            animation: 'fadeInUp 0.5s cubic-bezier(0.16,1,0.3,1)',
            borderColor: 'rgba(212,168,67,0.1)',
          }}>
          {/* Gradient background instead of image */}
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(135deg, #0b1f13 0%, #153d26 40%, #1e6b3e 80%, #153d26 100%)',
          }}>
            {/* Decorative geometric shapes */}
            <div className="absolute top-4 right-6 opacity-10">
              <svg width="80" height="80" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="38" stroke="#d4a843" strokeWidth="0.5" fill="none" />
                <circle cx="40" cy="40" r="28" stroke="#d4a843" strokeWidth="0.3" fill="none" />
                <path d="M40 2L40 78M2 40L78 40" stroke="#d4a843" strokeWidth="0.2" />
              </svg>
            </div>
            <div className="absolute bottom-2 left-4 opacity-5 text-7xl">🕌</div>
          </div>
          {/* Overlay gradient */}
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(0deg, rgba(6,18,11,0.95) 0%, rgba(6,18,11,0.3) 50%, transparent 100%)',
          }} />
          {/* Content */}
          <div className="absolute inset-0 flex items-end p-5">
            <div className="w-full">
              <h2 className="text-xl font-bold mb-1 text-gradient-gold"
                style={{ fontFamily: "'Playfair Display', serif" }}>
                {masjid.name}
              </h2>
              <p className="text-[12px] flex items-center gap-1" style={{ color: 'rgba(255,255,255,0.5)' }}>
                📍 {formatDistance(masjid.distance)} away
              </p>
            </div>
          </div>
        </div>

        {/* ===== INFO CARD (Glass) ===== */}
        <div className="rounded-3xl p-5 mb-5 glass"
          style={{
            animation: 'fadeInUp 0.5s cubic-bezier(0.16,1,0.3,1) 0.1s both',
            borderColor: 'rgba(45,122,79,0.1)',
          }}>
          <div className="flex items-start gap-4 mb-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl glass-light flex-shrink-0"
              style={{
                borderColor: 'rgba(45,122,79,0.15)',
                background: 'linear-gradient(135deg, rgba(30,107,62,0.2), rgba(21,61,38,0.3))',
                boxShadow: '0 0 20px rgba(45,122,79,0.1)',
              }}>
              🕌
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-bold mb-1"
                style={{ fontFamily: "'Playfair Display', serif", color: '#eef2ef' }}>
                {masjid.name}
              </h2>
              <p className="text-[13px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.4)' }}>
                📍 {masjid.address}
              </p>
            </div>
          </div>

          {/* Info pills */}
          <div className="flex flex-wrap gap-2">
            <span className="text-[11px] font-medium px-3 py-1.5 rounded-xl glass-gold"
              style={{ color: '#f0d78c', borderColor: 'rgba(212,168,67,0.1)' }}>
              📏 {formatDistance(masjid.distance)}
            </span>
            {masjid.distance <= 50 && (
              <span className="text-[11px] font-semibold px-3 py-1.5 rounded-xl flex items-center gap-1.5"
                style={{ background: 'rgba(34,197,94,0.08)', color: '#4ade80', border: '1px solid rgba(34,197,94,0.1)' }}>
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#4ade80' }} />
                You're here
              </span>
            )}
            {currentPrayer && (
              <span className="text-[11px] font-medium px-3 py-1.5 rounded-xl text-gradient-green"
                style={{ background: 'rgba(45,122,79,0.08)', border: '1px solid rgba(45,122,79,0.1)' }}>
                🕐 {currentPrayer.charAt(0).toUpperCase() + currentPrayer.slice(1)} time
              </span>
            )}
            <span className="text-[10px] px-3 py-1.5 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.03)', color: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.04)' }}>
              {masjid.lat.toFixed(4)}, {masjid.lon.toFixed(4)}
            </span>
          </div>
        </div>

        {/* ===== POPULAR TIMES CHART ===== */}
        {loading ? (
          <div className="rounded-3xl p-8 glass" style={{ borderColor: 'rgba(45,122,79,0.08)' }}>
            <div className="flex flex-col items-center gap-4">
              <div className="shimmer rounded-2xl" style={{ width: '100%', height: 200 }} />
              <div className="shimmer rounded-xl" style={{ width: '60%', height: 14 }} />
            </div>
          </div>
        ) : popularTimes ? (
          <div style={{ animation: 'fadeInUp 0.5s cubic-bezier(0.16,1,0.3,1) 0.2s both' }}>
            <PopularTimesChart data={popularTimes} />
          </div>
        ) : null}

        {/* ===== PRAYER TIME DETAIL CARDS ===== */}
        {popularTimes && (
          <div className="mt-6" style={{ animation: 'fadeInUp 0.5s cubic-bezier(0.16,1,0.3,1) 0.3s both' }}>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.15em] mb-4"
              style={{ color: 'rgba(255,255,255,0.25)' }}>
              Prayer Time Breakdown
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {popularTimes.slots.map((slot, i) => {
                const style = crowdStyles[slot.level];
                const isCurrent = currentPrayer === slot.name;

                return (
                  <div key={slot.name}
                    className="rounded-2xl p-4 relative overflow-hidden press-scale"
                    style={{
                      background: isCurrent
                        ? 'linear-gradient(135deg, rgba(30,107,62,0.2), rgba(21,61,38,0.3))'
                        : 'rgba(12,35,22,0.35)',
                      backdropFilter: 'blur(20px)',
                      WebkitBackdropFilter: 'blur(20px)',
                      border: `1px solid ${isCurrent ? 'rgba(45,122,79,0.2)' : 'rgba(45,122,79,0.06)'}`,
                      boxShadow: isCurrent ? `0 0 20px ${style.glow}` : '0 4px 16px rgba(0,0,0,0.1)',
                      animation: `fadeInUp 0.4s cubic-bezier(0.16,1,0.3,1) ${0.08 * i}s both`,
                    }}>
                    {/* Current prayer pulse */}
                    {isCurrent && (
                      <div className="absolute top-3 right-3">
                        <div className="w-2 h-2 rounded-full animate-pulse"
                          style={{ background: '#4ade80', boxShadow: '0 0 6px rgba(74,222,128,0.4)' }} />
                      </div>
                    )}

                    {/* Icon + Name */}
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xl">{slot.icon}</span>
                      <span className="text-[13px] font-semibold" style={{ color: '#eef2ef' }}>
                        {slot.label}
                      </span>
                    </div>

                    {/* Progress bar */}
                    <div className="h-2 rounded-full mb-2 overflow-hidden"
                      style={{ background: 'rgba(255,255,255,0.04)' }}>
                      <div className="h-full rounded-full" style={{
                        width: `${slot.percentage}%`,
                        background: `linear-gradient(90deg, ${style.color}99, ${style.color})`,
                        boxShadow: `0 0 8px ${style.glow}`,
                        transition: 'width 1s cubic-bezier(0.16,1,0.3,1)',
                      }} />
                    </div>

                    {/* Stats row */}
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold" style={{ color: style.color }}>
                        {slot.percentage}%
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full"
                        style={{ background: style.bg, color: style.color }}>
                        {style.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ===== TIPS CARD ===== */}
        <div className="mt-6 mb-4 rounded-3xl p-5 glass-gold"
          style={{
            borderColor: 'rgba(212,168,67,0.08)',
            animation: 'fadeInUp 0.5s cubic-bezier(0.16,1,0.3,1) 0.5s both',
          }}>
          <h4 className="text-xs font-semibold mb-2 text-gradient-gold">💡 Did you know?</h4>
          <p className="text-[12px] leading-relaxed" style={{ color: 'rgba(255,255,255,0.4)' }}>
            Popular times are calculated from anonymous visit data. The more people use the app, the more accurate the crowd predictions become.
          </p>
        </div>
      </main>
    </div>
  );
}
