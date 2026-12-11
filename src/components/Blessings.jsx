import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../data/weddingConfig';
import SectionHeading from './SectionHeading';

/**
 * Traditional Indian Wedding Ganesh Vandana & Blessings Section.
 */
export default function Blessings() {
  return (
    <section
      id="blessings"
      className="royal-damask-bg relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Sacred Invocation • पावन आमंत्रण"
          title="Divine Blessings"
          hindiTitle="मंगल आशीर्वाद"
        />

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="royal-burgundy-panel royal-gold-border relative overflow-hidden rounded-3xl px-6 py-10 text-center sm:px-12 sm:py-14"
        >
          {/* Corner Ornamental Gold Accents */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-4 h-8 w-8 rounded-tl-xl border-t-2 border-l-2 border-[#C9A45C]/65"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-4 h-8 w-8 rounded-tr-xl border-t-2 border-r-2 border-[#C9A45C]/65"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-4 h-8 w-8 rounded-bl-xl border-b-2 border-l-2 border-[#C9A45C]/65"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 bottom-4 h-8 w-8 rounded-br-xl border-r-2 border-b-2 border-[#C9A45C]/65"
          />

          {/* Ganesh Emblem */}
          <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full border border-[#C9A45C]/40 bg-[#260711]/70 p-2 shadow-[0_0_40px_rgba(201,164,92,0.18)] sm:h-36 sm:w-36">
            <img
              src={weddingConfig.images.ganeshEmblem}
              alt="Auspicious Shri Ganesh Emblem"
              className="h-full w-full object-contain"
              loading="lazy"
            />
          </div>

          {/* Traditional Sanskrit Blessing */}
          <p className="mt-6 font-hindi text-base font-medium leading-relaxed text-[#E7C98B] sm:text-lg">
            {weddingConfig.blessings.sanskritShloka}
          </p>

          <div
            aria-hidden="true"
            className="mx-auto my-7 h-[1px] w-32 bg-gradient-to-r from-transparent via-[#C9A45C]/70 to-transparent"
          />

          {/* Hindi Wedding Invitation Message */}
          <div className="mx-auto max-w-2xl space-y-3 font-hindi text-base leading-relaxed text-[#FFF8EA]/95 sm:text-lg">
            <p className="text-lg font-semibold text-[#E7C98B] sm:text-xl">
              श्री गणेशाय नमः।
            </p>
            <p>
              ईश्वर की असीम कृपा एवं बड़ों के आशीर्वाद से
              <br className="hidden sm:inline" /> हम आपको{' '}
              <span className="font-semibold text-[#E7C98B]">
                निलेश रामभाऊ जी सांबारे
              </span>{' '}
              एवं{' '}
              <span className="font-semibold text-[#E7C98B]">
                अश्विनी प्रभाकरराव जी वंजारी
              </span>
              <br className="hidden sm:inline" /> के शुभ विवाह समारोह में सादर आमंत्रित करते हैं।
            </p>
            <p className="text-[#FFF8EA]/85">
              आपकी उपस्थिति हमारे लिए सौभाग्य और आनंद का विषय होगी।
            </p>
          </div>

          <div
            aria-hidden="true"
            className="mx-auto my-7 h-[1px] w-24 bg-gradient-to-r from-transparent via-[#C9A45C]/50 to-transparent"
          />

          {/* English Wedding Invitation Message */}
          <div className="mx-auto max-w-2xl space-y-3 font-serif text-lg leading-relaxed text-[#FFF8EA]/90 sm:text-xl">
            <p>
              With the blessings of the Almighty and our elders, we cordially invite you to
              celebrate the wedding of Nilesh &amp; Ashwini.
            </p>
            <p className="italic text-[#E7C98B]/90">
              Your presence and blessings will make our celebration truly special.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
