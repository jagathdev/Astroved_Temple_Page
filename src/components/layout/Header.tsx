import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, ShoppingBag, Sun, User } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import { useAccount } from '../../context/AccountContext';
import { Container } from '../common/Container';
import { LotusEmblem } from '../common/TempleOrnaments';
import { MobileNavigation } from './MobileNavigation';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Temples', to: '/temples' },
  { label: 'Abhishekam', to: '/rituals/abhishekam' },
  { label: 'Homa', to: '/rituals/homa' },
  { label: 'Pooja', to: '/rituals/pooja' },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { totalCount, openCart } = useCart();
  const { openAccount } = useAccount();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 border-b ${
          scrolled
            ? 'bg-[#FFF8EB]/95 dark:bg-[#36285C]/95 backdrop-blur-md border-[#DEC288] dark:border-[#E5B95E]/35 shadow-sm'
            : 'bg-[#FFF8EB]/92 dark:bg-[#36285C]/92 backdrop-blur-sm border-[#DEC288]/70 dark:border-[#E5B95E]/25'
        } text-[#5B141A] dark:text-[#FFF6E5]`}
      >
        <Container>
          <div className="flex h-[64px] items-center justify-between gap-6">
            {/* Lotus + AstroVed Temple brand */}
            <Link
              to="/"
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <LotusEmblem className="h-6 w-8 shrink-0" />
              <span className="font-display text-2xl font-bold tracking-tight text-[#7E0D1B] dark:text-[#F5D88A]">
                AstroVed Temple
              </span>
            </Link>

            {/* Primary Nav */}
            <nav
              aria-label="Primary"
              className="hidden lg:flex items-center gap-6 text-[13px] font-semibold"
            >
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `px-3 py-1.5 rounded-full whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'bg-[#F5E1B8] text-[#7E0D1B] dark:bg-[#523B82] dark:text-[#F5D88A]'
                        : 'text-[#4B201E] hover:text-[#7E0D1B] dark:text-[#EFE4FF] dark:hover:text-[#F5D88A]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Theme, Account, Cart */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to royal twilight theme'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E0BE78] dark:border-[#E5B95E]/40 bg-[#FFFDF7] dark:bg-[#493678] text-[#7E0D1B] dark:text-[#F5D88A] hover:scale-105 transition-transform cursor-pointer"
              >
                {theme === 'dark' ? (
                  <Sun className="h-[17px] w-[17px]" strokeWidth={2} />
                ) : (
                  <Moon className="h-[17px] w-[17px]" strokeWidth={2} />
                )}
              </button>

              <button
                type="button"
                onClick={openAccount}
                aria-label="My Account and Sankalpa"
                className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E0BE78] dark:border-[#E5B95E]/40 bg-[#FFFDF7] dark:bg-[#493678] text-[#5B141A] dark:text-[#FFF6E5] hover:border-[#7E0D1B] transition-colors cursor-pointer"
              >
                <User className="h-[17px] w-[17px]" strokeWidth={2} />
              </button>

              <button
                type="button"
                onClick={openCart}
                aria-label={`Open cart (${totalCount} items)`}
                className="inline-flex h-9 items-center gap-1.5 rounded-full crimson-cta-gradient px-3.5 text-xs font-semibold text-white transition-transform hover:scale-[1.03] cursor-pointer whitespace-nowrap shrink-0"
              >
                <ShoppingBag className="h-3.5 w-3.5" strokeWidth={2.2} />
                <span className="tabular-nums">{totalCount}</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full text-[#7E0D1B] dark:text-[#FFF6E5] cursor-pointer"
              >
                <Menu className="h-5 w-5" strokeWidth={2} />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileNavigation open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
