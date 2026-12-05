import React from 'react';
import { ArrowUp, Share2, MailOpen } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { buildShareInvitationUrl } from '../utils/whatsapp';

/**
 * Minimal & Elegant Royal Footer.
 */
export default function Footer({ onReplayEnvelope }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const shareUrl = buildShareInvitationUrl();

  return (
    <footer className="border-t border-[#C9A45C]/30 bg-[#1B040B] px-4 py-12 text-[#FFF8EA] sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
        {/* Couple Summary */}
        <div>
          <p className="font-display text-xl font-semibold uppercase tracking-[0.14em] text-[#E7C98B]">
            {weddingConfig.couple.groom.firstName} &amp; {weddingConfig.couple.bride.firstName}
          </p>
          <p className="mt-1 font-display text-xs uppercase tracking-[0.2em] text-[#FFF8EA]/80">
            {weddingConfig.date.display} • {weddingConfig.venue.name}
          </p>
          <p className="mt-1 font-hindi text-xs text-[#C9A45C]">
            {weddingConfig.hindiTagline}
          </p>
        </div>

        {/* Quick Navigation */}
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {weddingConfig.navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="font-display text-xs uppercase tracking-[0.18em] text-[#FFF8EA]/80 transition-colors hover:text-[#E7C98B]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions: Share, Replay Envelope, Back to Top */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={shareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#C9A45C]/50 bg-[#50091D]/60 px-4 py-2 font-display text-[11px] uppercase tracking-[0.16em] text-[#E7C98B] transition-colors hover:border-[#E7C98B]"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>Share Invitation</span>
          </a>

          {onReplayEnvelope && (
            <button
              type="button"
              onClick={onReplayEnvelope}
              className="inline-flex items-center gap-2 rounded-full border border-[#C9A45C]/35 bg-[#260711] px-4 py-2 font-display text-[11px] uppercase tracking-[0.16em] text-[#FFF8EA]/85 transition-colors hover:border-[#E7C98B] hover:text-[#E7C98B]"
            >
              <MailOpen className="h-3.5 w-3.5 text-[#C9A45C]" />
              <span>Replay Envelope</span>
            </button>
          )}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E7C98B]/60 bg-[#260711] px-4 py-2 font-display text-[11px] uppercase tracking-[0.16em] text-[#E7C98B] transition-colors hover:bg-[#50091D]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
