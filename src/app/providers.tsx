'use client';

import type { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MotionConfig } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Toaster } from 'sonner';
import { AccountModal } from '../components/layout/AccountModal';
import { TemplePillarFrame } from '../components/layout/TemplePillarFrame';
import { AccountProvider } from '../context/AccountContext';
import { CartProvider } from '../context/CartContext';
import { CurrencyProvider } from '../context/CurrencyContext';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    },
  },
});

function FloatingBackControl() {
  const pathname = usePathname();
  const isHome = pathname === '/' || pathname === '';
  if (isHome) return null;

  return (
    <Link
      href="/"
      aria-label="Back to Home"
      className="hidden sm:inline-flex fixed top-3 left-[18px] sm:left-[32px] md:left-[54px] lg:left-[100px] xl:left-[152px] 2xl:left-[192px] z-40 h-10 items-center gap-1.5 rounded-full border-2 border-[#E5BC64] bg-[#FFFBF2]/95 px-3 text-xs font-bold text-[#7E1420] shadow-lg backdrop-blur-md transition-transform hover:scale-105"
    >
      <ArrowLeft className="h-4 w-4 shrink-0" />
      <span className="hidden sm:inline whitespace-nowrap">Temples</span>
    </Link>
  );
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <CurrencyProvider>
          <AccountProvider>
            <CartProvider>
              <div className="min-h-screen parchment-bg text-[#2B1B14]">
                <TemplePillarFrame fullHeight>
                  <FloatingBackControl />
                  <main className="flex-1 min-w-0">{children}</main>
                </TemplePillarFrame>
                <AccountModal />
                <Toaster position="bottom-right" richColors />
              </div>
            </CartProvider>
          </AccountProvider>
        </CurrencyProvider>
      </MotionConfig>
    </QueryClientProvider>
  );
}
