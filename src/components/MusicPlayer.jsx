import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Music,
  Play,
  Pause,
  Volume2,
  VolumeX,
  ChevronUp,
  ChevronDown,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { useMusicPlayer } from '../hooks/useMusicPlayer';

/**
 * Floating Royal Background Music Player powered by the configured YouTube song.
 * - Visually hides the YouTube iframe offscreen while keeping audio playback functional.
 * - Starts playback strictly on visitor click (no forced autoplay).
 * - Provides Play/Pause and Music On/Off controls on mobile and desktop.
 */
export default function MusicPlayer() {
  const [isExpanded, setIsExpanded] = useState(false);

  const {
    musicInfo,
    playerElementId,
    isReady,
    isPlaying,
    isMusicOn,
    volume,
    errorMessage,
    isEmbeddingRestricted,
    setVolume,
    togglePlay,
    toggleMusicOnOff,
  } = useMusicPlayer();

  useEffect(() => {
    if (errorMessage) {
      setIsExpanded(true);
    }
  }, [errorMessage]);

  const statusText = errorMessage
    ? 'Playback unavailable'
    : !isMusicOn
    ? 'Music Off'
    : isPlaying
    ? 'Now Playing'
    : isReady
    ? 'Tap Play to listen'
    : 'Ready to play';

  return (
    <>
      {/* Visually hidden YouTube IFrame container (200x200 offscreen so browsers keep audio active) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 -left-[9999px] h-[200px] w-[200px] overflow-hidden opacity-[0.001]"
      >
        <div id={playerElementId} />
      </div>

      <aside
        aria-label="Royal Wedding Music Player"
        className="fixed right-3 bottom-3 z-40 max-w-[calc(100vw-1.5rem)] sm:right-6 sm:bottom-6"
      >
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="royal-burgundy-panel royal-gold-border mb-3 w-[310px] max-w-[calc(100vw-1.5rem)] rounded-3xl p-4 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-lg sm:w-[335px]"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-[#C9A45C]/25 pb-3">
                <div className="flex items-center gap-2">
                  <Music className="h-4 w-4 text-[#E7C98B]" />
                  <span className="font-display text-xs uppercase tracking-[0.2em] text-[#E7C98B]">
                    Royal Wedding Music
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsExpanded(false)}
                  aria-label="Minimize music player"
                  className="rounded-full p-1 text-[#FFF8EA]/70 hover:bg-[#50091D] hover:text-[#E7C98B]"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>

              {/* Song Info */}
              <div className="mt-3">
                <p className="font-serif text-base font-semibold text-[#FFF8EA]">
                  {musicInfo.title}
                </p>
                <p className="font-hindi text-xs text-[#E7C98B]/85">{musicInfo.hindiTitle}</p>
              </div>

              {/* Friendly Error / Embedding Restricted Message */}
              {errorMessage && (
                <div
                  role="alert"
                  className="mt-3 rounded-xl border border-[#C9A45C]/45 bg-[#1B040C]/90 p-3 text-xs text-[#FFF8EA]/90"
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E7C98B]" />
                    <p className="leading-relaxed">{errorMessage}</p>
                  </div>
                  <a
                    href={musicInfo.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1.5 font-display text-[11px] uppercase tracking-wider text-[#E7C98B] underline underline-offset-4 hover:text-[#FFF8EA]"
                  >
                    <span>Listen on YouTube</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              )}

              {/* Play/Pause, Music On/Off, and Volume */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={togglePlay}
                    disabled={Boolean(errorMessage && isEmbeddingRestricted)}
                    aria-label={isPlaying ? 'Pause music' : 'Play music'}
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-[#E7C98B] bg-gradient-to-br from-[#E7C98B] to-[#C9A45C] px-4 font-display text-[11px] font-bold uppercase tracking-wider text-[#260711] shadow-md transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-4 w-4" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" />
                        <span>Play</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={toggleMusicOnOff}
                    aria-pressed={isMusicOn}
                    aria-label={isMusicOn ? 'Turn music off' : 'Turn music on'}
                    className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-3.5 font-display text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                      isMusicOn
                        ? 'border-[#C9A45C]/65 bg-[#50091D]/85 text-[#E7C98B] hover:border-[#E7C98B]'
                        : 'border-[#C9A45C]/35 bg-[#1B040C]/85 text-[#FFF8EA]/75 hover:border-[#C9A45C]/70'
                    }`}
                  >
                    {isMusicOn ? (
                      <>
                        <Volume2 className="h-4 w-4" />
                        <span>On</span>
                      </>
                    ) : (
                      <>
                        <VolumeX className="h-4 w-4" />
                        <span>Off</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Volume Slider */}
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={isMusicOn ? volume : 0}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    aria-label="Music volume"
                    className="h-1.5 w-20 cursor-pointer accent-[#E7C98B]"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Compact Floating Music Pill Button */}
        <div className="flex items-center gap-1.5 rounded-full border border-[#C9A45C]/70 bg-[#260711]/94 p-1.5 pr-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.6)] backdrop-blur-md">
          {/* Play / Pause Button */}
          <button
            type="button"
            onClick={togglePlay}
            disabled={Boolean(errorMessage && isEmbeddingRestricted)}
            aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#E7C98B] to-[#C9A45C] text-[#260711] transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-45"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
          </button>

          {/* Expand / Track Label */}
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            aria-label="Open wedding music controls"
            className="flex items-center gap-1.5 px-1 text-left"
          >
            <div className="max-w-[118px] sm:max-w-[150px]">
              <p className="truncate font-display text-[11px] font-semibold tracking-wider text-[#E7C98B]">
                {musicInfo.title}
              </p>
              <p className="truncate text-[10px] text-[#FFF8EA]/75">{statusText}</p>
            </div>
            {isExpanded ? (
              <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#C9A45C]" />
            ) : (
              <ChevronUp className="h-3.5 w-3.5 shrink-0 text-[#C9A45C]" />
            )}
          </button>

          {/* Music On / Off Quick Toggle */}
          <button
            type="button"
            onClick={toggleMusicOnOff}
            aria-pressed={isMusicOn}
            aria-label={isMusicOn ? 'Turn music off' : 'Turn music on'}
            title={isMusicOn ? 'Music On (Click to turn Off)' : 'Music Off (Click to turn On)'}
            className={`flex h-8 items-center gap-1 rounded-full border px-2.5 font-display text-[10px] font-semibold uppercase tracking-wider transition-colors ${
              isMusicOn
                ? 'border-[#C9A45C]/55 bg-[#50091D]/85 text-[#E7C98B] hover:border-[#E7C98B]'
                : 'border-[#C9A45C]/30 bg-[#1B040C] text-[#FFF8EA]/70 hover:text-[#FFF8EA]'
            }`}
          >
            {isMusicOn ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span>{isMusicOn ? 'On' : 'Off'}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
