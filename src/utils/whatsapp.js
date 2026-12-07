import { weddingConfig } from '../data/weddingConfig';

/**
 * Builds a shareable WhatsApp invitation link (opens WhatsApp contact picker).
 */
export function buildShareInvitationUrl(websiteUrl) {
  const currentUrl =
    websiteUrl || (typeof window !== 'undefined' ? window.location.href : '');

  const lines = [
    weddingConfig.sacredInvocation,
    `*${weddingConfig.title}*`,
    `${weddingConfig.tagline}`,
    `${weddingConfig.hindiTagline}`,
    ``,
    `Groom: ${weddingConfig.couple.groom.fullName}`,
    `Bride: ${weddingConfig.couple.bride.fullName}`,
    `Date: ${weddingConfig.date.display} | ${weddingConfig.date.timeDisplay}`,
    `Venue: ${weddingConfig.venue.address}`,
    ``,
    `With the blessings of our elders, you are cordially invited:`,
    currentUrl,
  ];

  return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
}
