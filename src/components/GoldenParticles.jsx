import React, { useMemo } from 'react';

/**
 * Subtle twinkling golden ambient particles for royal palace sections.
 */
export default function GoldenParticles({ count = 22, className = '' }) {
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, idx) => {
      const left = ((idx * 13.7 + 3) % 94) + 3;
      const top = ((idx * 17.3 + 7) % 90) + 5;
      const size = 2 + (idx % 3) * 1.5;
      const duration = 3.5 + (idx % 5) * 1.1;
      const delay = -(idx * 0.85);

      return {
        id: idx,
        left: `${left}%`,
        top: `${top}%`,
        size: `${size}px`,
        duration: `${duration}s`,
        delay: `${delay}s`,
      };
    });
  }, [count]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="particle-glow absolute rounded-full bg-[#E7C98B]"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            boxShadow: '0 0 8px rgba(231, 201, 139, 0.75)',
            '--particle-duration': particle.duration,
            '--particle-delay': particle.delay,
          }}
        />
      ))}
    </div>
  );
}
