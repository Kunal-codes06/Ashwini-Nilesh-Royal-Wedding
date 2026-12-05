import { useState, useEffect, useRef, useCallback } from 'react';
import { weddingConfig } from '../data/weddingConfig';

const YOUTUBE_IFRAME_API_URL = 'https://www.youtube.com/iframe_api';
const PLAYER_ELEMENT_ID = 'royal-wedding-yt-player';

let apiLoadPromise = null;

function loadYouTubeIframeApi() {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Window unavailable'));
  }

  if (window.YT && typeof window.YT.Player === 'function') {
    return Promise.resolve(window.YT);
  }

  if (apiLoadPromise) {
    return apiLoadPromise;
  }

  apiLoadPromise = new Promise((resolve, reject) => {
    const previousCallback = window.onYouTubeIframeAPIReady;

    window.onYouTubeIframeAPIReady = () => {
      if (typeof previousCallback === 'function') {
        previousCallback();
      }
      if (window.YT && typeof window.YT.Player === 'function') {
        resolve(window.YT);
      } else {
        apiLoadPromise = null;
        reject(new Error('YouTube IFrame API failed to initialize'));
      }
    };

    const existingScript = document.querySelector(`script[src="${YOUTUBE_IFRAME_API_URL}"]`);
    if (existingScript) {
      return;
    }

    const script = document.createElement('script');
    script.src = YOUTUBE_IFRAME_API_URL;
    script.async = true;
    script.onerror = () => {
      apiLoadPromise = null;
      reject(new Error('Failed to load YouTube IFrame API script'));
    };
    document.head.appendChild(script);
  });

  return apiLoadPromise;
}

function getFriendlyYouTubeError(errorCode) {
  if (errorCode === 101 || errorCode === 150) {
    return {
      isEmbeddingRestricted: true,
      message:
        'Music could not be played here because YouTube embedding is restricted for this video.',
    };
  }
  if (errorCode === 100) {
    return {
      isEmbeddingRestricted: false,
      message: 'Music could not be played because this video is unavailable or private.',
    };
  }
  return {
    isEmbeddingRestricted: false,
    message: 'Music could not be played right now. Please try again or open on YouTube.',
  };
}

/**
 * Manages user-initiated background wedding music playback using the
 * exact configured YouTube video (https://youtu.be/2VmgpHToThI).
 */
export function useMusicPlayer() {
  const musicInfo = weddingConfig.backgroundMusic;
  const playerRef = useRef(null);
  const pendingPlayRef = useRef(false);
  const pendingTimeoutRef = useRef(null);
  const isMusicOnRef = useRef(true);
  const volumeRef = useRef(0.65);

  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMusicOn, setIsMusicOn] = useState(true);
  const [volume, setVolumeState] = useState(0.65);
  const [errorMessage, setErrorMessage] = useState('');
  const [isEmbeddingRestricted, setIsEmbeddingRestricted] = useState(false);

  isMusicOnRef.current = isMusicOn;
  volumeRef.current = volume;

  useEffect(() => {
    let isUnmounted = false;

    loadYouTubeIframeApi()
      .then((YT) => {
        if (isUnmounted) return;
        const containerEl = document.getElementById(PLAYER_ELEMENT_ID);
        if (!containerEl) return;

        playerRef.current = new YT.Player(PLAYER_ELEMENT_ID, {
          height: '200',
          width: '200',
          videoId: musicInfo.videoId,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            loop: 1,
            modestbranding: 1,
            playlist: musicInfo.videoId,
            playsinline: 1,
            rel: 0,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (isUnmounted) return;
              if (pendingTimeoutRef.current) {
                window.clearTimeout(pendingTimeoutRef.current);
                pendingTimeoutRef.current = null;
              }
              setIsReady(true);
              event.target.setVolume(Math.round(volumeRef.current * 100));

              if (!isMusicOnRef.current) {
                event.target.mute();
              } else {
                event.target.unMute();
              }

              if (pendingPlayRef.current && isMusicOnRef.current) {
                pendingPlayRef.current = false;
                try {
                  event.target.playVideo();
                } catch {
                  setErrorMessage('Tap Play again to start the wedding music.');
                }
              }
            },
            onStateChange: (event) => {
              if (isUnmounted || !window.YT) return;
              const { PlayerState } = window.YT;

              if (event.data === PlayerState.PLAYING) {
                setIsPlaying(true);
                setErrorMessage('');
              } else if (event.data === PlayerState.PAUSED) {
                setIsPlaying(false);
              } else if (event.data === PlayerState.ENDED) {
                if (isMusicOnRef.current) {
                  event.target.seekTo(0, true);
                  event.target.playVideo();
                } else {
                  setIsPlaying(false);
                }
              }
            },
            onError: (event) => {
              if (isUnmounted) return;
              const parsed = getFriendlyYouTubeError(event?.data);
              setIsPlaying(false);
              setIsEmbeddingRestricted(parsed.isEmbeddingRestricted);
              setErrorMessage(parsed.message);
            },
          },
        });
      })
      .catch(() => {
        if (isUnmounted) return;
        setIsPlaying(false);
        setErrorMessage(
          'Music could not be loaded right now. Please check your connection or listen on YouTube.'
        );
      });

    return () => {
      isUnmounted = true;
      if (pendingTimeoutRef.current) {
        window.clearTimeout(pendingTimeoutRef.current);
      }
      if (playerRef.current && typeof playerRef.current.destroy === 'function') {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore cleanup errors
        }
      }
      playerRef.current = null;
    };
  }, [musicInfo.videoId]);

  const setVolume = useCallback((nextVol) => {
    const clamped = Math.max(0, Math.min(1, nextVol));
    setVolumeState(clamped);

    const player = playerRef.current;
    if (player && typeof player.setVolume === 'function') {
      player.setVolume(Math.round(clamped * 100));
      if (clamped > 0 && isMusicOnRef.current && typeof player.unMute === 'function') {
        player.unMute();
      }
    }
  }, []);

  const togglePlay = useCallback(() => {
    if (errorMessage && isEmbeddingRestricted) return;

    const player = playerRef.current;
    if (!isReady || !player || typeof player.playVideo !== 'function') {
      pendingPlayRef.current = true;
      setIsMusicOn(true);
      setErrorMessage('');
      if (!pendingTimeoutRef.current) {
        pendingTimeoutRef.current = window.setTimeout(() => {
          pendingTimeoutRef.current = null;
          if (pendingPlayRef.current) {
            pendingPlayRef.current = false;
            setErrorMessage(
              'Music could not be loaded right now. Please check your connection or listen on YouTube.'
            );
          }
        }, 8000);
      }
      return;
    }

    if (isPlaying) {
      player.pauseVideo();
      setIsPlaying(false);
      return;
    }

    setErrorMessage('');
    if (!isMusicOnRef.current) {
      setIsMusicOn(true);
      if (typeof player.unMute === 'function') {
        player.unMute();
      }
    }
    if (typeof player.setVolume === 'function') {
      player.setVolume(Math.round(volumeRef.current * 100));
    }
    player.playVideo();
  }, [errorMessage, isEmbeddingRestricted, isReady, isPlaying]);

  const toggleMusicOnOff = useCallback(() => {
    const player = playerRef.current;

    if (isMusicOn) {
      // Turn Music OFF: mute and pause playback cleanly
      pendingPlayRef.current = false;
      setIsMusicOn(false);
      if (player) {
        if (typeof player.mute === 'function') player.mute();
        if (typeof player.pauseVideo === 'function') player.pauseVideo();
      }
      setIsPlaying(false);
      return;
    }

    // Turn Music ON: unmute and start playback if player is ready
    setIsMusicOn(true);
    setErrorMessage('');
    if (!isReady || !player) {
      pendingPlayRef.current = true;
      return;
    }
    if (typeof player.unMute === 'function') player.unMute();
    if (typeof player.setVolume === 'function') {
      player.setVolume(Math.round(volumeRef.current * 100));
    }
    if (typeof player.playVideo === 'function' && !isEmbeddingRestricted) {
      player.playVideo();
    }
  }, [isMusicOn, isReady, isEmbeddingRestricted]);

  return {
    musicInfo,
    playerElementId: PLAYER_ELEMENT_ID,
    isReady,
    isPlaying,
    isMusicOn,
    volume,
    errorMessage,
    isEmbeddingRestricted,
    setVolume,
    togglePlay,
    toggleMusicOnOff,
  };
}
