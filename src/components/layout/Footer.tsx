import { Link } from 'react-router-dom';
import { CURRENCY_OPTIONS } from '../../config/productConfig';
import { useCurrency } from '../../context/CurrencyContext';
import { useAccount } from '../../context/AccountContext';
import { Container } from '../common/Container';
import { LotusEmblem } from '../common/TempleOrnaments';

export function Footer() {
  const { currency, setCurrency } = useCurrency();
  const { openAccount } = useAccount();

  return (
    <footer className="royal-footer-bg text-[#FFF6E5] border-t-2 border-[#D4A246]">
      <Container className="py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#E5B95E]/30">
          <div className="md:col-span-5 space-y-3">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <LotusEmblem className="h-7 w-9" />
              <span className="font-display text-3xl font-bold text-[#F5D88A]">
                AstroVed Temple
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#EFE4FF]/90 max-w-sm">
              Connect with authentic South Indian temple blessings across 49 consecrated shrines through Abhishekam, Homa, and Pooja performed by Vedic priests.
            </p>
            <div className="pt-1 flex flex-wrap gap-1.5">
              {CURRENCY_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setCurrency(opt.code)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    currency === opt.code
                      ? 'gold-cta-gradient text-[#3B1E12]'
                      : 'bg-white/12 text-[#FFF6E5] border border-[#E5B95E]/35 hover:bg-white/22'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 space-y-2.5">
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#F5D88A]">
              Rituals
            </h3>
            <ul className="space-y-2 text-sm text-[#EFE4FF]">
              <li><Link to="/rituals/abhishekam" className="hover:text-[#F5D88A]">Abhishekam</Link></li>
              <li><Link to="/rituals/homa" className="hover:text-[#F5D88A]">Homa</Link></li>
              <li><Link to="/rituals/pooja" className="hover:text-[#F5D88A]">Pooja</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#F5D88A]">
              Popular Shrines
            </h3>
            <ul className="space-y-2 text-sm text-[#EFE4FF]">
              <li><Link to="/temple/ketu" className="hover:text-[#F5D88A]">Ketu Bhagavan Temple</Link></li>
              <li><Link to="/temple/budhan-bhagavan-temple" className="hover:text-[#F5D88A]">Budhan Bhagavan Temple</Link></li>
              <li><Link to="/temple/lakshmi-narayan" className="hover:text-[#F5D88A]">Lakshmi Narayana Temple</Link></li>
              <li><Link to="/temple/kaala-bhairava" className="hover:text-[#F5D88A]">Kala Bhairava Temple</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-2.5">
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#F5D88A]">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-[#EFE4FF]">
              <li><Link to="/temples" className="hover:text-[#F5D88A]">All 49 Temples</Link></li>
              <li>
                <button type="button" onClick={openAccount} className="hover:text-[#F5D88A] cursor-pointer">
                  My Account
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#DFD0F5]">
          <p>© {new Date().getFullYear()} AstroVed Temple. All rights reserved.</p>
          <p>Authentic Vedic rituals with live AstroVed catalog pricing.</p>
        </div>
      </Container>
    </footer>
  );
}
