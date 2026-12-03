import React, { useMemo } from 'react';

/**
 * Ambient falling floral petals (rose & marigold tones).
 * Uses GPU-accelerated CSS keyframes and respects prefers-reduced-motion.
 */
export default function FloatingPetals({ count = 14, className = '' }) {
  const petals = useMemo(() => {
    const colors = [
      'rgba(181, 41, 74, 0.55)',   // deep rose
      'rgba(231, 201, 139, 0.45)', // champagne gold petal
      'rgba(217, 130, 62, 0.48)',  // warm marigold
      'rgba(140, 22, 54, 0.55)',   // burgundy rose
    ];

    return Array.from({ length: count }, (_, idx) => {
      const left = ((idx * 7.3 + 5) % 96) + 2;
      const duration = 12 + (idx % 6) * 2.4;
      const delay = -(idx * 1.9);
      const size = 10 + (idx % 4) * 3;
      const sway = (idx % 2 === 0 ? 1 : -1) * (32 + (idx % 5) * 14);
      const spin = (idx % 2 === 0 ? 1 : -1) * (220 + (idx % 4) * 55);

      return {
        id: idx,
        left: `${left}%`,
        color: colors[idx % colors.length],
        duration: `${duration}s`,
        delay: `${delay}s`,
        size,
        sway: `${sway}px`,
        spin: `${spin}deg`,
      };
    });
  }, [count]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      {petals.map((petal) => (
        <span
          key={petal.id}
          className="petal-fall absolute -top-8 block"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${Math.round(petal.size * 1.35)}px`,
            '--petal-duration': petal.duration,
            '--petal-delay': petal.delay,
            '--petal-sway': petal.sway,
            '--petal-spin': petal.spin,
          }}
        >
          <svg viewBox="0 0 20 26" className="h-full w-full drop-shadow-sm">
            <path
              d="M10 1 C16 5, 19 14, 10 25 C1 14, 4 5, 10 1 Z"
              fill={petal.color}
            />
          </svg>
        </span>
      ))}
    </div>
  );
}
