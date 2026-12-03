import { useState, useEffect, useRef, useCallback } from 'react';
import { weddingConfig } from '../data/weddingConfig';

/**
 * Manages royal wedding background music playback.
 * - Strictly ensures only one audio instance plays at a time.
 * - Probes track files to gracefully disable missing MP3s (including Vite HTML fallback checks).
 * - Only starts playback after explicit user interaction.
 */
export function useMusicPlayer() {
  const tracks = weddingConfig.musicTracks;
  const audioRef = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const currentIndexRef = useRef(0);
  currentIndexRef.current = currentIndex;
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [trackAvailability, setTrackAvailability] = useState(() =>
    tracks.reduce((acc, track) => {
      acc[track.id] = 'checking'; // 'checking' | 'available' | 'missing'
      return acc;
    }, {})
  );
  const [playbackError, setPlaybackError] = useState('');

  // Verify whether MP3 files actually exist in public/music/
  useEffect(() => {
    let isCancelled = false;

    async function verifyTracks() {
      const results = await Promise.all(
        tracks.map(async (track) => {
          try {
            const response = await fetch(track.src, { method: 'HEAD' });
            const contentType = response.headers.get('content-type') || '';
            const isValidAudio =
              response.ok &&
              !contentType.includes('text/html') &&
              (contentType.includes('audio') ||
                contentType.includes('octet-stream') ||
                contentType === '');

            return [track.id, isValidAudio ? 'available' : 'missing'];
          } catch {
            return [track.id, 'missing'];
          }
        })
      );

      if (!isCancelled) {
        const nextStatus = Object.fromEntries(results);
        setTrackAvailability(nextStatus);
      }
    }

    verifyTracks();
    return () => {
      isCancelled = true;
    };
  }, [tracks]);

  // Create and manage single Audio instance
  useEffect(() => {
    const audio = new Audio();
    audio.loop = true;
    audio.preload = 'none';
    audio.volume = volume;
    audio.muted = isMuted;
    audioRef.current = audio;

    const handleError = () => {
      const activeTrack = tracks[currentIndexRef.current];
      if (activeTrack) {
        setTrackAvailability((prev) => ({
          ...prev,
          [activeTrack.id]: 'missing',
        }));
      }
      setIsPlaying(false);
      setPlaybackError('Audio file could not be loaded.');
    };

    const handleEnded = () => {
      setIsPlaying(false);
    };

    audio.addEventListener('error', handleError);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.pause();
      audio.src = '';
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('ended', handleEnded);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync volume & mute
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = isMuted;
    }
  }, [volume, isMuted]);

  const currentTrack = tracks[currentIndex];
  const currentStatus = trackAvailability[currentTrack?.id] || 'checking';
  const hasAnyAvailableTrack = Object.values(trackAvailability).some((s) => s === 'available');

  const playTrackAtIndex = useCallback(
    async (index) => {
      const target = tracks[index];
      const audio = audioRef.current;
      if (!target || !audio) return;

      if (trackAvailability[target.id] === 'missing') {
        setCurrentIndex(index);
        setIsPlaying(false);
        setPlaybackError(`Missing file: ${target.expectedFilename}`);
        return;
      }

      try {
        setPlaybackError('');
        setCurrentIndex(index);
        audio.pause();
        audio.src = target.src;
        audio.currentTime = 0;
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
        setPlaybackError(`Unable to play "${target.title}". Check ${target.expectedFilename}`);
      }
    },
    [tracks, trackAvailability]
  );

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    if (currentStatus === 'missing') {
      setPlaybackError(`Add ${currentTrack.expectedFilename} to enable this track.`);
      return;
    }

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      setPlaybackError('');
      if (!audio.src || !audio.src.endsWith(currentTrack.src)) {
        audio.src = currentTrack.src;
      }
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setPlaybackError(`Add ${currentTrack.expectedFilename} to enable playback.`);
    }
  }, [currentTrack, currentStatus, isPlaying]);

  const nextTrack = useCallback(() => {
    const nextIdx = (currentIndex + 1) % tracks.length;
    if (isPlaying && trackAvailability[tracks[nextIdx].id] !== 'missing') {
      playTrackAtIndex(nextIdx);
    } else {
      if (audioRef.current) audioRef.current.pause();
      setIsPlaying(false);
      setCurrentIndex(nextIdx);
      setPlaybackError('');
    }
  }, [currentIndex, tracks, isPlaying, trackAvailability, playTrackAtIndex]);

  const prevTrack = useCallback(() => {
    const prevIdx = (currentIndex - 1 + tracks.length) % tracks.length;
    if (isPlaying && trackAvailability[tracks[prevIdx].id] !== 'missing') {
      playTrackAtIndex(prevIdx);
    } else {
      if (audioRef.current) audioRef.current.pause();
      setIsPlaying(false);
      setCurrentIndex(prevIdx);
      setPlaybackError('');
    }
  }, [currentIndex, tracks, isPlaying, trackAvailability, playTrackAtIndex]);

  const selectTrack = useCallback(
    (index) => {
      if (index === currentIndex && isPlaying) return;
      if (trackAvailability[tracks[index]?.id] === 'missing') {
        if (audioRef.current) audioRef.current.pause();
        setIsPlaying(false);
        setCurrentIndex(index);
        setPlaybackError(`Missing file: ${tracks[index].expectedFilename}`);
        return;
      }
      playTrackAtIndex(index);
    },
    [currentIndex, isPlaying, tracks, trackAvailability, playTrackAtIndex]
  );

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  return {
    tracks,
    currentIndex,
    currentTrack,
    currentStatus,
    trackAvailability,
    hasAnyAvailableTrack,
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
  };
}
