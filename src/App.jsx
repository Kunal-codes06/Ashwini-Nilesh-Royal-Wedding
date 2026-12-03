import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import OpeningEnvelope from './components/OpeningEnvelope';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Blessings from './components/Blessings';
import Couple from './components/Couple';
import Countdown from './components/Countdown';
import WeddingEvents from './components/WeddingEvents';
import Venue from './components/Venue';
import RSVP from './components/RSVP';
import InvitationCard from './components/InvitationCard';
import ThankYou from './components/ThankYou';
import Footer from './components/Footer';
import MusicPlayer from './components/MusicPlayer';

const ENVELOPE_SESSION_KEY = 'nilesh_ashwini_envelope_opened';

export default function App() {
  const [hasOpenedEnvelope, setHasOpenedEnvelope] = useState(() => {
    try {
      return sessionStorage.getItem(ENVELOPE_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });

  // Lock background scroll while opening envelope is visible
  useEffect(() => {
    if (!hasOpenedEnvelope) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [hasOpenedEnvelope]);

  const handleEnvelopeComplete = () => {
    try {
      sessionStorage.setItem(ENVELOPE_SESSION_KEY, 'true');
    } catch {
      // Ignore storage failures in restricted private browsers
    }
    setHasOpenedEnvelope(true);
  };

  const handleReplayEnvelope = () => {
    try {
      sessionStorage.removeItem(ENVELOPE_SESSION_KEY);
    } catch {
      // Ignore storage failures
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    setHasOpenedEnvelope(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden bg-[#260711] text-[#FFF8EA]">
        <OpeningEnvelope isOpen={hasOpenedEnvelope} onComplete={handleEnvelopeComplete} />

        <Navbar />

        <main>
          <Hero />
          <Blessings />
          <Couple />
          <Countdown />
          <WeddingEvents />
          <Venue />
          <RSVP />
          <InvitationCard />
          <ThankYou />
        </main>

        <Footer onReplayEnvelope={handleReplayEnvelope} />
        <MusicPlayer />
      </div>
    </MotionConfig>
  );
}
