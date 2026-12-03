import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Eye } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { useCountdown } from '../hooks/useCountdown';
import SectionHeading from './SectionHeading';

const AUTO_REVEAL_THRESHOLD = 0.45; // 45% scratched

/**
 * Draws the antique gold scratch foil coating onto the canvas.
 */
function paintGoldScratchFoil(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;

  const { width, height } = canvas;
  ctx.globalCompositeOperation = 'source-over';
  ctx.clearRect(0, 0, width, height);

  // Rich brushed antique gold base gradient
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, '#9E7630');
  grad.addColorStop(0.22, '#E7C98B');
  grad.addColorStop(0.48, '#C9A45C');
  grad.addColorStop(0.75, '#F5E0AC');
  grad.addColorStop(1, '#A47B34');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Subtle diagonal metallic foil grain lines
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 248, 234, 0.14)';
  ctx.lineWidth = 1;
  for (let i = -height; i < width + height; i += 14) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + height * 0.6, height);
    ctx.stroke();
  }
  ctx.restore();

  // Inner embossed royal border
  ctx.save();
  ctx.strokeStyle = 'rgba(80, 9, 29, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(12, 12, width - 24, height - 24);
  ctx.strokeStyle = 'rgba(255, 248, 234, 0.45)';
  ctx.lineWidth = 1;
  ctx.strokeRect(18, 18, width - 36, height - 36);
  ctx.restore();

  // Faint royal mandala motif in center of foil
  const cx = width / 2;
  const cy = height / 2;
  const radius = Math.min(width, height) * 0.32;
  ctx.save();
  ctx.strokeStyle = 'rgba(80, 9, 29, 0.22)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const angle = (Math.PI * 2 * i) / 12;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.ellipse(0, -radius * 0.55, radius * 0.16, radius * 0.38, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  // Engraved invitation text on gold foil
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#3B0615';
  ctx.font = `700 ${Math.max(14, Math.round(width * 0.032))}px "Cinzel", Georgia, serif`;
  ctx.fillText('SCRATCH TO REVEAL', cx, cy - 18);

  ctx.fillStyle = 'rgba(61, 7, 22, 0.88)';
  ctx.font = `600 ${Math.max(12, Math.round(width * 0.024))}px "Noto Serif Devanagari", serif`;
  ctx.fillText('यहाँ खुरचकर शुभ दिन देखें', cx, cy + 16);
  ctx.restore();
}

/**
 * Interactive Scratch-to-Reveal Wedding Countdown Section.
 * Supports desktop mouse, mobile touch (preventing accidental scrolling),
 * automatic reveal at 45% scratch progress, and an accessible Reveal button.
 */
export default function Countdown() {
  const { days, hours, minutes, seconds, isCelebrationStarted } = useCountdown();

  const [isRevealed, setIsRevealed] = useState(false);
  const [scratchedPercent, setScratchedPercent] = useState(0);

  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const lastMeasureTimeRef = useRef(0);
  const hasStartedScratchingRef = useRef(false);

  const units = [
    { label: 'Days', hindiLabel: 'दिन', value: days },
    { label: 'Hours', hindiLabel: 'घंटे', value: hours },
    { label: 'Minutes', hindiLabel: 'मिनट', value: minutes },
    { label: 'Seconds', hindiLabel: 'सेकंड', value: seconds },
  ];

  // Size canvas cleanly to match the countdown card container
  useEffect(() => {
    if (isRevealed) return undefined;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    const initCanvasSize = () => {
      // Avoid wiping an in-progress scratch if browser chrome resizes on mobile scroll
      if (hasStartedScratchingRef.current && canvas.width > 0 && canvas.height > 0) {
        return;
      }
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      canvas.width = Math.round(rect.width);
      canvas.height = Math.round(rect.height);
      paintGoldScratchFoil(canvas);
    };

    initCanvasSize();

    let resizeObserver;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        initCanvasSize();
      });
      resizeObserver.observe(container);
    }

    return () => {
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, [isRevealed]);

  const measureScratchedRatio = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || canvas.width === 0 || canvas.height === 0) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    const imageData = ctx.getImageData(0, 0, width, height).data;

    // Sample every 8th pixel (step = 32 bytes) for fast 60fps mobile performance
    let transparentPixels = 0;
    let sampledPixels = 0;
    for (let i = 3; i < imageData.length; i += 32) {
      sampledPixels += 1;
      if (imageData[i] < 128) {
        transparentPixels += 1;
      }
    }

    if (sampledPixels === 0) return;
    const ratio = transparentPixels / sampledPixels;
    const pct = Math.min(100, Math.round(ratio * 100));
    setScratchedPercent(pct);

    if (ratio >= AUTO_REVEAL_THRESHOLD) {
      isDrawingRef.current = false;
      setIsRevealed(true);
    }
  }, []);

  const getPointerPosition = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const eraseStroke = (from, to) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const radius = Math.max(24, Math.round(canvas.width * 0.06));
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const distance = Math.hypot(dx, dy);
    const steps = Math.max(1, Math.ceil(distance / (radius * 0.35)));

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = from.x + dx * t;
      const y = from.y + dy * t;

      const brush = ctx.createRadialGradient(x, y, radius * 0.25, x, y, radius);
      brush.addColorStop(0, 'rgba(0, 0, 0, 1)');
      brush.addColorStop(0.75, 'rgba(0, 0, 0, 0.92)');
      brush.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = brush;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  };

  const handlePointerDown = (e) => {
    if (isRevealed) return;
    e.preventDefault();
    hasStartedScratchingRef.current = true;
    isDrawingRef.current = true;

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore on unsupported synthetic events
    }

    const pos = getPointerPosition(e);
    lastPointRef.current = pos;
    eraseStroke(pos, pos);
    measureScratchedRatio();
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current || isRevealed) return;
    e.preventDefault();

    const pos = getPointerPosition(e);
    const prev = lastPointRef.current || pos;
    eraseStroke(prev, pos);
    lastPointRef.current = pos;

    const now = performance.now();
    if (now - lastMeasureTimeRef.current > 110) {
      lastMeasureTimeRef.current = now;
      measureScratchedRatio();
    }
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    measureScratchedRatio();
  };

  return (
    <section
      id="countdown"
      className="royal-damask-bg relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-4xl text-center">
        <SectionHeading
          eyebrow="Royal Surprise • शुभ घड़ी की प्रतीक्षा"
          title="Countdown to Forever"
          hindiTitle="शुभ विवाह काउंटडाउन"
          subtitle={`${weddingConfig.couple.groom.firstName} & ${weddingConfig.couple.bride.firstName} • ${weddingConfig.date.display}`}
        />

        {/* Scratch Prompt Above Card */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-6 space-y-1.5"
        >
          <p className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-[#E7C98B] sm:text-base">
            Scratch Here to Reveal the Wedding Countdown!
          </p>
          <p className="font-hindi text-base font-medium text-[#FFF8EA]/90 sm:text-lg">
            शादी की गिनती देखने के लिए यहाँ स्क्रैच करें!
          </p>
        </motion.div>

        {/* Ornamental Royal Scratch-Card Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="royal-burgundy-panel royal-gold-border relative mx-auto max-w-3xl overflow-hidden rounded-3xl p-4 sm:p-7"
        >
          {/* Corner Royal Filigree Accents */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 z-20 h-6 w-6 rounded-tl-lg border-t-2 border-l-2 border-[#E7C98B]/75"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 z-20 h-6 w-6 rounded-tr-lg border-t-2 border-r-2 border-[#E7C98B]/75"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 z-20 h-6 w-6 rounded-bl-lg border-b-2 border-l-2 border-[#E7C98B]/75"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-3 z-20 h-6 w-6 rounded-br-lg border-r-2 border-b-2 border-[#E7C98B]/75"
          />

          {/* Scratchable Surface + Live Countdown Underneath */}
          <div
            ref={containerRef}
            className="relative overflow-hidden rounded-2xl border border-[#C9A45C]/45 bg-[#20050E]/90 p-5 sm:p-8"
          >
            {/* Live Updating Countdown Layer (Always Running Underneath) */}
            <motion.div
              animate={
                isRevealed
                  ? { scale: [0.97, 1.02, 1], opacity: 1 }
                  : { scale: 1, opacity: 1 }
              }
              transition={{ duration: 0.65, ease: 'easeOut' }}
            >
              {isCelebrationStarted ? (
                <div className="py-6">
                  <Sparkles className="mx-auto h-8 w-8 text-[#E7C98B]" />
                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-wide text-[#E7C98B] sm:text-4xl">
                    {weddingConfig.date.postWeddingMessage}
                  </h3>
                  <p className="mt-2 font-hindi text-lg text-[#FFF8EA]/90">
                    {weddingConfig.date.postWeddingHindi}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-5">
                  {units.map((unit) => (
                    <div
                      key={unit.label}
                      className="flex flex-col items-center justify-center rounded-2xl border border-[#C9A45C]/40 bg-[#50091D]/65 px-3 py-5 shadow-inner sm:py-7"
                    >
                      <span className="font-display text-3xl font-semibold tracking-wider text-[#E7C98B] tabular-nums sm:text-5xl">
                        {String(unit.value).padStart(2, '0')}
                      </span>
                      <span className="mt-1.5 font-display text-[11px] uppercase tracking-[0.24em] text-[#FFF8EA]/90 sm:text-xs">
                        {unit.label}
                      </span>
                      <span className="mt-1 font-hindi text-xs text-[#C9A45C]">
                        {unit.hindiLabel}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Antique Gold Interactive HTML5 Scratch Canvas Overlay */}
            <AnimatePresence>
              {!isRevealed && (
                <motion.canvas
                  key="scratch-gold-canvas"
                  ref={canvasRef}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  style={{ touchAction: 'none' }}
                  aria-label="Scratchable gold layer covering the wedding countdown"
                  className="absolute inset-0 z-10 h-full w-full cursor-crosshair select-none rounded-2xl"
                />
              )}
            </AnimatePresence>
          </div>

          {/* Post-Reveal Celebration Message OR Progress + Accessible Button */}
          <AnimatePresence mode="wait">
            {isRevealed ? (
              <motion.div
                key="countdown-revealed-banner"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="mt-5 flex flex-col items-center gap-1"
              >
                <div className="inline-flex items-center gap-2 text-[#E7C98B]">
                  <Sparkles className="h-4 w-4" />
                  <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] sm:text-base">
                    Our Special Day Is Getting Closer!
                  </p>
                  <Sparkles className="h-4 w-4" />
                </div>
                <p className="font-hindi text-base font-medium text-[#FFF8EA]/90">
                  हमारा खास दिन नजदीक आ रहा है!
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="countdown-scratch-controls"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-5 flex flex-col items-center justify-between gap-3 sm:flex-row"
              >
                <p className="font-serif text-sm italic text-[#E7C98B]/85">
                  {scratchedPercent > 0
                    ? `Revealed ${scratchedPercent}% — keep scratching to auto-reveal at 45%`
                    : 'Use your mouse or finger to scratch the golden foil'}
                </p>

                <button
                  type="button"
                  onClick={() => setIsRevealed(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E7C98B]/75 bg-gradient-to-r from-[#B88D44] via-[#E7C98B] to-[#C9A45C] px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-[#260711] shadow-[0_6px_20px_rgba(201,164,92,0.28)] transition-transform hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF8EA]"
                >
                  <Eye className="h-4 w-4" />
                  <span>Reveal Countdown</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <p className="mt-6 font-serif text-sm italic text-[#C9A45C]/80">
          Synchronized with wedding venue local time ({weddingConfig.date.timezone})
        </p>
      </div>
    </section>
  );
}
