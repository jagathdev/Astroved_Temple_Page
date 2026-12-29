import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MotionConfig } from 'framer-motion';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AccountModal } from './components/layout/AccountModal';
import { CartDrawer } from './components/layout/CartDrawer';
import { TemplePillarFrame } from './components/layout/TemplePillarFrame';
import { AccountProvider } from './context/AccountContext';
import { CartProvider, useCart } from './context/CartContext';
import { CurrencyProvider } from './context/CurrencyContext';
import { HomePage } from './pages/HomePage';
import { RitualCategoryPage } from './pages/RitualCategoryPage';
import { TempleDetailPage } from './pages/TempleDetailPage';
import { TemplesPage } from './pages/TemplesPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    },
  },
});

function FloatingControls({ isHome }: { isHome: boolean }) {
  const { totalCount, openCart } = useCart();

  return (
    <>
      {!isHome && (
        <Link
          to="/"
          aria-label="Back to Home"
          className="fixed top-3 left-[18px] sm:left-[32px] md:left-[54px] lg:left-[100px] xl:left-[152px] 2xl:left-[192px] z-40 inline-flex h-10 items-center gap-1.5 rounded-full border-2 border-[#E5BC64] bg-[#FFFBF2]/95 px-3 text-xs font-bold text-[#7E1420] shadow-lg backdrop-blur-md transition-transform hover:scale-105"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" />
          <span className="hidden sm:inline whitespace-nowrap">Temples</span>
        </Link>
      )}

      {(!isHome || totalCount > 0) && (
        <div className="fixed top-3 right-[18px] sm:right-[32px] md:right-[54px] lg:right-[100px] xl:right-[152px] 2xl:right-[192px] z-40 flex items-center gap-2">
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open cart with ${totalCount} items`}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border-2 border-[#E5BC64] crimson-cta-gradient px-3 text-xs font-bold text-white shadow-lg cursor-pointer transition-transform hover:scale-105"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" />
            <span className="tabular-nums">{totalCount}</span>
          </button>
        </div>
      )}
    </>
  );
}

function AppShell() {
  const location = useLocation();
  const isHome = location.pathname === '/' || location.pathname === '';

  return (
    <div className="min-h-screen parchment-bg text-[#2B1B14]">
      <TemplePillarFrame fullHeight>
        <FloatingControls isHome={isHome} />
        <main className="flex-1 min-w-0">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/temples" element={<TemplesPage />} />
            <Route path="/rituals/:category" element={<RitualCategoryPage />} />
            <Route path="/temple/:slug" element={<TempleDetailPage />} />
            <Route path="/:slug" element={<TempleDetailPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
      </TemplePillarFrame>
      <CartDrawer />
      <AccountModal />
      <Toaster position="bottom-right" richColors />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <CurrencyProvider>
          <AccountProvider>
            <CartProvider>
              <BrowserRouter basename="/temple">
                <AppShell />
              </BrowserRouter>
            </CartProvider>
          </AccountProvider>
        </CurrencyProvider>
      </MotionConfig>
    </QueryClientProvider>
  );
}
