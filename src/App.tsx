import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronRight, ShoppingBag } from 'lucide-react';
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
import { ZomatoCartView } from './components/ZomatoCartView';
import { SIGNATURE_DISHES, type SignatureDish } from './data/restaurantData';

function isAdminPath(): boolean {
  return typeof window !== 'undefined' && window.location.pathname.startsWith('/admin');
}

export default function App() {
  const [preselectedNote, setPreselectedNote] = useState<string | null>(null);
  const [introDone, setIntroDone] = useState(false);
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(isAdminPath);
  const [products, setProducts] = useState<SignatureDish[]>(SIGNATURE_DISHES);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);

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

  const handleAddToCart = useCallback((dishId: string) => {
    setCart((prev) => ({ ...prev, [dishId]: (prev[dishId] || 0) + 1 }));
  }, []);

  const handleUpdateCartQty = useCallback((dishId: string, qty: number) => {
    setCart((prev) => {
      if (qty <= 0) {
        const next = { ...prev };
        delete next[dishId];
        return next;
      }
      return { ...prev, [dishId]: Math.min(50, qty) };
    });
  }, []);

  const handleClearCart = useCallback(() => {
    setCart({});
  }, []);

  const cartSummary = useMemo(() => {
    let totalItems = 0;
    let totalAmount = 0;
    for (const dish of products) {
      const qty = cart[dish.id] || 0;
      if (qty > 0) {
        totalItems += qty;
        totalAmount += dish.priceInr * qty;
      }
    }
    return { totalItems, totalAmount };
  }, [products, cart]);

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
      <Navbar cartCount={cartSummary.totalItems} onOpenCart={() => setCartOpen(true)} />
      <main className="flex-1">
        <HeroCarousel
          dishes={products}
          onSelectDishForReservation={(dishId) => {
            handleAddToCart(dishId);
            setCartOpen(true);
          }}
        />
        <ChennaiStandardSection />
        <SignatureCarousel dishes={products} />
        <StorySection />
        <SignatureMenuSection
          dishes={products}
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateCartQty={handleUpdateCartQty}
          onProceedToCheckout={() => setCartOpen(true)}
        />
        <DiningRitualSection />
        <OccasionsCateringSection
          onSelectCateringInquiry={(note) => {
            setPreselectedNote(note);
            setCartOpen(true);
          }}
        />

        <ReservationSection
          dishes={products}
          cart={cart}
          onOpenCart={() => setCartOpen(true)}
        />
      </main>
      <Footer onOpenAdmin={navigateToAdmin} />

      {/* Zomato-style Floating Cart Bar */}
      {cartSummary.totalItems > 0 && !cartOpen && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-md">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="w-full px-5 py-3.5 rounded-2xl bg-[#E23744] hover:bg-[#CB2431] text-white shadow-[0_16px_40px_-10px_rgba(0,0,0,0.45)] flex items-center justify-between gap-4 transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2.5 text-sm font-bold tabular-nums">
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>
                {cartSummary.totalItems} {cartSummary.totalItems === 1 ? 'item' : 'items'} added ·{' '}
                ₹{cartSummary.totalAmount}
              </span>
            </span>
            <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold tracking-wide">
              <span>View Cart</span>
              <ChevronRight className="w-4 h-4" />
            </span>
          </button>
        </div>
      )}

      {/* Full Zomato-style Cart & Checkout Sheet */}
      <ZomatoCartView
        open={cartOpen}
        dishes={products}
        cart={cart}
        preselectedNote={preselectedNote}
        onClose={() => setCartOpen(false)}
        onAddMoreItems={() => {
          setCartOpen(false);
          document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
        }}
        onUpdateCartQty={handleUpdateCartQty}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
