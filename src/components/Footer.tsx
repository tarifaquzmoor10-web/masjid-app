export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-30 text-center py-4 px-5 glass-strong"
      style={{
        borderRadius: '24px 24px 0 0',
        borderBottom: 'none', borderLeft: 'none', borderRight: 'none',
        borderTop: '1px solid rgba(212,168,67,0.06)',
        boxShadow: '0 -8px 32px rgba(0,0,0,0.3)',
      }}>
      <div className="flex items-center justify-center gap-3">
        <div className="h-px flex-1 max-w-16" style={{
          background: 'linear-gradient(90deg, transparent, rgba(212,168,67,0.25))',
        }} />
        <p className="text-sm tracking-[0.15em] text-gradient-gold font-medium"
          style={{ fontFamily: "'Playfair Display', serif" }}>
          ✦ Made by Dior ✦
        </p>
        <div className="h-px flex-1 max-w-16" style={{
          background: 'linear-gradient(90deg, rgba(212,168,67,0.25), transparent)',
        }} />
      </div>
      <p className="text-[9px] mt-1.5 tracking-wider" style={{ color: 'rgba(255,255,255,0.15)' }}>
        Privacy-first • Anonymous tracking
      </p>
    </footer>
  );
}
