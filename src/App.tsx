/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Services from './components/Services';
import MobilityLibrary from './components/MobilityLibrary';
import Resources from './components/Resources';
import Testimonials from './components/Testimonials';
import ContactForm, { ContactFormRef } from './components/ContactForm';
import Footer from './components/Footer';

// Dialog Modals
import BookingModal from './components/BookingModal';
import WorkoutPlayerModal from './components/WorkoutPlayerModal';
import DownloadModal from './components/DownloadModal';

// Types
import { MobilityExercise } from './types';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);
  const [selectedDownloadId, setSelectedDownloadId] = useState<string | undefined>(undefined);
  const [selectedExercise, setSelectedExercise] = useState<MobilityExercise | null>(null);

  // Sync theme with document class list
  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    localStorage.setItem('theme', theme === 'dark' ? 'light' : 'dark');
  };

  // Reference for form interaction triggers
  const contactFormRef = useRef<ContactFormRef>(null);

  const handleOpenBooking = () => {
    setIsBookingOpen(true);
  };

  const handleOpenDownload = (resourceId?: string) => {
    setSelectedDownloadId(resourceId);
    setIsDownloadOpen(true);
  };

  const handleSelectCoaching = () => {
    if (contactFormRef.current) {
      contactFormRef.current.prefillObjective('FUERZA Y HIPERTROFIA');
    }
  };

  const handleSelectExercise = (exercise: MobilityExercise) => {
    setSelectedExercise(exercise);
  };

  return (
    <div className={`min-h-screen bg-[#0b0b0b] text-[#e5e2e1] antialiased selection:bg-brand-red selection:text-white ${theme}`}>
      {/* Fixed top Header Navbar */}
      <Navbar onOpenBooking={handleOpenBooking} theme={theme} onToggleTheme={toggleTheme} />

      {/* Main Core View Layout segments */}
      <main className="relative">
        <Hero
          onOpenBooking={handleOpenBooking}
          onOpenDownload={() => handleOpenDownload()}
        />

        <Philosophy />

        <Services
          onOpenBooking={handleOpenBooking}
          onOpenDownload={() => handleOpenDownload('free-routines')}
          onSelectCoaching={handleSelectCoaching}
        />

        <MobilityLibrary onSelectExercise={handleSelectExercise} />

        <Resources onOpenDownload={handleOpenDownload} />

        <Testimonials />

        <ContactForm
          ref={contactFormRef}
          onOpenBooking={handleOpenBooking}
        />
      </main>

      {/* Bottom Legal, Social & Credits footer */}
      <Footer />

      {/* Dialog Modals Layering */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />

      <DownloadModal
        isOpen={isDownloadOpen}
        resourceId={selectedDownloadId}
        onClose={() => {
          setIsDownloadOpen(false);
          setSelectedDownloadId(undefined);
        }}
      />

      <WorkoutPlayerModal
        exercise={selectedExercise}
        onClose={() => setSelectedExercise(null)}
      />
    </div>
  );
}
