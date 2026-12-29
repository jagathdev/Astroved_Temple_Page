import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AccountModal } from './components/layout/AccountModal';
import { CartDrawer } from './components/layout/CartDrawer';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { TemplePillarFrame } from './components/layout/TemplePillarFrame';
import { AccountProvider } from './context/AccountContext';
import { CartProvider } from './context/CartContext';
import { CurrencyProvider } from './context/CurrencyContext';
import { ThemeProvider } from './context/ThemeContext';
import { ConceptsPage } from './pages/ConceptsPage';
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

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <ThemeProvider>
          <CurrencyProvider>
            <AccountProvider>
              <CartProvider>
                <BrowserRouter>
                  <div className="min-h-screen parchment-bg text-[#2B1A13] dark:text-[#FFF6E5] transition-colors duration-200">
                    <Header />
                    <TemplePillarFrame>
                      <main className="flex-1">
                        <Routes>
                          <Route path="/" element={<HomePage />} />
                          <Route path="/temples" element={<TemplesPage />} />
                          <Route path="/temple/:slug" element={<TempleDetailPage />} />
                          <Route
                            path="/rituals/:category"
                            element={<RitualCategoryPage />}
                          />
                          <Route path="/concepts" element={<ConceptsPage />} />
                          <Route path="*" element={<HomePage />} />
                        </Routes>
                      </main>
                      <Footer />
                    </TemplePillarFrame>
                    <CartDrawer />
                    <AccountModal />
                    <Toaster position="bottom-right" richColors />
                  </div>
                </BrowserRouter>
              </CartProvider>
            </AccountProvider>
          </CurrencyProvider>
        </ThemeProvider>
      </MotionConfig>
    </QueryClientProvider>
  );
}
