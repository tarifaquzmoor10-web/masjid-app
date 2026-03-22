import { useEffect, useState, useMemo } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [phase, setPhase] = useState<'enter' | 'show' | 'exit'>('enter');

  // Floating particles for the background
  const particles = useMemo(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      size: Math.random() * 4 + 2,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: Math.random() * 8 + 6,
      delay: Math.random() * 3,
      opacity: Math.random() * 0.2 + 0.05,
    })), []);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('show'), 100);
    const t2 = setTimeout(() => setPhase('exit'), 1800);
    const t3 = setTimeout(() => onComplete(), 2400);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden noise-overlay"
      style={{
        background: 'linear-gradient(160deg, #040e08 0%, #06120b 25%, #0b1f13 50%, #0d2618 75%, #06120b 100%)',
        opacity: phase === 'exit' ? 0 : 1,
        transform: phase === 'exit' ? 'scale(1.05)' : 'scale(1)',
        transition: 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      {/* Floating particles */}
      {particles.map(p => (
        <div
          key={p.id}
          className="particle"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            background: p.id % 3 === 0
              ? 'radial-gradient(circle, rgba(212,168,67,0.6), transparent)'
              : 'radial-gradient(circle, rgba(74,222,128,0.4), transparent)',
            opacity: p.opacity,
            animation: `floatSlow ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}

      {/* Large ambient glow circles */}
      <div className="absolute" style={{
        width: 500, height: 500, top: '-15%', right: '-20%',
        background: 'radial-gradient(circle, rgba(212,168,67,0.05) 0%, transparent 65%)',
        filter: 'blur(60px)',
      }} />
      <div className="absolute" style={{
        width: 400, height: 400, bottom: '-10%', left: '-15%',
        background: 'radial-gradient(circle, rgba(45,122,79,0.1) 0%, transparent 65%)',
        filter: 'blur(50px)',
      }} />

      {/* Central content */}
      <div
        className="relative flex flex-col items-center z-10"
        style={{
          opacity: phase === 'enter' ? 0 : 1,
          transform: phase === 'enter' ? 'scale(0.7) translateY(40px)' : 'scale(1) translateY(0)',
          transition: 'all 1s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        {/* Glowing ring behind the icon */}
        <div className="relative mb-10" style={{ animation: 'float 4s ease-in-out infinite' }}>
          {/* Outer ring glow */}
          <div className="absolute inset-[-20px] rounded-full" style={{
            background: 'radial-gradient(circle, rgba(212,168,67,0.12) 0%, transparent 70%)',
            animation: 'pulse-glow 3s ease-in-out infinite',
          }} />
          {/* Glass circle */}
          <div
            className="relative w-32 h-32 rounded-full flex items-center justify-center glass-strong"
            style={{
              borderColor: 'rgba(212,168,67,0.2)',
              boxShadow: '0 0 40px rgba(212,168,67,0.1), 0 0 80px rgba(45,122,79,0.1), inset 0 0 30px rgba(212,168,67,0.05)',
            }}
          >
            <svg width="80" height="80" viewBox="0 0 120 120" fill="none">
              <path d="M60 10C60 10 30 30 30 50H90C90 30 60 10 60 10Z" fill="url(#sg1)" stroke="rgba(212,168,67,0.5)" strokeWidth="0.8"/>
              <circle cx="60" cy="12" r="5" fill="#d4a843"/>
              <circle cx="62" cy="11" r="4" fill="#0b1f13"/>
              <rect x="18" y="35" width="8" height="60" rx="2" fill="url(#sg2)"/>
              <path d="M22 25L18 35H26L22 25Z" fill="#d4a843"/>
              <circle cx="22" cy="23" r="2" fill="#d4a843"/>
              <rect x="94" y="35" width="8" height="60" rx="2" fill="url(#sg2)"/>
              <path d="M98 25L94 35H102L98 25Z" fill="#d4a843"/>
              <circle cx="98" cy="23" r="2" fill="#d4a843"/>
              <rect x="30" y="50" width="60" height="45" rx="2" fill="url(#sg3)"/>
              <path d="M50 95V70C50 64.5 54.5 60 60 60C65.5 60 70 64.5 70 70V95" fill="#06120b" stroke="#d4a843" strokeWidth="1"/>
              <rect x="35" y="58" width="8" height="12" rx="4" fill="#06120b" stroke="#d4a843" strokeWidth="0.6"/>
              <rect x="77" y="58" width="8" height="12" rx="4" fill="#06120b" stroke="#d4a843" strokeWidth="0.6"/>
              <rect x="15" y="95" width="90" height="6" rx="3" fill="url(#sg4)"/>
              <defs>
                <linearGradient id="sg1" x1="60" y1="10" x2="60" y2="50">
                  <stop offset="0%" stopColor="#1e6b3e"/><stop offset="100%" stopColor="#153d26"/>
                </linearGradient>
                <linearGradient id="sg2" x1="0" y1="35" x2="0" y2="95">
                  <stop offset="0%" stopColor="#1e6b3e"/><stop offset="100%" stopColor="#0b1f13"/>
                </linearGradient>
                <linearGradient id="sg3" x1="60" y1="50" x2="60" y2="95">
                  <stop offset="0%" stopColor="#153d26"/><stop offset="100%" stopColor="#0b1f13"/>
                </linearGradient>
                <linearGradient id="sg4" x1="15" y1="98" x2="105" y2="98">
                  <stop offset="0%" stopColor="#b8922e"/><stop offset="50%" stopColor="#f0d78c"/><stop offset="100%" stopColor="#b8922e"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        {/* App Title */}
        <h1
          className="text-3xl font-bold mb-3 text-center text-gradient-gold"
          style={{ fontFamily: "'Playfair Display', serif", letterSpacing: '0.02em' }}
        >
          Masjid Popular Times
        </h1>

        {/* Subtitle with glass pill */}
        <div className="glass-light rounded-full px-6 py-2 mb-8">
          <p className="text-xs tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.5)' }}>
            Discover • Pray • Connect
          </p>
        </div>

        {/* Loading indicator */}
        <div className="flex items-center gap-2">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="rounded-full"
              style={{
                width: 6, height: 6,
                background: 'linear-gradient(135deg, #d4a843, #f0d78c)',
                animation: `pulse 1.2s ease-in-out ${i * 0.15}s infinite`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Bottom branding */}
      <div
        className="absolute bottom-8 text-center"
        style={{
          opacity: phase === 'enter' ? 0 : 0.4,
          transition: 'opacity 1s ease 0.3s',
        }}
      >
        <p className="text-xs tracking-[0.2em]" style={{
          fontFamily: "'Playfair Display', serif",
          color: 'rgba(212,168,67,0.5)',
        }}>
          Made by Dior
        </p>
      </div>
    </div>
  );
}
