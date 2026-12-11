import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Share2, Link2, Check } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { weddingEvents } from '../data/weddingEvents';
import { buildShareInvitationUrl } from '../utils/whatsapp';
import SectionHeading from './SectionHeading';

/**
 * Draws a subtle decorative floral lotus corner ornament on the Canvas card.
 */
function drawCornerFloral(ctx, x, y, scaleX, scaleY) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scaleX, scaleY);

  ctx.strokeStyle = 'rgba(176, 114, 134, 0.55)';
  ctx.fillStyle = 'rgba(244, 194, 210, 0.45)';
  ctx.lineWidth = 1.6;

  const petals = [
    [0, 0, 26, -12, 46, 0, 26, 12],
    [0, 0, 12, -26, 0, -46, -12, -26],
    [0, 0, 28, -24, 38, -38, 24, -28],
  ];

  for (const [x0, y0, cx1, cy1, ex, ey, cx2, cy2] of petals) {
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(cx1, cy1, ex, ey);
    ctx.quadraticCurveTo(cx2, cy2, x0, y0);
    ctx.fill();
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(176, 132, 56, 0.72)';
  ctx.beginPath();
  ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(54, 0, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 54, 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Generates a high-resolution (1080x1780) Soft Pastel Pink (#FCE4EC)
 * Wedding Invitation Card PNG with pure black (#000000) royal serif typography,
 * exact Hindi couple names, separate Groom's Haldi & Bride's Haldi, Wedding, and Reception.
 */
async function generateRoyalInvitationPng() {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const width = 1080;
  const height = 1780;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // Soft pastel pink (#FCE4EC) subtle luxury card background
  const bgGrad = ctx.createRadialGradient(width / 2, height * 0.35, 90, width / 2, height / 2, 1060);
  bgGrad.addColorStop(0, '#FFF1F6');
  bgGrad.addColorStop(0.55, '#FCE4EC');
  bgGrad.addColorStop(1, '#F7D4E0');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle watermark floral mandala behind couple header
  ctx.save();
  ctx.translate(width / 2, 465);
  ctx.strokeStyle = 'rgba(186, 128, 147, 0.16)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 16; i++) {
    ctx.rotate((Math.PI * 2) / 16);
    ctx.beginPath();
    ctx.ellipse(0, -140, 30, 92, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // Outer & Inner Ornamental Borders complementing #FCE4EC
  const borderGrad = ctx.createLinearGradient(0, 0, width, height);
  borderGrad.addColorStop(0, '#A87832');
  borderGrad.addColorStop(0.5, '#C99B4B');
  borderGrad.addColorStop(1, '#9E6E2B');

  ctx.strokeStyle = borderGrad;
  ctx.lineWidth = 5;
  ctx.strokeRect(44, 44, width - 88, height - 88);

  ctx.strokeStyle = 'rgba(176, 114, 134, 0.65)';
  ctx.lineWidth = 2;
  ctx.strokeRect(64, 64, width - 128, height - 128);

  // Four Corner Floral Decorations (safely inside inner border)
  drawCornerFloral(ctx, 84, 84, 1, -1);
  drawCornerFloral(ctx, width - 84, 84, -1, -1);
  drawCornerFloral(ctx, 84, height - 84, 1, 1);
  drawCornerFloral(ctx, width - 84, height - 84, -1, 1);

  // Traditional Mughal Arch Outline
  ctx.save();
  ctx.strokeStyle = 'rgba(168, 120, 50, 0.42)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(106, 1670);
  ctx.lineTo(106, 395);
  ctx.quadraticCurveTo(106, 200, 326, 180);
  ctx.quadraticCurveTo(445, 165, 540, 108);
  ctx.quadraticCurveTo(635, 165, 754, 180);
  ctx.quadraticCurveTo(974, 200, 974, 395);
  ctx.lineTo(974, 1670);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();

  // All Typography strictly in Pure Black (#000000) — Royal Serif (no cursive)
  ctx.textAlign = 'center';
  ctx.fillStyle = '#000000';

  // Top Sacred Invocation
  ctx.font = '600 28px "Noto Serif Devanagari", Georgia, serif';
  ctx.fillText(weddingConfig.sacredInvocation, width / 2, 232, width - 220);

  ctx.font = '600 20px "Cinzel", Georgia, serif';
  ctx.fillText('ROYAL WEDDING INVITATION', width / 2, 286, width - 220);

  // Ornamental Divider Line with Center Diamond
  ctx.strokeStyle = 'rgba(168, 120, 50, 0.8)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(330, 322);
  ctx.lineTo(520, 322);
  ctx.moveTo(560, 322);
  ctx.lineTo(750, 322);
  ctx.stroke();

  ctx.fillStyle = '#B8863B';
  ctx.beginPath();
  ctx.moveTo(540, 312);
  ctx.lineTo(550, 322);
  ctx.lineTo(540, 332);
  ctx.lineTo(530, 322);
  ctx.closePath();
  ctx.fill();

  // Couple First Names (Groom First, Royal Serif — no cursive)
  ctx.fillStyle = '#000000';
  ctx.font = '700 64px "Cinzel", "Playfair Display", Georgia, serif';
  ctx.fillText(weddingConfig.couple.groom.firstName.toUpperCase(), width / 2, 400, width - 220);

  ctx.font = '600 36px "Playfair Display", "Cormorant Garamond", Georgia, serif';
  ctx.fillText('&', width / 2, 448);

  ctx.font = '700 64px "Cinzel", "Playfair Display", Georgia, serif';
  ctx.fillText(weddingConfig.couple.bride.firstName.toUpperCase(), width / 2, 514, width - 220);

  // Full English & Hindi Names (Groom First, Pure Black)
  ctx.font = '600 21px "Cinzel", Georgia, serif';
  ctx.fillText(`Groom: ${weddingConfig.couple.groom.fullName}`, width / 2, 574, width - 220);

  ctx.font = '600 22px "Noto Serif Devanagari", serif';
  ctx.fillText(`वर: ${weddingConfig.couple.groom.hindiName}`, width / 2, 608, width - 220);

  ctx.font = '600 21px "Cinzel", Georgia, serif';
  ctx.fillText(`Bride: ${weddingConfig.couple.bride.fullName}`, width / 2, 650, width - 220);

  ctx.font = '600 22px "Noto Serif Devanagari", serif';
  ctx.fillText(`वधू: ${weddingConfig.couple.bride.hindiName}`, width / 2, 684, width - 220);

  // Auspicious Hindi Title
  ctx.font = '700 30px "Noto Serif Devanagari", serif';
  ctx.fillText(weddingConfig.auspiciousTitleHindi, width / 2, 744, width - 220);

  // English & Hindi Invitation Messages
  ctx.font = '500 23px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('With the blessings of the Almighty and our elders,', width / 2, 792, width - 220);
  ctx.fillText('we cordially invite you to grace our wedding celebration.', width / 2, 824, width - 220);

  ctx.font = '500 19px "Noto Serif Devanagari", serif';
  ctx.fillText('ईश्वर की असीम कृपा एवं बड़ों के आशीर्वाद से', width / 2, 872, width - 220);
  ctx.fillText(
    `${weddingConfig.couple.groom.hindiName} एवं ${weddingConfig.couple.bride.hindiName} के शुभ विवाह में सादर आमंत्रण।`,
    width / 2,
    904,
    width - 230
  );

  // Helper to draw a ceremony box cleanly
  const drawCeremonyBox = (y, boxHeight, heading, lines) => {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.56)';
    ctx.strokeStyle = 'rgba(168, 120, 50, 0.72)';
    ctx.lineWidth = 1.8;
    ctx.fillRect(145, y, width - 290, boxHeight);
    ctx.strokeRect(145, y, width - 290, boxHeight);

    ctx.fillStyle = '#000000';
    ctx.font = '700 21px "Cinzel", Georgia, serif';
    ctx.fillText(heading, width / 2, y + 40, width - 330);

    ctx.font = '600 21px "Cormorant Garamond", Georgia, serif';
    lines.forEach((line, idx) => {
      ctx.fillText(line, width / 2, y + 78 + idx * 31, width - 330);
    });
  };

  // 1. Groom's Haldi (Date & Location ONLY — NO time)
  drawCeremonyBox(942, 114, "GROOM'S HALDI  •  10 FEBRUARY 2027", [
    'Location: At Home, Pandhurna',
  ]);

  // 2. Bride's Haldi (Date & Location ONLY — NO time)
  drawCeremonyBox(1076, 114, "BRIDE'S HALDI  •  10 FEBRUARY 2027", [
    'Location: At Home, Shendurjana Ghat',
  ]);

  // 3. Wedding (Date, Time & Complete Venue Address)
  drawCeremonyBox(1210, 146, 'WEDDING  •  11 FEBRUARY 2027  |  11:03 AM', [
    'Venue: Deendayal Hall, Nagar Palika School No. 02,',
    'Pusla Road, Shendurjana Ghat.',
  ]);

  // 4. Reception (Date, Time & Complete Venue Address)
  drawCeremonyBox(1376, 146, 'RECEPTION  •  12 FEBRUARY 2027  |  6:00 PM', [
    'Venue: Dhanush Evershine Lawn, Bhopal Road,',
    'Pandhurna.',
  ]);

  // Tagline Footer
  ctx.fillStyle = '#000000';
  ctx.font = 'italic 600 24px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(weddingConfig.tagline, width / 2, 1594, width - 240);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

/**
 * Downloadable & Shareable Digital Wedding Invitation Card Section.
 * Card surface uses soft pastel pink (#FCE4EC), pure black (#000000) non-cursive
 * royal serif typography, exact Hindi names, and separate Groom & Bride Haldi details.
 */
export default function InvitationCard() {
  const [isDownloading, setIsDownloading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleDownload = async () => {
    try {
      setIsDownloading(true);
      const blob = await generateRoyalInvitationPng();
      if (!blob) return;

      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = 'Nilesh-Ashwini-Royal-Wedding-Invitation.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(objectUrl);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      const input = document.createElement('input');
      input.value = window.location.href;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  const shareUrl = buildShareInvitationUrl();

  return (
    <section
      id="invitation-card"
      className="relative overflow-hidden bg-gradient-to-b from-[#260711] via-[#3A0717] to-[#260711] px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Keepsake E-Card • डिजिटल आमंत्रण पत्रिका"
          title="Digital Invitation Card"
          hindiTitle="शाही निमंत्रण पत्र"
          subtitle="Save our invitation keepsake or share this celebration with family & friends."
        />

        {/* Digital Invitation Card Preview (Soft Pastel Pink #FCE4EC + Pure Black #000000) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="relative mx-auto max-w-xl overflow-hidden rounded-[28px] border-[3px] border-[#B8863B] bg-[#FCE4EC] bg-[radial-gradient(circle_at_top,#FFF2F6_0%,#FCE4EC_60%,#F7D4E0_100%)] p-6 text-center text-[#000000] shadow-[0_25px_70px_rgba(0,0,0,0.6)] sm:p-10"
        >
          {/* Inner Ornamental Rose-Gold Double Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-[20px] border border-[#B07286]/60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[18px] rounded-[16px] border border-[#B8863B]/45"
          />

          {/* Subtle Floral Corner Ornaments */}
          <svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            className="pointer-events-none absolute top-5 left-5 h-10 w-10 text-[#B07286]/65 sm:h-12 sm:w-12"
            fill="none"
          >
            <path
              d="M6 6 C18 8, 28 18, 30 30 C18 28, 8 18, 6 6 Z"
              fill="rgba(244,194,210,0.55)"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M6 6 C22 6, 36 10, 44 18 C30 20, 16 16, 6 6 Z"
              fill="rgba(244,194,210,0.4)"
              stroke="#B8863B"
              strokeWidth="1"
            />
            <path
              d="M6 6 C6 22, 10 36, 18 44 C20 30, 16 16, 6 6 Z"
              fill="rgba(244,194,210,0.4)"
              stroke="#B8863B"
              strokeWidth="1"
            />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            className="pointer-events-none absolute top-5 right-5 h-10 w-10 -scale-x-100 text-[#B07286]/65 sm:h-12 sm:w-12"
            fill="none"
          >
            <path
              d="M6 6 C18 8, 28 18, 30 30 C18 28, 8 18, 6 6 Z"
              fill="rgba(244,194,210,0.55)"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M6 6 C22 6, 36 10, 44 18 C30 20, 16 16, 6 6 Z"
              fill="rgba(244,194,210,0.4)"
              stroke="#B8863B"
              strokeWidth="1"
            />
            <path
              d="M6 6 C6 22, 10 36, 18 44 C20 30, 16 16, 6 6 Z"
              fill="rgba(244,194,210,0.4)"
              stroke="#B8863B"
              strokeWidth="1"
            />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            className="pointer-events-none absolute bottom-5 left-5 h-10 w-10 -scale-y-100 text-[#B07286]/65 sm:h-12 sm:w-12"
            fill="none"
          >
            <path
              d="M6 6 C18 8, 28 18, 30 30 C18 28, 8 18, 6 6 Z"
              fill="rgba(244,194,210,0.55)"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M6 6 C22 6, 36 10, 44 18 C30 20, 16 16, 6 6 Z"
              fill="rgba(244,194,210,0.4)"
              stroke="#B8863B"
              strokeWidth="1"
            />
            <path
              d="M6 6 C6 22, 10 36, 18 44 C20 30, 16 16, 6 6 Z"
              fill="rgba(244,194,210,0.4)"
              stroke="#B8863B"
              strokeWidth="1"
            />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            className="pointer-events-none absolute right-5 bottom-5 h-10 w-10 -scale-x-100 -scale-y-100 text-[#B07286]/65 sm:h-12 sm:w-12"
            fill="none"
          >
            <path
              d="M6 6 C18 8, 28 18, 30 30 C18 28, 8 18, 6 6 Z"
              fill="rgba(244,194,210,0.55)"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M6 6 C22 6, 36 10, 44 18 C30 20, 16 16, 6 6 Z"
              fill="rgba(244,194,210,0.4)"
              stroke="#B8863B"
              strokeWidth="1"
            />
            <path
              d="M6 6 C6 22, 10 36, 18 44 C20 30, 16 16, 6 6 Z"
              fill="rgba(244,194,210,0.4)"
              stroke="#B8863B"
              strokeWidth="1"
            />
          </svg>

          <div className="relative z-10 px-2 py-4 text-[#000000]">
            <p className="font-hindi text-sm font-semibold text-[#000000] sm:text-base">
              {weddingConfig.sacredInvocation}
            </p>
            <p className="mt-2 font-display text-[11px] font-semibold uppercase tracking-[0.28em] text-[#000000]">
              Royal Wedding Invitation
            </p>

            {/* Ornamental Floral Divider */}
            <div aria-hidden="true" className="mx-auto my-5 flex items-center justify-center gap-2.5">
              <span className="h-[1px] w-14 bg-[#B8863B]/75" />
              <span className="h-2 w-2 rotate-45 bg-[#B8863B]" />
              <span className="h-[1px] w-14 bg-[#B8863B]/75" />
            </div>

            {/* Couple Names (Groom First, Royal Serif — Non-Cursive, Pure Black) */}
            <h3 className="flex flex-col items-center font-display text-3xl font-bold uppercase tracking-[0.16em] text-[#000000] sm:text-4xl">
              <span>{weddingConfig.couple.groom.firstName}</span>
              <span className="my-1 font-serif text-2xl font-semibold">&amp;</span>
              <span>{weddingConfig.couple.bride.firstName}</span>
            </h3>

            <div className="mt-4 flex flex-col items-center justify-center gap-2 text-[#000000]">
              <div>
                <p className="font-display text-xs font-semibold tracking-[0.08em] text-[#000000] sm:text-sm">
                  Groom: {weddingConfig.couple.groom.fullName}
                </p>
                <p className="font-hindi text-sm font-semibold text-[#000000]">
                  वर: {weddingConfig.couple.groom.hindiName}
                </p>
              </div>
              <div>
                <p className="font-display text-xs font-semibold tracking-[0.08em] text-[#000000] sm:text-sm">
                  Bride: {weddingConfig.couple.bride.fullName}
                </p>
                <p className="font-hindi text-sm font-semibold text-[#000000]">
                  वधू: {weddingConfig.couple.bride.hindiName}
                </p>
              </div>
            </div>

            <p className="mt-4 font-hindi text-xl font-bold text-[#000000]">
              {weddingConfig.auspiciousTitleHindi}
            </p>

            <p className="mx-auto mt-3 max-w-md font-serif text-base font-medium leading-relaxed text-[#000000] sm:text-lg">
              With the blessings of the Almighty and our elders, we cordially invite you to grace
              our wedding celebration.
            </p>
            <p className="mx-auto mt-2 max-w-md font-hindi text-sm font-medium leading-relaxed text-[#000000]">
              ईश्वर की असीम कृपा एवं बड़ों के आशीर्वाद से
              <br />
              {weddingConfig.couple.groom.hindiName} एवं {weddingConfig.couple.bride.hindiName} के शुभ
              विवाह में सादर आमंत्रण।
            </p>

            {/* Four Confirmed Ceremonies (Separate Groom's Haldi & Bride's Haldi without time, Wedding, Reception) */}
            <div className="mx-auto mt-6 space-y-3 text-[#000000]">
              {weddingEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-2xl border border-[#B8863B]/75 bg-white/55 px-4 py-3.5 text-[#000000] shadow-sm"
                >
                  <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#000000] sm:text-sm">
                    {ev.titleEnglish.replace(' Ceremony', '')}: {ev.date}
                    {ev.time ? ` | ${ev.time}` : ''}
                  </p>
                  <p className="mt-1 font-serif text-sm font-semibold leading-snug text-[#000000] sm:text-base">
                    {ev.id.includes('haldi') ? `Location: ${ev.venue}` : `Venue: ${ev.venue}`}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-5 font-serif text-sm font-semibold italic text-[#000000]">
              {weddingConfig.tagline}
            </p>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:flex-wrap sm:gap-4">
          <button
            type="button"
            onClick={handleDownload}
            disabled={isDownloading}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#E7C98B]/80 bg-gradient-to-r from-[#B88D44] via-[#E7C98B] to-[#C9A45C] px-7 py-3.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-[#260711] shadow-[0_10px_28px_rgba(201,164,92,0.28)] transition-transform hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF8EA] disabled:opacity-60 sm:w-auto"
          >
            <Download className="h-4 w-4" />
            <span>{isDownloading ? 'Preparing Card...' : 'Download Invitation'}</span>
          </button>

          <a
            href={shareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#C9A45C]/65 bg-[#50091D]/80 px-7 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#FFF8EA] transition-colors hover:border-[#E7C98B] hover:text-[#E7C98B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C98B] sm:w-auto"
          >
            <Share2 className="h-4 w-4 text-[#E7C98B]" />
            <span>Share on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#C9A45C]/65 bg-[#260711]/90 px-7 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#FFF8EA] transition-colors hover:border-[#E7C98B] hover:text-[#E7C98B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C98B] sm:w-auto"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#E7C98B]" />
                <span>Website Link Copied!</span>
              </>
            ) : (
              <>
                <Link2 className="h-4 w-4 text-[#E7C98B]" />
                <span>Copy Website Link</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
