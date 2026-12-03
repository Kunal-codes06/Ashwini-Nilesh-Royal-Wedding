import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Music,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  ChevronUp,
  ChevronDown,
  AlertTriangle,
} from 'lucide-react';
import { useMusicPlayer } from '../hooks/useMusicPlayer';

/**
 * Floating Royal Background Music Player.
 * Supports 3 selectable categories, graceful handling for missing MP3 files,
 * and strict user-initiated playback.
 */
export default function MusicPlayer() {
  const [isExpanded, setIsExpanded] = useState(false);

  const {
    tracks,
    currentIndex,
    currentTrack,
    currentStatus,
    trackAvailability,
    isPlaying,
    isMuted,
    volume,
    playbackError,
    setVolume,
    togglePlay,
    nextTrack,
    prevTrack,
    selectTrack,
    toggleMute,
  } = useMusicPlayer();

  const isCurrentMissing = currentStatus === 'missing';

  return (
    <aside
      aria-label="Royal Wedding Music Player"
      className="fixed right-4 bottom-4 z-40 max-w-[calc(100vw-2rem)] sm:right-6 sm:bottom-6"
    >
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="royal-burgundy-panel royal-gold-border mb-3 w-[320px] max-w-[calc(100vw-2rem)] rounded-3xl p-4 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-lg sm:w-[340px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#C9A45C]/25 pb-3">
              <div className="flex items-center gap-2">
                <Music className="h-4 w-4 text-[#E7C98B]" />
                <span className="font-display text-xs uppercase tracking-[0.2em] text-[#E7C98B]">
                  Royal Melodies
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

            {/* Active Track Info */}
            <div className="mt-3">
              <p className="font-serif text-base font-semibold text-[#FFF8EA]">
                {currentTrack.title}
              </p>
              <p className="font-hindi text-xs text-[#E7C98B]/85">
                {currentTrack.hindiTitle}
              </p>
            </div>

            {/* Missing Track Notice */}
            {(isCurrentMissing || playbackError) && (
              <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#C9A45C]/40 bg-[#1B040C]/85 p-2.5 text-xs text-[#FFF8EA]/85">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#E7C98B]" />
                <p className="leading-snug">
                  Track unavailable. Add MP3 file at{' '}
                  <code className="text-[11px] text-[#E7C98B]">
                    {currentTrack.expectedFilename}
                  </code>
                  .
                </p>
              </div>
            )}

            {/* Playback Controls */}
            <div className="mt-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevTrack}
                  aria-label="Previous track"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A45C]/40 bg-[#260711]/80 text-[#FFF8EA] transition-colors hover:border-[#E7C98B] hover:text-[#E7C98B]"
                >
                  <SkipBack className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={togglePlay}
                  disabled={isCurrentMissing}
                  aria-label={isPlaying ? 'Pause music' : 'Play music'}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E7C98B] bg-gradient-to-br from-[#E7C98B] to-[#C9A45C] text-[#260711] shadow-md transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {isPlaying ? (
                    <Pause className="h-5 w-5" />
                  ) : (
                    <Play className="ml-0.5 h-5 w-5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={nextTrack}
                  aria-label="Next track"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A45C]/40 bg-[#260711]/80 text-[#FFF8EA] transition-colors hover:border-[#E7C98B] hover:text-[#E7C98B]"
                >
                  <SkipForward className="h-4 w-4" />
                </button>
              </div>

              {/* Mute & Volume Slider */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#E7C98B] hover:bg-[#260711]/70"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="h-4 w-4" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  aria-label="Volume control"
                  className="h-1.5 w-20 cursor-pointer accent-[#E7C98B]"
                />
              </div>
            </div>

            {/* Selectable Music Categories */}
            <div className="mt-4 space-y-1.5 border-t border-[#C9A45C]/25 pt-3">
              <p className="font-display text-[10px] uppercase tracking-[0.22em] text-[#C9A45C]">
                Select Category
              </p>
              {tracks.map((track, idx) => {
                const status = trackAvailability[track.id];
                const isMissing = status === 'missing';
                const isSelected = idx === currentIndex;

                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => selectTrack(idx)}
                    aria-disabled={isMissing}
                    className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                      isSelected
                        ? 'border-[#E7C98B]/70 bg-[#50091D]/90 text-[#FFF8EA]'
                        : 'border-transparent bg-[#1E040D]/55 text-[#FFF8EA]/80 hover:border-[#C9A45C]/30'
                    } ${isMissing ? 'opacity-60' : ''}`}
                  >
                    <div className="min-w-0 pr-2">
                      <p className="truncate font-medium">{track.title}</p>
                      <p className="truncate font-hindi text-[11px] text-[#C9A45C]">
                        {track.hindiTitle}
                      </p>
                    </div>
                    <span className="shrink-0 font-display text-[10px] uppercase tracking-wider text-[#E7C98B]">
                      {isMissing
                        ? 'Missing MP3'
                        : isSelected && isPlaying
                        ? 'Playing'
                        : 'Select'}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Floating Pill Bar */}
      <div className="flex items-center gap-2 rounded-full border border-[#C9A45C]/65 bg-[#260711]/92 p-1.5 pr-3 shadow-[0_12px_32px_rgba(0,0,0,0.55)] backdrop-blur-md">
        <button
          type="button"
          onClick={togglePlay}
          disabled={isCurrentMissing}
          aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#E7C98B] to-[#C9A45C] text-[#260711] transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-45"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
        </button>

        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          aria-label="Open music track selector"
          className="flex items-center gap-2 text-left"
        >
          <div className="max-w-[140px] sm:max-w-[175px]">
            <p className="truncate font-display text-[11px] font-semibold tracking-wider text-[#E7C98B]">
              {currentTrack.title}
            </p>
            <p className="truncate text-[10px] text-[#FFF8EA]/70">
              {isCurrentMissing
                ? 'Add MP3 in public/music'
                : isPlaying
                ? 'Now Playing'
                : 'Tap to play music'}
            </p>
          </div>
          {isExpanded ? (
            <ChevronDown className="h-4 w-4 text-[#C9A45C]" />
          ) : (
            <ChevronUp className="h-4 w-4 text-[#C9A45C]" />
          )}
        </button>
      </div>
    </aside>
  );
}
