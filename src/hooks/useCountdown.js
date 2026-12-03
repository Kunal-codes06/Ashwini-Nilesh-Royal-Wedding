import { useState, useEffect } from 'react';
import { weddingConfig } from '../data/weddingConfig';

/**
 * Computes remaining time toward targetISO (configured in Asia/Kolkata +05:30).
 * Updates every second and transitions cleanly when the celebration begins.
 */
function calculateTimeRemaining(targetTimestamp) {
  const now = Date.now();
  const difference = targetTimestamp - now;

  if (Number.isNaN(targetTimestamp) || difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isCelebrationStarted: true,
    };
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  return {
    days,
    hours,
    minutes,
    seconds,
    isCelebrationStarted: false,
  };
}

export function useCountdown(targetIso = weddingConfig.date.isoTarget) {
  const targetTimestamp = Date.parse(targetIso);
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeRemaining(targetTimestamp));

  useEffect(() => {
    setTimeLeft(calculateTimeRemaining(targetTimestamp));

    const timerId = window.setInterval(() => {
      setTimeLeft(calculateTimeRemaining(targetTimestamp));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [targetTimestamp]);

  return timeLeft;
}
