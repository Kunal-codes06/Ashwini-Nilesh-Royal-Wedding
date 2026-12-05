import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

/**
 * Royal Navigation Bar.
 * Transparent over Hero, transitions into deep burgundy glass backdrop on scroll.
 */
export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-500 ${
        isScrolled
          ? 'border-b border-[#C9A45C]/30 bg-[#260711]/92 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md'
          : 'bg-gradient-to-b from-[#1A040B]/80 to-transparent py-4 sm:py-5'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Couple Monogram Brand */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E7C98B]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A45C]/70 bg-[#50091D]/80 font-display text-xs font-semibold tracking-wider text-[#E7C98B] transition-colors group-hover:border-[#E7C98B] group-hover:bg-[#50091D]">
            N&amp;A
          </span>
          <span className="font-display text-base font-semibold uppercase tracking-[0.14em] text-[#FFF8EA] transition-colors group-hover:text-[#E7C98B] sm:text-lg">
            {weddingConfig.couple.groom.firstName} &amp; {weddingConfig.couple.bride.firstName}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-7 md:flex">
          {weddingConfig.navigation.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="group relative py-1 font-display text-xs uppercase tracking-[0.2em] text-[#FFF8EA]/90 transition-colors hover:text-[#E7C98B]"
              >
                <span>{item.label}</span>
                <span className="absolute right-0 bottom-0 left-0 h-[1px] origin-center scale-x-0 bg-[#E7C98B] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A45C]/50 bg-[#50091D]/70 text-[#E7C98B] transition-colors hover:border-[#E7C98B] md:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-[#C9A45C]/25 bg-[#260711]/98 backdrop-blur-lg md:hidden"
          >
            <ul className="flex flex-col divide-y divide-[#C9A45C]/15 px-6 py-3">
              {weddingConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="flex items-center justify-between py-3.5 text-[#FFF8EA] transition-colors hover:text-[#E7C98B]"
                  >
                    <span className="font-display text-sm uppercase tracking-[0.18em]">
                      {item.label}
                    </span>
                    <span className="font-hindi text-xs text-[#C9A45C]">
                      {item.hindiLabel}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
