import { useState } from 'react';
import { DiningRitualSection } from './components/DiningRitualSection';
import { Footer } from './components/Footer';

import { HeroCarousel } from './components/HeroCarousel';
import { Navbar } from './components/Navbar';
import { ReservationSection } from './components/ReservationSection';
import { SignatureCarousel } from './components/SignatureCarousel';
import { SignatureMenuSection } from './components/SignatureMenuSection';
import { StorySection } from './components/StorySection';

import { ChennaiStandardSection } from './components/ChennaiStandardSection';

export default function App() {
  const [preselectedDish, setPreselectedDish] = useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#FDF7DE] text-[#18361E]">
      <Navbar />
      <main className="flex-1">
        <HeroCarousel
          onSelectDishForReservation={(dishName) => setPreselectedDish(dishName)}
        />
        <ChennaiStandardSection />
        <StorySection />
        <SignatureCarousel />
        <SignatureMenuSection
          onSelectDishForReservation={(dishName) => setPreselectedDish(dishName)}
        />
        <DiningRitualSection />

        <ReservationSection preselectedDish={preselectedDish} />
      </main>
      <Footer />
    </div>
  );
}
