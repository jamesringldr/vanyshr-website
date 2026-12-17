'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useMobileHandoff } from '../../context/MobileHandoffContext';

const dataPoints = [
  'Phone Numbers',
  'Home Addresses',
  'Emails',
  'Dates of Birth',
  'Relatives',
  'Court Records',
  'Financial Records',
];


export default function HeroSection() {
  const { handleQuickScanCTA } = useMobileHandoff();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % dataPoints.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#022136] md:min-h-screen md:flex md:flex-col md:justify-center">
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0,191,255,0.13) 0%, transparent 70%)',
        }}
      />
      {/* Subtle grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(#00BFFF 1px, transparent 1px), linear-gradient(90deg, #00BFFF 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-[calc(env(safe-area-inset-top)+4.5rem)] sm:pt-[calc(env(safe-area-inset-top)+7rem)] pb-16">
        <div className="max-w-4xl mx-auto text-center">

          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center justify-center gap-2 mb-3 sm:mb-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00BFFF]/10 border border-[#00BFFF]/30">
              <ShieldCheck className="w-4 h-4 text-[#00BFFF]" />
              <span className="text-[#00BFFF] text-xs font-medium tracking-widest uppercase">
                AI Powered Data Privacy
              </span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-[2.25rem] sm:text-6xl lg:text-7xl font-bold leading-[1.15] tracking-tighter mb-3 text-left"
          >
            {/* Row 1: left-justified so "Your" stays anchored as carousel changes width */}
            <span className="flex flex-col sm:flex-row sm:items-baseline sm:gap-3 sm:flex-wrap">
              <span>Your</span>
              <span className="relative block h-[1.15em] overflow-hidden whitespace-nowrap pr-2 sm:inline sm:h-auto sm:whitespace-normal">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentIndex}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className="inline-block text-[#FF8A00] italic"
                  >
                    {dataPoints[currentIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>
            {/* Row 2 */}
            <span className="block">are exposed online.</span>
            {/* Row 3 */}
            <span className="block italic text-[#00BFFF]">We Make It Vanysh.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-[#B8C4CC] text-base sm:text-xl leading-snug sm:leading-7 max-w-2xl mt-3 mb-5 sm:mt-6 sm:mb-10"
          >
            <span className="text-white font-semibold italic">Scammers, Spammers & Identity Thieves</span>{' '}
            use data brokers to find and exploit your personal information.
            Vanyshr uses AI to hunt it down, demand removal, and monitor compliance —{' '}
            <span className="text-[#00BFFF] font-semibold">automatically</span>.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="flex justify-center mb-5"
          >
            <a
              href="https://app.vanyshr.com/self-scan"
              onClick={handleQuickScanCTA}
              className="inline-flex items-center gap-2 bg-[#00BFFF] hover:bg-[#00D4FF] text-[#022136] font-bold text-base px-8 py-4 rounded-xl transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] shadow-[0_0_30px_rgba(0,191,255,0.35)]"
            >
              Run a Free QuickScan
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>

          {/* Reassurance */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="text-[#7A92A8] text-sm text-center"
          >
            No credit card required &nbsp;·&nbsp; No sign-up to scan
          </motion.p>
        </div>

      </div>
    </section>
  );
}
