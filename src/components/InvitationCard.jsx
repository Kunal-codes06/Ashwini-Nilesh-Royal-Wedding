import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Share2, Link2, Check } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { buildShareInvitationUrl } from '../utils/whatsapp';
import SectionHeading from './SectionHeading';

/**
 * Generates a high-resolution (1080x1440) Royal Burgundy & Antique Gold
 * Wedding Invitation Card PNG using HTML5 Canvas for universal browser compatibility.
 */
async function generateRoyalInvitationPng() {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const width = 1080;
  const height = 1440;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // Deep royal burgundy radial background
  const bgGrad = ctx.createRadialGradient(width / 2, height * 0.42, 80, width / 2, height / 2, 920);
  bgGrad.addColorStop(0, '#6B0D28');
  bgGrad.addColorStop(0.55, '#50091D');
  bgGrad.addColorStop(1, '#260711');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Outer & Inner Golden Ornamental Borders
  const goldGrad = ctx.createLinearGradient(0, 0, width, height);
  goldGrad.addColorStop(0, '#B88D44');
  goldGrad.addColorStop(0.5, '#E7C98B');
  goldGrad.addColorStop(1, '#C9A45C');

  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 5;
  ctx.strokeRect(42, 42, width - 84, height - 84);

  ctx.lineWidth = 2;
  ctx.strokeRect(62, 62, width - 124, height - 124);

  // Mughal Arch Outline
  ctx.save();
  ctx.strokeStyle = 'rgba(231, 201, 139, 0.42)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(130, 1310);
  ctx.lineTo(130, 420);
  ctx.quadraticCurveTo(130, 210, 340, 190);
  ctx.quadraticCurveTo(450, 175, 540, 115);
  ctx.quadraticCurveTo(630, 175, 740, 190);
  ctx.quadraticCurveTo(950, 210, 950, 420);
  ctx.lineTo(950, 1310);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();

  // Top Sacred Invocation
  ctx.textAlign = 'center';
  ctx.fillStyle = '#E7C98B';
  ctx.font = '600 30px "Noto Serif Devanagari", Georgia, serif';
  ctx.fillText(weddingConfig.sacredInvocation, width / 2, 265);

  ctx.fillStyle = '#FFF8EA';
  ctx.font = '500 22px "Cinzel", Georgia, serif';
  ctx.fillText('ROYAL WEDDING INVITATION', width / 2, 330);

  // Divider Line
  ctx.strokeStyle = '#C9A45C';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(350, 365);
  ctx.lineTo(730, 365);
  ctx.stroke();

  // Couple Names (Groom First)
  ctx.fillStyle = '#E7C98B';
  ctx.font = '400 104px "Great Vibes", Georgia, cursive';
  ctx.fillText(weddingConfig.couple.groom.firstName, width / 2, 500);

  ctx.fillStyle = '#C9A45C';
  ctx.font = '400 62px "Great Vibes", Georgia, cursive';
  ctx.fillText('&', width / 2, 575);

  ctx.fillStyle = '#E7C98B';
  ctx.font = '400 104px "Great Vibes", Georgia, cursive';
  ctx.fillText(weddingConfig.couple.bride.firstName, width / 2, 670);

  // Full Names (Groom First)
  ctx.fillStyle = '#FFF8EA';
  ctx.font = '500 24px "Cinzel", Georgia, serif';
  ctx.fillText(weddingConfig.couple.groom.fullName, width / 2, 745, width - 200);
  ctx.fillText(weddingConfig.couple.bride.fullName, width / 2, 785, width - 200);

  // Auspicious Hindi Title
  ctx.fillStyle = '#E7C98B';
  ctx.font = '600 34px "Noto Serif Devanagari", serif';
  ctx.fillText(weddingConfig.auspiciousTitleHindi, width / 2, 860, width - 200);

  // Invitation Messages
  ctx.fillStyle = 'rgba(255, 248, 234, 0.92)';
  ctx.font = '400 26px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('With the blessings of the Almighty and our elders,', width / 2, 930, width - 200);
  ctx.fillText('we cordially invite you to grace our wedding celebration.', width / 2, 968, width - 200);

  ctx.fillStyle = '#E7C98B';
  ctx.font = '400 23px "Noto Serif Devanagari", serif';
  ctx.fillText('ईश्वर की असीम कृपा एवं बड़ों के आशीर्वाद से निलेश एवं अश्विनी के शुभ विवाह में सादर आमंत्रण।', width / 2, 1030, width - 220);

  // Date & Venue Box
  ctx.strokeStyle = 'rgba(201, 164, 92, 0.65)';
  ctx.fillStyle = 'rgba(38, 7, 17, 0.65)';
  ctx.lineWidth = 2;
  ctx.fillRect(210, 1085, width - 420, 145);
  ctx.strokeRect(210, 1085, width - 420, 145);

  ctx.fillStyle = '#E7C98B';
  ctx.font = '600 30px "Cinzel", Georgia, serif';
  ctx.fillText(weddingConfig.date.displayUpper, width / 2, 1148);

  ctx.fillStyle = '#FFF8EA';
  ctx.font = '500 26px "Cinzel", Georgia, serif';
  ctx.fillText(weddingConfig.venue.name.toUpperCase(), width / 2, 1198);

  // Tagline Footer
  ctx.fillStyle = '#C9A45C';
  ctx.font = 'italic 24px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(weddingConfig.tagline, width / 2, 1280);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

/**
 * Downloadable & Shareable Digital Royal Wedding Invitation Card Section.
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
      // Fallback for older webviews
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
          subtitle="Save our royal invitation keepsake or share this celebration with family & friends."
        />

        {/* Digital Invitation Card Preview */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="relative mx-auto max-w-xl overflow-hidden rounded-[28px] border-2 border-[#C9A45C]/75 bg-[radial-gradient(circle_at_top,#6B0D28_0%,#50091D_50%,#260711_100%)] p-6 text-center shadow-[0_25px_70px_rgba(0,0,0,0.65)] sm:p-10"
        >
          {/* Inner Golden Ornamental Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-[20px] border border-[#E7C98B]/40"
          />

          <div className="relative z-10 py-3">
            <p className="font-hindi text-sm font-medium text-[#E7C98B] sm:text-base">
              {weddingConfig.sacredInvocation}
            </p>
            <p className="mt-2 font-display text-[11px] uppercase tracking-[0.3em] text-[#FFF8EA]/80">
              Royal Wedding Invitation
            </p>

            <div className="mx-auto my-5 h-[1px] w-28 bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent" />

            <h3 className="font-script text-5xl text-[#E7C98B] sm:text-6xl">
              {weddingConfig.couple.groom.firstName} &amp; {weddingConfig.couple.bride.firstName}
            </h3>

            <p className="mt-3 font-display text-xs tracking-[0.12em] text-[#FFF8EA]/90 sm:text-sm">
              {weddingConfig.couple.groom.fullName}
              <span className="mx-2 text-[#C9A45C]">•</span>
              {weddingConfig.couple.bride.fullName}
            </p>

            <p className="mt-4 font-hindi text-xl font-medium text-[#E7C98B]">
              {weddingConfig.auspiciousTitleHindi}
            </p>

            <p className="mx-auto mt-4 max-w-md font-serif text-base italic leading-relaxed text-[#FFF8EA]/90 sm:text-lg">
              With the blessings of the Almighty and our elders, we cordially invite you to grace
              our wedding celebration.
            </p>
            <p className="mx-auto mt-2 max-w-md font-hindi text-sm leading-relaxed text-[#E7C98B]/90">
              ईश्वर की असीम कृपा एवं बड़ों के आशीर्वाद से निलेश एवं अश्विनी के शुभ विवाह में सादर आमंत्रण।
            </p>

            <div className="mx-auto mt-6 max-w-sm rounded-2xl border border-[#C9A45C]/55 bg-[#260711]/75 px-5 py-4">
              <p className="font-display text-sm font-semibold tracking-[0.22em] text-[#E7C98B]">
                {weddingConfig.date.displayUpper}
              </p>
              <p className="mt-1 font-display text-xs uppercase tracking-[0.2em] text-[#FFF8EA]/90">
                {weddingConfig.venue.name}
              </p>
            </div>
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
