import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable royal section heading with Hindi & English titles and gold filigree divider.
 */
export default function SectionHeading({
  eyebrow,
  title,
  hindiTitle,
  subtitle,
  align = 'center',
}) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`mb-12 md:mb-14 ${isCentered ? 'mx-auto max-w-3xl text-center' : 'text-left'}`}
    >
      {eyebrow && (
        <p className="font-display text-xs uppercase tracking-[0.32em] text-[#C9A45C] sm:text-sm">
          {eyebrow}
        </p>
      )}

      <h2 className="mt-2 font-display text-3xl font-semibold tracking-wide text-[#FFF8EA] sm:text-4xl md:text-5xl">
        <span className="gold-shimmer-text">{title}</span>
      </h2>

      {hindiTitle && (
        <p className="mt-2 font-hindi text-lg font-medium text-[#E7C98B]/90 sm:text-xl">
          {hindiTitle}
        </p>
      )}

      {/* Ornamental Gold Filigree Divider */}
      <div
        aria-hidden="true"
        className={`mt-5 flex items-center gap-3 ${isCentered ? 'justify-center' : 'justify-start'}`}
      >
        <span className="h-[1px] w-14 bg-gradient-to-r from-transparent to-[#C9A45C]/80 sm:w-20" />
        <svg width="26" height="18" viewBox="0 0 26 18" fill="none" className="text-[#E7C98B]">
          <path
            d="M13 1L16.2 6.5L22.5 9L16.2 11.5L13 17L9.8 11.5L3.5 9L9.8 6.5L13 1Z"
            stroke="currentColor"
            strokeWidth="1.1"
            fill="rgba(201, 164, 92, 0.2)"
          />
          <circle cx="13" cy="9" r="2" fill="currentColor" />
        </svg>
        <span className="h-[1px] w-14 bg-gradient-to-l from-transparent to-[#C9A45C]/80 sm:w-20" />
      </div>

      {subtitle && (
        <p className="mt-4 font-serif text-base italic leading-relaxed text-[#FFF8EA]/80 sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
