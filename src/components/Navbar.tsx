import { useEffect, useState } from 'react';
import { Truck, Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (page: 'home' | 'quote') => void;
  currentPage: 'home' | 'quote';
}

export default function Navbar({ onNavigate, currentPage }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Why DRL', target: 'why' },
    { label: 'How We Deliver', target: 'how' },
    { label: 'Brands', target: 'brands' },
    { label: 'Performance', target: 'performance' },
  ];

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    if (currentPage !== 'home') {
      onNavigate('home');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(255, 255, 255, 0.92)' : 'rgba(255, 255, 255, 0.65)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: scrolled ? '1px solid rgba(12, 22, 53, 0.08)' : '1px solid transparent',
        boxShadow: scrolled ? '0 4px 22px rgba(12, 22, 53, 0.10)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
        <button
          onClick={() => {
            onNavigate('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 group"
        >
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ctx-blue to-ctx-deep flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all">
              <Truck className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div className="absolute inset-0 rounded-xl bg-ctx-blue opacity-20 blur-md group-hover:opacity-40 transition-opacity"></div>
          </div>
          <div className="flex flex-col items-start leading-none">
            <span className="text-ctx-navy font-extrabold text-lg tracking-tight">DRL</span>
            <span className="text-ctx-navy/60 text-[10px] font-semibold tracking-wider uppercase">Management & Logistics</span>
          </div>
        </button>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.target}
              onClick={() => scrollTo(link.target)}
              className="relative text-ctx-navy font-semibold text-[15px] hover:text-ctx-blue transition-colors group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 h-[2px] bg-ctx-blue w-0 group-hover:w-full transition-all duration-300"></span>
            </button>
          ))}
          <button
            onClick={() => onNavigate('quote')}
            className="group inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl font-bold text-[14px] uppercase text-white bg-ctx-navy transition-all hover:shadow-[0_8px_24px_rgba(12,22,53,0.35)] hover:-translate-y-0.5"
          >
            Partner With Us
          </button>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-ctx-navy"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-ctx-navy/10">
          <div className="px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.target}
                onClick={() => scrollTo(link.target)}
                className="text-left text-ctx-navy font-semibold text-base py-2"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => {
                setMobileOpen(false);
                onNavigate('quote');
              }}
              className="h-12 px-6 rounded-xl font-bold text-sm uppercase text-white bg-ctx-navy"
            >
              Partner With Us
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
