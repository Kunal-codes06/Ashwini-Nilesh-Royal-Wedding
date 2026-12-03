import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Sparkles, Music, Flame, Crown, Clock, MapPin } from 'lucide-react';
import { weddingEvents, EVENT_SCHEDULE_TBD } from '../data/weddingEvents';
import SectionHeading from './SectionHeading';

const ICON_MAP = {
  Sun,
  Sparkles,
  Music,
  Flame,
  Crown,
};

function EventCard({ event, index }) {
  const [imageError, setImageError] = useState(false);
  const IconComponent = ICON_MAP[event.iconName] || Sparkles;

  const hasExactDate = Boolean(event.date);
  const hasExactTime = Boolean(event.time);

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay: index * 0.08 }}
      className="royal-burgundy-panel royal-gold-border group flex flex-col overflow-hidden rounded-3xl transition-transform duration-300 hover:-translate-y-1"
    >
      {/* Event Artwork */}
      <div className="relative aspect-[16/11] overflow-hidden border-b border-[#C9A45C]/30 bg-[#1B040C]">
        {!imageError ? (
          <img
            src={event.image}
            alt={event.imageAlt}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#260711] text-[#C9A45C]">
            <IconComponent className="h-10 w-10" />
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#260711]/85 via-transparent to-transparent" />

        {/* Floating Royal Icon Badge */}
        <div className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#E7C98B]/60 bg-[#260711]/85 text-[#E7C98B] shadow-lg backdrop-blur-sm">
          <IconComponent className="h-5 w-5" />
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-display text-xl font-semibold tracking-wide text-[#E7C98B] sm:text-2xl">
          {event.titleEnglish}
        </h3>
        <p className="mt-1 font-hindi text-base font-medium text-[#FFF8EA]/90">
          {event.titleHindi}
        </p>

        <p className="mt-4 font-serif text-base leading-relaxed text-[#FFF8EA]/85">
          {event.description}
        </p>
        <p className="mt-2 font-hindi text-sm leading-relaxed text-[#E7C98B]/80">
          {event.hindiDescription}
        </p>

        {/* Schedule Block — never invents unconfirmed timings */}
        <div className="mt-auto pt-5">
          <div className="rounded-2xl border border-[#C9A45C]/30 bg-[#1E040D]/70 p-4 text-sm">
            {hasExactDate && hasExactTime ? (
              <div className="space-y-1.5 text-[#FFF8EA]">
                <p className="flex items-center gap-2 font-display text-xs tracking-wider text-[#E7C98B]">
                  <Clock className="h-4 w-4 shrink-0" />
                  <span>
                    {event.date} • {event.time}
                  </span>
                </p>
                {event.venue && (
                  <p className="flex items-center gap-2 text-xs text-[#FFF8EA]/80">
                    <MapPin className="h-4 w-4 shrink-0 text-[#C9A45C]" />
                    <span>{event.venue}</span>
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-1">
                {hasExactDate && (
                  <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#FFF8EA]">
                    {event.date}
                    {event.venue ? ` • ${event.venue}` : ''}
                  </p>
                )}
                <p className="flex items-center gap-2 font-display text-xs uppercase tracking-[0.15em] text-[#E7C98B]">
                  <Clock className="h-3.5 w-3.5 shrink-0" />
                  <span>{EVENT_SCHEDULE_TBD.english}</span>
                </p>
                <p className="font-hindi text-xs text-[#C9A45C]">
                  {EVENT_SCHEDULE_TBD.hindi}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/**
 * Wedding Celebrations & Ceremonies Section.
 */
export default function WeddingEvents() {
  return (
    <section
      id="events"
      className="relative overflow-hidden bg-gradient-to-b from-[#260711] via-[#400819] to-[#260711] px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Royal Festivities • मांगलिक कार्यक्रम"
          title="Wedding Ceremonies"
          hindiTitle="विवाह उत्सव के कार्यक्रम"
          subtitle="Five sacred celebrations woven together in love, music, and tradition."
        />

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {weddingEvents.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
