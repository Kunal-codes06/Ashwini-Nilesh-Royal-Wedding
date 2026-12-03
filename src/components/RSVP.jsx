import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Send, AlertCircle, MessageCircle } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { buildRsvpWhatsAppUrl, getSanitizedHostNumber } from '../utils/whatsapp';
import SectionHeading from './SectionHeading';

/**
 * WhatsApp-based Royal Wedding RSVP Section.
 * Validates inputs, respects missing host number gracefully, and never claims
 * submission before WhatsApp is actually launched.
 */
export default function RSVP() {
  const [guestName, setGuestName] = useState('');
  const [guestCount, setGuestCount] = useState('2');
  const [attendance, setAttendance] = useState('accept'); // 'accept' | 'decline'
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [whatsAppOpened, setWhatsAppOpened] = useState(false);

  const hostNumber = getSanitizedHostNumber();
  const isHostConfigured = Boolean(hostNumber);

  const validate = () => {
    const nextErrors = {};
    if (!guestName.trim() || guestName.trim().length < 2) {
      nextErrors.guestName = 'Please enter your full name (at least 2 characters).';
    }
    const countNum = Number(guestCount);
    if (!Number.isInteger(countNum) || countNum < 1 || countNum > 25) {
      nextErrors.guestCount = 'Please enter a valid number of guests (1 to 25).';
    }
    if (attendance !== 'accept' && attendance !== 'decline') {
      nextErrors.attendance = 'Please choose an attendance response.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setWhatsAppOpened(false);

    if (!isHostConfigured) return;
    if (!validate()) return;

    const url = buildRsvpWhatsAppUrl({
      guestName,
      guestCount,
      attendance,
      message,
    });

    if (!url) return;

    window.open(url, '_blank', 'noopener,noreferrer');
    setWhatsAppOpened(true);
  };

  return (
    <section
      id="rsvp"
      className="royal-damask-bg relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Kindly Respond • कृपया प्रत्युत्तर दें"
          title="Will You Join Our Celebration?"
          hindiTitle="क्या आप हमारे इस खास दिन में शामिल होंगे?"
          subtitle="Share your gracious confirmation with our families via WhatsApp."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="royal-burgundy-panel royal-gold-border rounded-3xl p-6 sm:p-10"
        >
          {!isHostConfigured && (
            <div
              role="status"
              className="mb-7 flex items-start gap-3 rounded-2xl border border-[#E7C98B]/45 bg-[#260711]/85 p-4 text-sm text-[#FFF8EA]/90"
            >
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#E7C98B]" />
              <div>
                <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#E7C98B]">
                  Host WhatsApp Number Not Configured Yet
                </p>
                <p className="mt-1 leading-relaxed text-[#FFF8EA]/80">
                  To activate WhatsApp RSVP submissions, add the host&apos;s phone number in{' '}
                  <code className="rounded bg-[#50091D] px-1.5 py-0.5 text-xs text-[#E7C98B]">
                    src/data/weddingConfig.js
                  </code>{' '}
                  (<span className="text-[#E7C98B]">whatsapp.hostNumber</span> —{' '}
                  {weddingConfig.whatsapp.countryCodeHint}).
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Guest Name */}
            <div>
              <label
                htmlFor="rsvp-guest-name"
                className="block font-display text-xs uppercase tracking-[0.18em] text-[#E7C98B]"
              >
                Guest Name • अतिथि का नाम *
              </label>
              <input
                id="rsvp-guest-name"
                type="text"
                value={guestName}
                onChange={(e) => {
                  setGuestName(e.target.value);
                  if (errors.guestName) setErrors((prev) => ({ ...prev, guestName: '' }));
                }}
                placeholder="Enter your full name"
                className="mt-2 w-full rounded-xl border border-[#C9A45C]/40 bg-[#1B040C]/80 px-4 py-3 text-sm text-[#FFF8EA] placeholder:text-[#FFF8EA]/40 focus:border-[#E7C98B] focus:outline-none focus:ring-1 focus:ring-[#E7C98B]"
              />
              {errors.guestName && (
                <p className="mt-1.5 text-xs text-rose-300">{errors.guestName}</p>
              )}
            </div>

            {/* Number of Guests */}
            <div>
              <label
                htmlFor="rsvp-guest-count"
                className="block font-display text-xs uppercase tracking-[0.18em] text-[#E7C98B]"
              >
                Number of Guests • अतिथियों की संख्या *
              </label>
              <input
                id="rsvp-guest-count"
                type="number"
                min="1"
                max="25"
                value={guestCount}
                onChange={(e) => {
                  setGuestCount(e.target.value);
                  if (errors.guestCount) setErrors((prev) => ({ ...prev, guestCount: '' }));
                }}
                className="mt-2 w-full rounded-xl border border-[#C9A45C]/40 bg-[#1B040C]/80 px-4 py-3 text-sm text-[#FFF8EA] focus:border-[#E7C98B] focus:outline-none focus:ring-1 focus:ring-[#E7C98B]"
              />
              {errors.guestCount && (
                <p className="mt-1.5 text-xs text-rose-300">{errors.guestCount}</p>
              )}
            </div>

            {/* Attendance Confirmation Buttons */}
            <div>
              <span className="block font-display text-xs uppercase tracking-[0.18em] text-[#E7C98B]">
                Attendance Confirmation • उपस्थिति की पुष्टि *
              </span>

              <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setAttendance('accept')}
                  aria-pressed={attendance === 'accept'}
                  className={`flex items-center justify-center gap-2.5 rounded-xl border px-4 py-3.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C98B] ${
                    attendance === 'accept'
                      ? 'border-[#E7C98B] bg-[#C9A45C]/20 text-[#FFF8EA] shadow-[0_0_20px_rgba(201,164,92,0.2)]'
                      : 'border-[#C9A45C]/30 bg-[#1B040C]/60 text-[#FFF8EA]/75 hover:border-[#C9A45C]/65'
                  }`}
                >
                  <CheckCircle2
                    className={`h-5 w-5 shrink-0 ${
                      attendance === 'accept' ? 'text-[#E7C98B]' : 'text-[#C9A45C]/60'
                    }`}
                  />
                  <div>
                    <span className="block font-display text-xs font-semibold uppercase tracking-wider">
                      Joyfully Accept
                    </span>
                    <span className="block font-hindi text-[11px] text-[#E7C98B]/90">
                      सादर स्वीकृत
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setAttendance('decline')}
                  aria-pressed={attendance === 'decline'}
                  className={`flex items-center justify-center gap-2.5 rounded-xl border px-4 py-3.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C98B] ${
                    attendance === 'decline'
                      ? 'border-[#E7C98B] bg-[#C9A45C]/20 text-[#FFF8EA] shadow-[0_0_20px_rgba(201,164,92,0.2)]'
                      : 'border-[#C9A45C]/30 bg-[#1B040C]/60 text-[#FFF8EA]/75 hover:border-[#C9A45C]/65'
                  }`}
                >
                  <XCircle
                    className={`h-5 w-5 shrink-0 ${
                      attendance === 'decline' ? 'text-[#E7C98B]' : 'text-[#C9A45C]/60'
                    }`}
                  />
                  <div>
                    <span className="block font-display text-xs font-semibold uppercase tracking-wider">
                      Regretfully Decline
                    </span>
                    <span className="block font-hindi text-[11px] text-[#E7C98B]/90">
                      उपस्थित होने में असमर्थ
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* Optional Blessings / Message */}
            <div>
              <label
                htmlFor="rsvp-message"
                className="block font-display text-xs uppercase tracking-[0.18em] text-[#E7C98B]"
              >
                Blessings or Message (Optional) • शुभकामना संदेश
              </label>
              <textarea
                id="rsvp-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your blessings or arrival note for Nilesh & Ashwini..."
                className="mt-2 w-full rounded-xl border border-[#C9A45C]/40 bg-[#1B040C]/80 px-4 py-3 text-sm text-[#FFF8EA] placeholder:text-[#FFF8EA]/40 focus:border-[#E7C98B] focus:outline-none focus:ring-1 focus:ring-[#E7C98B]"
              />
            </div>

            {/* Submit via WhatsApp */}
            <button
              type="submit"
              disabled={!isHostConfigured}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#E7C98B]/80 bg-gradient-to-r from-[#B88D44] via-[#E7C98B] to-[#C9A45C] px-6 py-4 font-display text-xs font-bold uppercase tracking-[0.18em] text-[#260711] shadow-[0_10px_28px_rgba(201,164,92,0.28)] transition-all hover:scale-[1.01] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF8EA] disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
            >
              <Send className="h-4 w-4" />
              <span>
                {isHostConfigured
                  ? 'Continue to WhatsApp RSVP • व्हाट्सऐप पर भेजें'
                  : 'Configure Host Number to Enable RSVP'}
              </span>
            </button>
          </form>

          {whatsAppOpened && (
            <div
              role="status"
              className="mt-6 flex items-start gap-3 rounded-2xl border border-[#E7C98B]/50 bg-[#1B040C]/85 p-4 text-sm text-[#FFF8EA]"
            >
              <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#E7C98B]" />
              <p className="leading-relaxed">
                WhatsApp has been opened with your pre-filled response. Please tap{' '}
                <strong className="text-[#E7C98B]">Send</strong> inside WhatsApp to deliver your
                RSVP to the families.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
