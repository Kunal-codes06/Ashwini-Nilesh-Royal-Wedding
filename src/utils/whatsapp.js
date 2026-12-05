import { weddingConfig } from '../data/weddingConfig';

/**
 * Sanitizes and validates a configured WhatsApp phone number.
 */
export function getSanitizedHostNumber(rawNumber = weddingConfig.whatsapp.hostNumber) {
  const digits = String(rawNumber || '').replace(/\D/g, '');
  return digits.length >= 10 ? digits : '';
}

/**
 * Builds a properly encoded WhatsApp RSVP URL for the configured host number.
 */
export function buildRsvpWhatsAppUrl({ guestName, guestCount, attendance, message }) {
  const hostNumber = getSanitizedHostNumber();
  if (!hostNumber) return null;

  const statusText =
    attendance === 'accept'
      ? 'Joyfully Accept (सादर स्वीकृत)'
      : 'Regretfully Decline (असमर्थता सहित क्षमाप्रार्थी)';

  const lines = [
    `॥ श्री गणेशाय नमः ॥`,
    `Royal Wedding RSVP — ${weddingConfig.couple.groom.firstName} & ${weddingConfig.couple.bride.firstName}`,
    ``,
    `Guest Name: ${guestName.trim()}`,
    `Number of Guests: ${guestCount}`,
    `Response: ${statusText}`,
  ];

  if (message && message.trim()) {
    lines.push(`Blessings / Message: ${message.trim()}`);
  }

  lines.push(``);
  lines.push(`Date: ${weddingConfig.date.display} | ${weddingConfig.date.timeDisplay}`);
  lines.push(`Venue: ${weddingConfig.venue.address}`);

  const encodedText = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${hostNumber}?text=${encodedText}`;
}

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
