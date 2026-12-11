/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { InquirySection } from './components/InquirySection';
import { ItineraryModal } from './components/ItineraryModal';
import { Navbar } from './components/Navbar';
import { ServicesAndFounder } from './components/ServicesAndFounder';
import { TourPackages } from './components/TourPackages';
import { type TourPackage } from './data/tours';

export default function App() {
  const [selectedTour, setSelectedTour] = useState<TourPackage | null>(null);
  const [preselectedPackage, setPreselectedPackage] = useState<string>('');

  function scrollToContact(packageTitle?: string) {
    if (packageTitle) {
      setPreselectedPackage(packageTitle);
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar onPlanTripClick={() => scrollToContact()} />

      <main className="flex-1">
        <Hero onPlanTripClick={() => scrollToContact()} />
        <TourPackages
          onSelectTour={(tour) => setSelectedTour(tour)}
          onQuickEnquire={(title) => scrollToContact(title)}
        />
        <ServicesAndFounder />
        <InquirySection preselectedPackage={preselectedPackage} />
      </main>

      <Footer />

      <ItineraryModal
        tour={selectedTour}
        onClose={() => setSelectedTour(null)}
        onBookPackage={(title) => scrollToContact(title)}
      />
    </div>
  );
}
