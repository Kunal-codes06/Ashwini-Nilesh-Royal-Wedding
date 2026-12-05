import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Flame, Crown, Calendar, Clock, MapPin, Sparkles } from 'lucide-react';
import { weddingEvents } from '../data/weddingEvents';
import SectionHeading from './SectionHeading';

const ICON_MAP = {
  Sun,
  Flame,
  Crown,
};

function EventCard({ event, index }) {
  const [imageError, setImageError] = useState(false);
  const IconComponent = ICON_MAP[event.iconName] || Sparkles;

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

        {/* Event Date, Optional Time (omitted for Haldi), and Full Venue Address */}
        <div className="mt-auto pt-5">
          <div className="space-y-2.5 rounded-2xl border border-[#C9A45C]/35 bg-[#1E040D]/75 p-4 text-sm text-[#FFF8EA]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <p className="flex items-center gap-2 font-display text-xs font-semibold tracking-wider text-[#E7C98B]">
                <Calendar className="h-4 w-4 shrink-0" />
                <span>{event.date}</span>
              </p>

              {event.time && (
                <p className="flex items-center gap-1.5 font-display text-xs font-semibold tracking-wider text-[#FFF8EA]">
                  <Clock className="h-4 w-4 shrink-0 text-[#C9A45C]" />
                  <span>{event.time}</span>
                </p>
              )}
            </div>

            <p className="flex items-start gap-2 text-xs leading-relaxed text-[#FFF8EA]/90 sm:text-sm">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" />
              <span>{event.venue}</span>
            </p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/**
 * Wedding Celebrations & Ceremonies Section (Haldi, Wedding, Reception).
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
          subtitle="Three sacred celebrations woven together in love, blessings, and tradition."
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
