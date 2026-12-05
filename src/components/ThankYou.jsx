import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import GoldenParticles from './GoldenParticles';
import FloatingPetals from './FloatingPetals';

/**
 * Elegant Closing Thank You Section.
 */
export default function ThankYou() {
  return (
    <section
      id="thank-you"
      className="royal-damask-bg relative overflow-hidden px-4 py-24 text-center sm:px-6 sm:py-28"
    >
      <FloatingPetals count={10} />
      <GoldenParticles count={20} />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 mx-auto max-w-3xl"
      >
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#C9A45C]/60 bg-[#50091D]/80 text-[#E7C98B]">
          <Heart className="h-6 w-6 fill-[#C9A45C]/30" />
        </div>

        <h2 className="font-display text-2xl font-semibold tracking-wide text-[#FFF8EA] sm:text-4xl">
          <span className="gold-shimmer-text">
            Thank You For Being Part Of Our Happiness
          </span>
        </h2>

        <p className="mt-4 font-hindi text-xl font-medium text-[#E7C98B] sm:text-2xl">
          हमारी खुशियों का हिस्सा बनने के लिए धन्यवाद।
        </p>

        <div
          aria-hidden="true"
          className="mx-auto my-8 h-[1px] w-32 bg-gradient-to-r from-transparent via-[#C9A45C]/75 to-transparent"
        />

        <p className="font-display text-3xl font-semibold uppercase tracking-[0.16em] text-[#E7C98B] sm:text-4xl">
          {weddingConfig.couple.groom.firstName} &amp; {weddingConfig.couple.bride.firstName}
        </p>

        <p className="mt-3 font-display text-xs uppercase tracking-[0.24em] text-[#FFF8EA]/85 sm:text-sm">
          {weddingConfig.date.displayUpper} • {weddingConfig.date.timeDisplay} • {weddingConfig.venue.name}
        </p>
      </motion.div>
    </section>
  );
}
