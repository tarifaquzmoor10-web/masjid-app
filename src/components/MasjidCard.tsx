import { useState } from 'react';
import type { Masjid } from '../types';
import { formatDistance } from '../services/api';

interface MasjidCardProps {
  masjid: Masjid;
  index: number;
  onSelect: (masjid: Masjid) => void;
}

export default function MasjidCard({ masjid, index, onSelect }: MasjidCardProps) {
  const [pressed, setPressed] = useState(false);

  return (
    <div
      className="rounded-3xl p-[1px] mb-4 cursor-pointer"
      style={{
        background: pressed
          ? 'linear-gradient(135deg, rgba(212,168,67,0.3), rgba(45,122,79,0.3))'
          : 'linear-gradient(135deg, rgba(45,122,79,0.15), rgba(45,122,79,0.05), rgba(212,168,67,0.1))',
        animation: `fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.08}s both`,
        transition: 'background 0.3s ease',
      }}
      onClick={() => onSelect(masjid)}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
    >
      <div
        className="rounded-3xl p-5 relative overflow-hidden hover-lift press-scale"
        style={{
          background: 'linear-gradient(145deg, rgba(12,35,22,0.7) 0%, rgba(8,24,15,0.85) 100%)',
          backdropFilter: 'blur(30px)',
          WebkitBackdropFilter: 'blur(30px)',
        }}
      >
        {/* Subtle inner glow */}
        <div className="absolute top-0 right-0 w-32 h-32 pointer-events-none" style={{
          background: 'radial-gradient(circle at top right, rgba(212,168,67,0.04), transparent 60%)',
        }} />

        <div className="flex items-start gap-4 relative z-10">
          {/* Mosque Icon - Glass Circle */}
          <div className="flex-shrink-0 relative">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl glass-light"
              style={{
                borderColor: 'rgba(45,122,79,0.2)',
                background: 'linear-gradient(135deg, rgba(30,107,62,0.2), rgba(21,61,38,0.3))',
              }}
            >
              🕌
            </div>
            {/* Live dot for nearby */}
            {masjid.distance <= 50 && (
              <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(6,18,11,0.8)' }}>
                <div className="w-2.5 h-2.5 rounded-full animate-pulse"
                  style={{ background: '#4ade80', boxShadow: '0 0 8px rgba(74,222,128,0.5)' }} />
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3 mb-2">
              <h3 className="font-semibold text-[15px] leading-tight truncate" style={{ color: '#eef2ef' }}>
                {masjid.name}
              </h3>
              {/* Distance pill */}
              <span className="flex-shrink-0 text-[11px] font-medium px-3 py-1 rounded-full glass-gold"
                style={{ color: '#f0d78c', whiteSpace: 'nowrap' }}>
                {formatDistance(masjid.distance)}
              </span>
            </div>

            <p className="text-[13px] leading-relaxed mb-3 line-clamp-1" style={{ color: 'rgba(255,255,255,0.4)' }}>
              📍 {masjid.address}
            </p>

            {/* Bottom row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {masjid.distance <= 50 && (
                  <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5"
                    style={{
                      background: 'rgba(34,197,94,0.1)',
                      color: '#4ade80',
                      border: '1px solid rgba(34,197,94,0.15)',
                    }}>
                    <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#4ade80' }} />
                    You're here
                  </span>
                )}
                {masjid.distance > 50 && masjid.distance <= 500 && (
                  <span className="text-[10px] font-medium px-2.5 py-1 rounded-full"
                    style={{
                      background: 'rgba(234,179,8,0.08)',
                      color: 'rgba(234,179,8,0.6)',
                      border: '1px solid rgba(234,179,8,0.1)',
                    }}>
                    Walking distance
                  </span>
                )}
              </div>

              {/* CTA Button - Premium glass */}
              <button
                className="text-[12px] font-semibold px-4 py-2 rounded-xl flex items-center gap-1.5 press-scale"
                style={{
                  background: 'linear-gradient(135deg, rgba(30,107,62,0.5), rgba(21,61,38,0.6))',
                  color: '#f0d78c',
                  border: '1px solid rgba(45,122,79,0.3)',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 2px 12px rgba(30,107,62,0.15)',
                }}
                onClick={(e) => { e.stopPropagation(); onSelect(masjid); }}
              >
                View Details
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
