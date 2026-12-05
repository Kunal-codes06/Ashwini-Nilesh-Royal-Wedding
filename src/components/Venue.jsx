import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Calendar } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import SectionHeading from './SectionHeading';

/**
 * Royal Wedding Venue Section.
 * Displays Shendurjhana Ghat and configurable Google Maps destination without inventing addresses.
 */
export default function Venue() {
  const { venue, date } = weddingConfig;

  const mapEmbedUrl = venue.coordinates
    ? `https://maps.google.com/maps?q=${venue.coordinates.lat},${venue.coordinates.lng}&z=15&output=embed`
    : `https://maps.google.com/maps?q=${encodeURIComponent(venue.address || venue.name)}&z=15&output=embed`;

  return (
    <section
      id="venue"
      className="relative overflow-hidden bg-gradient-to-b from-[#260711] via-[#3A0717] to-[#260711] px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Sacred Destination • पावन विवाह स्थल"
          title="Wedding Venue"
          hindiTitle="विवाह समारोह स्थल"
        />

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Venue Details Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="royal-burgundy-panel royal-gold-border flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-5"
          >
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A45C]/60 bg-[#260711]/80 text-[#E7C98B]">
                <MapPin className="h-6 w-6" />
              </div>

              <h3 className="mt-5 font-display text-2xl font-semibold tracking-wide text-[#E7C98B] sm:text-3xl">
                {venue.name}
              </h3>
              <p className="mt-1 font-hindi text-lg font-medium text-[#FFF8EA]/90">
                {venue.hindiName}
              </p>

              <div className="mt-5 flex items-center gap-2.5 text-sm text-[#FFF8EA]/90">
                <Calendar className="h-4 w-4 shrink-0 text-[#C9A45C]" />
                <span className="font-display tracking-wider">
                  {date.display} • {date.timeDisplay}
                </span>
              </div>

              <div className="my-5 h-[1px] w-24 bg-[#C9A45C]/45" />

              <p className="font-serif text-base leading-relaxed text-[#FFF8EA]/85 sm:text-lg">
                {venue.description}
              </p>
              <p className="mt-3 font-hindi text-sm leading-relaxed text-[#E7C98B]/85">
                {venue.hindiDescription}
              </p>

              <div className="mt-6 rounded-2xl border border-[#C9A45C]/30 bg-[#1B040C]/70 p-4">
                <p className="font-display text-[11px] uppercase tracking-[0.2em] text-[#C9A45C]">
                  Venue Address • पता
                </p>
                {venue.address ? (
                  <p className="mt-1.5 text-sm leading-relaxed text-[#FFF8EA]">
                    {venue.address}
                  </p>
                ) : (
                  <p className="mt-1.5 text-sm text-[#FFF8EA]/75">
                    Full street address will be updated soon. Use the map directions below for{' '}
                    <span className="text-[#E7C98B]">{venue.name}</span>.
                  </p>
                )}
              </div>
            </div>

            <div className="mt-7">
              <a
                href={venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#E7C98B]/80 bg-gradient-to-r from-[#B88D44] via-[#E7C98B] to-[#C9A45C] px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.18em] text-[#260711] shadow-[0_10px_28px_rgba(201,164,92,0.28)] transition-transform hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF8EA]"
              >
                <Navigation className="h-4 w-4" />
                <span>Get Directions • मार्ग देखें</span>
              </a>
            </div>
          </motion.div>

          {/* Royal Decorative Google Maps Frame */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="royal-gold-border relative min-h-[340px] overflow-hidden rounded-3xl bg-[#1A040B] p-3 sm:min-h-[420px] sm:p-4 lg:col-span-7"
          >
            <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#C9A45C]/40">
              <iframe
                title={`Map for ${venue.name}`}
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[320px] w-full border-0 grayscale-[18%] contrast-[1.05]"
                allowFullScreen
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
