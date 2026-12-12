import { useCallback, useEffect, useState } from 'react';
import { AdminPanel } from './components/AdminPanel';
import { BananaLeafIntro } from './components/BananaLeafIntro';
import { ChennaiStandardSection } from './components/ChennaiStandardSection';
import { DiningRitualSection } from './components/DiningRitualSection';
import { Footer } from './components/Footer';
import { HeroCarousel } from './components/HeroCarousel';
import { Navbar } from './components/Navbar';
import { OccasionsCateringSection } from './components/OccasionsCateringSection';
import { ReservationSection } from './components/ReservationSection';
import { SignatureCarousel } from './components/SignatureCarousel';
import { SignatureMenuSection } from './components/SignatureMenuSection';
import { StorySection } from './components/StorySection';
import { SIGNATURE_DISHES, type SignatureDish } from './data/restaurantData';

function isAdminPath(): boolean {
  return typeof window !== 'undefined' && window.location.pathname.startsWith('/admin');
}

export default function App() {
  const [preselectedDish, setPreselectedDish] = useState<string | null>(null);
  const [introDone, setIntroDone] = useState(false);
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(isAdminPath);
  const [products, setProducts] = useState<SignatureDish[]>(SIGNATURE_DISHES);

  const fetchProducts = useCallback(async () => {
    try {
      const res = await fetch('/api/products');
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.products)) {
        setProducts(data.products);
      }
    } catch {
      // Keep fallback seed products if API is unreachable
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    const onPopState = () => setIsAdminRoute(isAdminPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateToAdmin = () => {
    window.history.pushState({}, '', '/admin');
    setIsAdminRoute(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const navigateToStorefront = () => {
    window.history.pushState({}, '', '/');
    setIsAdminRoute(false);
    setIntroDone(true);
    fetchProducts();
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  if (isAdminRoute) {
    return (
      <AdminPanel
        onBackToStorefront={navigateToStorefront}
        onProductsChanged={(updated) => setProducts(updated)}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col text-[#18361E]">
      {!introDone && <BananaLeafIntro onComplete={() => setIntroDone(true)} />}
      <Navbar />
      <main className="flex-1">
        <HeroCarousel
          dishes={products}
          onSelectDishForReservation={(dishName) => setPreselectedDish(dishName)}
        />
        <ChennaiStandardSection />
        <SignatureCarousel dishes={products} />
        <StorySection />
        <SignatureMenuSection
          dishes={products}
          onSelectDishForReservation={(dishName) => setPreselectedDish(dishName)}
        />
        <DiningRitualSection />
        <OccasionsCateringSection
          onSelectCateringInquiry={(note) => setPreselectedDish(note)}
        />

        <ReservationSection preselectedDish={preselectedDish} />
      </main>
      <Footer onOpenAdmin={navigateToAdmin} />
    </div>
  );
}
