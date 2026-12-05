import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import FloatingPetals from './FloatingPetals';
import GoldenParticles from './GoldenParticles';

/**
 * Full-screen Royal Indian Wedding Envelope Opening Experience.
 * Sequence on click:
 * 1. Golden wax seal glows, rotates & unlocks.
 * 2. 3D-style upper envelope flap opens upward.
 * 3. Royal inner invitation card rises gracefully.
 * 4. Smoothly transitions into the main celebration website.
 */
export default function OpeningEnvelope({ isOpen, onComplete }) {
  const [stage, setStage] = useState('sealed'); // 'sealed' | 'sealBreaking' | 'opening' | 'fading'

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    setStage('sealBreaking');

    window.setTimeout(() => {
      setStage('opening');
    }, 520);

    window.setTimeout(() => {
      setStage('fading');
    }, 1750);

    window.setTimeout(() => {
      onComplete();
    }, 2350);
  };

  const isSealBroken = stage !== 'sealed';
  const isFlapOpen = stage === 'opening' || stage === 'fading';

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="royal-envelope-overlay"
          initial={{ opacity: 1 }}
          animate={{ opacity: stage === 'fading' ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#260711] px-4 py-6"
          role="dialog"
          aria-modal="true"
          aria-label="Royal Wedding Invitation Envelope"
        >
          {/* Rich Deep Burgundy Atmospheric Backdrop */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(80,9,29,0.95)_0%,rgba(38,7,17,1)_75%)]"
          />

          {/* Subtle Rotating Mandala Watermark */}
          <img
            src={weddingConfig.images.royalMandala}
            alt=""
            aria-hidden="true"
            className="animate-mandala-slow pointer-events-none absolute h-[520px] w-[520px] opacity-15 sm:h-[680px] sm:w-[680px]"
          />

          <FloatingPetals count={12} />
          <GoldenParticles count={24} />

          {/* Outer Ornamental Gold Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-2xl border border-[#C9A45C]/35 sm:inset-6"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-5 rounded-xl border border-[#E7C98B]/20 sm:inset-8"
          />

          {/* Central 3D Royal Envelope Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-[440px] sm:max-w-[500px]"
            style={{ perspective: '1200px' }}
          >
            {/* Sacred Top Header Above Envelope */}
            <div className="mb-5 text-center sm:mb-6">
              <p className="font-hindi text-sm tracking-wider text-[#E7C98B] sm:text-base">
                {weddingConfig.sacredInvocation}
              </p>
              <p className="mt-1 font-display text-xs uppercase tracking-[0.32em] text-[#C9A45C]">
                You&apos;re Invited
              </p>
            </div>

            {/* 3D Envelope Body */}
            <div className="relative mx-auto h-[300px] w-full sm:h-[340px]">
              {/* Inner Rising Royal Invitation Card */}
              <motion.div
                initial={{ y: 24, opacity: 0.85 }}
                animate={{
                  y: isFlapOpen ? -72 : 12,
                  scale: isFlapOpen ? 1.03 : 0.96,
                  opacity: isFlapOpen ? 1 : 0.9,
                }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-4 top-5 bottom-6 z-10 flex flex-col items-center justify-center rounded-xl border border-[#C9A45C]/70 bg-gradient-to-b from-[#FFF8EA] via-[#FDF2DC] to-[#F5E4C2] p-5 text-center shadow-[0_18px_45px_rgba(0,0,0,0.55)] sm:inset-x-6"
              >
                <div className="pointer-events-none absolute inset-2 rounded-lg border border-[#C9A45C]/50" />
                <p className="font-hindi text-base font-semibold text-[#50091D] sm:text-lg">
                  {weddingConfig.auspiciousTitleHindi}
                </p>
                <h1 className="mt-2 font-display text-2xl font-semibold uppercase tracking-[0.14em] text-[#50091D] sm:text-3xl">
                  {weddingConfig.couple.groom.firstName} &amp; {weddingConfig.couple.bride.firstName}
                </h1>
                <div className="my-2 h-[1px] w-24 bg-[#C9A45C]/70" />
                <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#6E1A30] sm:text-sm">
                  {weddingConfig.date.displayUpper}
                </p>
                <p className="mt-1 font-serif text-sm italic text-[#50091D]/85">
                  {weddingConfig.venue.name}
                </p>
              </motion.div>

              {/* Envelope Back Pocket */}
              <div className="absolute inset-0 z-0 rounded-2xl border border-[#C9A45C]/50 bg-[#3B0615] shadow-[0_25px_65px_rgba(0,0,0,0.7)]" />

              {/* Left & Right Envelope Side Folds */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-2xl"
              >
                <svg viewBox="0 0 500 340" preserveAspectRatio="none" className="h-full w-full">
                  {/* Left fold */}
                  <polygon
                    points="0,0 250,180 0,340"
                    fill="#4A081B"
                    stroke="rgba(201,164,92,0.35)"
                    strokeWidth="1.2"
                  />
                  {/* Right fold */}
                  <polygon
                    points="500,0 250,180 500,340"
                    fill="#430718"
                    stroke="rgba(201,164,92,0.35)"
                    strokeWidth="1.2"
                  />
                  {/* Bottom fold */}
                  <polygon
                    points="0,340 250,165 500,340"
                    fill="#50091D"
                    stroke="rgba(231,201,139,0.5)"
                    strokeWidth="1.5"
                  />
                </svg>

                {/* Subtle Floral / Ornamental Flourishes on Bottom Pocket */}
                <div className="absolute right-0 bottom-4 left-0 text-center">
                  <p className="font-display text-[11px] uppercase tracking-[0.28em] text-[#E7C98B]/80">
                    {weddingConfig.couple.monogram}
                  </p>
                  <p className="mt-1 font-hindi text-sm text-[#FFF8EA]/90">
                    {weddingConfig.auspiciousTitleHindi}
                  </p>
                </div>
              </div>

              {/* 3D Animated Top Envelope Flap */}
              <motion.div
                initial={{ rotateX: 0 }}
                animate={{ rotateX: isFlapOpen ? -175 : 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  transformOrigin: 'top center',
                  transformStyle: 'preserve-3d',
                  zIndex: isFlapOpen ? 5 : 30,
                }}
                className="pointer-events-none absolute inset-x-0 top-0 h-[56%]"
              >
                <svg viewBox="0 0 500 190" preserveAspectRatio="none" className="h-full w-full drop-shadow-xl">
                  <defs>
                    <linearGradient id="flapGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#650C25" />
                      <stop offset="50%" stopColor="#50091D" />
                      <stop offset="100%" stopColor="#3B0615" />
                    </linearGradient>
                  </defs>
                  <polygon
                    points="0,0 500,0 250,188"
                    fill="url(#flapGrad)"
                    stroke="#C9A45C"
                    strokeWidth="2"
                  />
                  <polygon
                    points="22,10 478,10 250,174"
                    fill="none"
                    stroke="rgba(231,201,139,0.35)"
                    strokeWidth="1"
                  />
                </svg>
              </motion.div>

              {/* Golden Wax Seal Button (Center of Flap Tip) */}
              <motion.button
                type="button"
                onClick={handleOpen}
                aria-label="Break golden wax seal and open invitation"
                initial={{ scale: 1, rotate: 0 }}
                animate={
                  isSealBroken
                    ? { scale: [1, 1.18, 0.7], rotate: [0, -12, 22], opacity: [1, 1, 0] }
                    : { scale: 1, rotate: 0, opacity: 1 }
                }
                transition={{ duration: 0.55, ease: 'easeInOut' }}
                className="animate-wax-pulse absolute top-[48%] left-1/2 z-40 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-[#FFF8EA]/60 bg-[radial-gradient(circle_at_30%_30%,#F6E3B4_0%,#C9A45C_55%,#8E6825_100%)] text-[#260711] transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C98B] sm:h-24 sm:w-24"
              >
                <span className="flex h-[82%] w-[82%] flex-col items-center justify-center rounded-full border border-[#50091D]/45 shadow-inner">
                  <span className="font-display text-sm font-bold tracking-widest text-[#3D0716] sm:text-base">
                    N&amp;A
                  </span>
                  <span className="font-hindi text-[10px] font-semibold text-[#50091D]">
                    शुभ विवाह
                  </span>
                </span>
              </motion.button>
            </div>

            {/* Couple Name & Primary Open CTA */}
            <div className="mt-7 text-center sm:mt-8">
              <p className="font-display text-2xl font-semibold uppercase tracking-[0.16em] text-[#E7C98B] sm:text-3xl">
                {weddingConfig.couple.groom.firstName} &amp; {weddingConfig.couple.bride.firstName}
              </p>
              <p className="mt-1 font-hindi text-sm text-[#FFF8EA]/80 sm:text-base">
                {weddingConfig.hindiTagline}
              </p>

              <motion.button
                type="button"
                onClick={handleOpen}
                disabled={stage !== 'sealed'}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-[#E7C98B]/80 bg-gradient-to-r from-[#B88D44] via-[#E7C98B] to-[#C9A45C] px-7 py-3.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-[#260711] shadow-[0_12px_30px_rgba(201,164,92,0.3)] transition-all hover:shadow-[0_14px_38px_rgba(231,201,139,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF8EA] disabled:cursor-default disabled:opacity-75 sm:px-8 sm:text-sm"
              >
                <Sparkles className="h-4 w-4 text-[#50091D]" />
                <span>Open Invitation | निमंत्रण खोलें</span>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
