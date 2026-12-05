import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Calendar, MapPin } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import FloatingPetals from './FloatingPetals';
import GoldenParticles from './GoldenParticles';

/**
 * Full-screen Cinematic Royal Palace Hero Section.
 */
export default function Hero() {
  const scrollToBlessings = () => {
    const el = document.querySelector('#blessings');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#260711] px-4 pt-24 pb-16 sm:px-6"
    >
      {/* Royal Palace Background Image */}
      <div aria-hidden="true" className="absolute inset-0">
        <img
          src={weddingConfig.images.heroBackground}
          alt=""
          className="h-full w-full object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#160309]/80 via-[#50091D]/45 to-[#260711]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(22,3,9,0.78)_100%)]" />
      </div>

      {/* Floating Petals & Shimmering Golden Particles */}
      <FloatingPetals count={16} />
      <GoldenParticles count={26} />

      {/* Ornamental Outer Hero Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-2xl border border-[#C9A45C]/30 sm:inset-7 md:inset-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-xl border border-[#E7C98B]/15 sm:inset-9 md:inset-12"
      />

      {/* Central Royal Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-hindi text-base font-medium tracking-wider text-[#E7C98B] sm:text-lg"
        >
          {weddingConfig.sacredInvocation}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="mt-5 font-display text-xs uppercase tracking-[0.28em] text-[#FFF8EA]/85 sm:text-sm"
        >
          Together with their families
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22 }}
          className="mt-2 font-serif text-lg italic text-[#FFF8EA]/90 sm:text-2xl"
        >
          Joyfully invite you to celebrate their wedding.
        </motion.p>

        {/* Animated Couple Names */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.34, ease: 'easeOut' }}
          className="mt-7 flex flex-col items-center sm:mt-9"
        >
          <h1 className="font-display text-4xl font-semibold tracking-[0.16em] text-[#FFF8EA] sm:text-6xl md:text-7xl">
            <span className="gold-shimmer-text">NILESH</span>
          </h1>
          <span className="my-2 font-serif text-3xl font-semibold text-[#E7C98B] sm:my-3 sm:text-4xl">
            &amp;
          </span>
          <p className="font-display text-4xl font-semibold tracking-[0.16em] text-[#FFF8EA] sm:text-6xl md:text-7xl">
            <span className="gold-shimmer-text">ASHWINI</span>
          </p>
        </motion.div>

        {/* Auspicious Hindi Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-6 flex items-center gap-4"
        >
          <span className="h-[1px] w-10 bg-[#C9A45C]/70 sm:w-16" />
          <span className="font-hindi text-xl font-medium tracking-wider text-[#E7C98B] sm:text-2xl">
            {weddingConfig.auspiciousTitleHindi}
          </span>
          <span className="h-[1px] w-10 bg-[#C9A45C]/70 sm:w-16" />
        </motion.div>

        {/* Wedding Date & Venue Pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.62 }}
          className="mt-7 flex flex-col items-center gap-3 rounded-2xl border border-[#C9A45C]/45 bg-[#260711]/75 px-6 py-4 backdrop-blur-md sm:flex-row sm:gap-6 sm:rounded-full sm:px-8"
        >
          <div className="flex items-center gap-2 text-[#FFF8EA]">
            <Calendar className="h-4 w-4 text-[#E7C98B]" />
            <span className="font-display text-xs font-semibold tracking-[0.22em] sm:text-sm">
              {weddingConfig.date.displayUpper} • {weddingConfig.date.timeDisplay}
            </span>
          </div>

          <span aria-hidden="true" className="hidden h-4 w-[1px] bg-[#C9A45C]/50 sm:block" />

          <div className="flex items-center gap-2 text-[#FFF8EA]">
            <MapPin className="h-4 w-4 text-[#E7C98B]" />
            <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] sm:text-sm">
              {weddingConfig.venue.name}
            </span>
          </div>
        </motion.div>

        {/* Taglines */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.78 }}
          className="mt-6 font-serif text-base italic text-[#E7C98B]/90 sm:text-lg"
        >
          {weddingConfig.tagline}{' '}
          <span className="mx-2 text-[#C9A45C]/60">•</span>{' '}
          <span className="font-hindi not-italic">{weddingConfig.hindiTagline}</span>
        </motion.p>

        {/* Scroll Down Indicator */}
        <motion.button
          type="button"
          onClick={scrollToBlessings}
          aria-label="Scroll down to wedding blessings"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 7, 0] }}
          transition={{
            opacity: { duration: 0.8, delay: 0.95 },
            y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="mt-10 flex flex-col items-center gap-1.5 text-[#E7C98B]/85 transition-colors hover:text-[#FFF8EA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C98B]"
        >
          <span className="font-display text-[10px] uppercase tracking-[0.3em]">
            Scroll to Celebrate
          </span>
          <ChevronDown className="h-5 w-5" />
        </motion.button>
      </div>
    </section>
  );
}
