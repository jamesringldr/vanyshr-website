'use client';

import { useState, useEffect } from 'react';
import { ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Navigation from '../../components/Navigation';
import Footer from '../../landing-page/components/Footer';
import { MobileHandoffProvider, useMobileHandoff } from '../../context/MobileHandoffContext';

const scanBenefits = [
  'Identify exposed personal data',
  'See where your data is sold',
  'Get AI-powered removal strategy',
  'Monitor compliance automatically',
];

function SelfScanContent() {
  const { handleQuickScanCTA } = useMobileHandoff();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#022136] pt-20">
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

          <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20 flex flex-col items-center">
            <div className="max-w-2xl">
              {/* Eyebrow Pill */}
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-center gap-2 mb-6 justify-center"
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
                className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.15] tracking-tighter mb-6 text-white text-center"
              >
                See Your Data in <span className="italic text-[#00BFFF]">Real-Time</span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="text-[#B8C4CC] text-lg sm:text-xl leading-relaxed mb-10 max-w-xl text-center"
              >
                Run a free QuickScan to discover where your personal information is exposed online. It only takes a minute.
              </motion.p>

              {/* Benefits List */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="mb-10 space-y-3 flex flex-col items-center"
              >
                {scanBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#00BFFF] flex-shrink-0" />
                    <span className="text-[#B8C4CC]">{benefit}</span>
                  </div>
                ))}
              </motion.div>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.65 }}
                className="flex justify-center"
              >
                <a
                  href="https://app.vanyshr.com/quick-scan"
                  onClick={handleQuickScanCTA}
                  className="inline-flex items-center gap-2 bg-[#00BFFF] hover:bg-[#00D4FF] text-[#022136] font-bold text-base px-8 py-4 rounded-xl transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] shadow-[0_0_30px_rgba(0,191,255,0.35)]"
                >
                  Run a Free QuickScan
                  <ArrowRight className="w-5 h-5" />
                </a>
              </motion.div>

              {/* Reassurance text */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="text-[#7A92A8] text-sm mt-6 text-center"
              >
                No credit card required &nbsp;·&nbsp; No sign-up to scan
              </motion.p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default function SelfScanPage() {
  return (
    <MobileHandoffProvider>
      <SelfScanContent />
    </MobileHandoffProvider>
  );
}
