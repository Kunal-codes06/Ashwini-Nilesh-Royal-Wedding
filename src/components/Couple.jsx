import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HeartHandshake } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import SectionHeading from './SectionHeading';

function CouplePortraitCard({ person, direction }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, x: direction === 'left' ? -30 : 30, y: 18 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="royal-burgundy-panel royal-gold-border group relative flex flex-col items-center overflow-hidden rounded-3xl p-6 text-center sm:p-8"
    >
      {/* Decorative Mughal Arch Portrait Frame */}
      <div className="relative w-full max-w-[300px]">
        <div className="mughal-arch-mask relative aspect-[3/4] overflow-hidden border-2 border-[#C9A45C]/65 bg-[#1B040C] p-2 shadow-[0_14px_35px_rgba(0,0,0,0.55)]">
          <div className="mughal-arch-mask relative h-full w-full overflow-hidden border border-[#E7C98B]/30">
            {!imageFailed ? (
              <img
                src={person.photo}
                alt={person.alt}
                loading="lazy"
                onError={() => setImageFailed(true)}
                className={`h-full w-full object-cover ${person.photoPosition || 'object-top'} transition-transform duration-700 group-hover:scale-105`}
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-[#260711] p-6 text-center">
                <span className="font-display text-2xl font-semibold uppercase tracking-[0.14em] text-[#E7C98B]">
                  {person.firstName}
                </span>
                <span className="mt-2 font-display text-xs uppercase tracking-[0.2em] text-[#C9A45C]">
                  Portrait Placeholder
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Role & Full Names */}
      <p className="mt-6 font-display text-xs uppercase tracking-[0.26em] text-[#C9A45C]">
        {person.roleLabel}
      </p>

      <h3 className="mt-2 font-display text-2xl font-semibold uppercase tracking-[0.16em] text-[#E7C98B] sm:text-3xl">
        {person.firstName}
      </h3>

      <p className="mt-2 font-display text-lg font-medium tracking-wide text-[#FFF8EA] sm:text-xl">
        {person.fullName}
      </p>

      <p className="mt-1.5 font-hindi text-sm text-[#E7C98B]/85 sm:text-base">
        {person.hindiName}
      </p>

      <div
        aria-hidden="true"
        className="my-4 h-[1px] w-20 bg-gradient-to-r from-transparent via-[#C9A45C]/70 to-transparent"
      />

      <p className="font-serif text-base italic text-[#FFF8EA]/80">
        {person.blessingNote}
      </p>
    </motion.article>
  );
}

/**
 * Bride & Groom Introduction Section.
 */
export default function Couple() {
  const { groom, bride } = weddingConfig.couple;

  return (
    <section
      id="couple"
      className="relative overflow-hidden bg-gradient-to-b from-[#260711] via-[#3A0717] to-[#260711] px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Groom & Bride • वर - वधू परिचय"
          title="The Royal Couple"
          hindiTitle="निलेश एवं अश्विनी"
          subtitle="Two souls united in tradition, grace, and lifelong devotion."
        />

        <div className="relative grid grid-cols-1 items-stretch gap-8 md:grid-cols-2 md:gap-10">
          <CouplePortraitCard person={groom} direction="left" />

          {/* Center Ornamental Union Crest on Desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 md:flex"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#E7C98B]/80 bg-[#50091D] text-[#E7C98B] shadow-[0_0_30px_rgba(201,164,92,0.35)]">
              <HeartHandshake className="h-7 w-7" />
            </div>
          </div>

          <CouplePortraitCard person={bride} direction="right" />
        </div>
      </div>
    </section>
  );
}
