export default function ShimmerCard() {
  return (
    <div className="rounded-3xl p-5 mb-4 glass" style={{
      borderColor: 'rgba(45,122,79,0.06)',
      animation: 'fadeIn 0.4s ease-out',
    }}>
      <div className="flex items-start gap-4">
        <div className="shimmer w-14 h-14 rounded-2xl flex-shrink-0" />
        <div className="flex-1 space-y-3">
          <div className="flex items-center justify-between">
            <div className="shimmer h-4 rounded-lg" style={{ width: '55%' }} />
            <div className="shimmer h-6 rounded-full" style={{ width: '60px' }} />
          </div>
          <div className="shimmer h-3 rounded-lg" style={{ width: '80%' }} />
          <div className="flex justify-end">
            <div className="shimmer h-8 rounded-xl" style={{ width: '100px' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
