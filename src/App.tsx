/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { Header } from './components/Header';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { MagneticCursor } from './components/MagneticCursor';
import { HeroTimeline } from './components/HeroTimeline';
import { VelocityMarquee } from './components/VelocityMarquee';
import { ShowreelStage } from './components/ShowreelStage';
import { LyricalEdits } from './components/LyricalEdits';
import { PartyEdits } from './components/PartyEdits';
import { ColorGradeLab } from './components/ColorGradeLab';
import { SelectedWorks } from './components/SelectedWorks';
import { CraftAndProcess } from './components/CraftAndProcess';
import { ShowreelLightbox } from './components/ShowreelLightbox';
import { BookingDrawer } from './components/BookingDrawer';
import { Footer } from './components/Footer';

export default function App() {
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [showreelStartIndex, setShowreelStartIndex] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const openShowreel = (initialIndex = 0) => {
    setShowreelStartIndex(initialIndex);
    setShowreelOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050506] text-white relative overflow-x-clip">
        <AmbientBackdrop />
        <ScrollProgressBar />
        <MagneticCursor />
        <Header onOpenBooking={() => setBookingOpen(true)} />

        <main className="relative z-10">
          <HeroTimeline onWatchShowreel={openShowreel} />
          <VelocityMarquee />
          <ShowreelStage onWatchShowreel={() => openShowreel(0)} />
          <LyricalEdits />
          <PartyEdits onOpenBooking={() => setBookingOpen(true)} />
          <ColorGradeLab />
          <SelectedWorks />
          <CraftAndProcess onOpenBooking={() => setBookingOpen(true)} />
        </main>

        <Footer onOpenBooking={() => setBookingOpen(true)} />

        <ShowreelLightbox
          isOpen={showreelOpen}
          initialCutIndex={showreelStartIndex}
          onClose={() => setShowreelOpen(false)}
        />

        <BookingDrawer
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
