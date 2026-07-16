import { Truck, Phone, Mail, MapPin, Shield } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: 'home' | 'quote' | 'admin-login') => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative bg-gradient-to-br from-ctx-deep via-ctx-mid to-ctx-deep text-white overflow-hidden">
      {/* Top accent */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-ctx-blue to-transparent"></div>

      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-ctx-blue rounded-full opacity-[0.06] blur-[120px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 md:py-20">
        {/* Logo and tagline */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-ctx-blue to-ctx-bright flex items-center justify-center shadow-lg">
              <Truck className="w-6 h-6 text-white" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col items-start leading-none">
              <span className="text-white font-extrabold text-xl tracking-tight">DRL</span>
              <span className="text-white/60 text-[11px] font-semibold tracking-wider uppercase">Management & Logistics</span>
            </div>
          </div>
          <p className="text-white/50 max-w-xl mx-auto text-sm">
            Same-day delivery and logistics management built around your operation.
            Trusted by leading brands nationwide.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-10 mb-14 text-base">
          <button
            onClick={() => {
              onNavigate('home');
              setTimeout(() => document.getElementById('why')?.scrollIntoView({ behavior: 'smooth' }), 100);
            }}
            className="text-white/70 hover:text-ctx-blue transition-colors font-medium"
          >
            Why DRL
          </button>
          <button
            onClick={() => {
              onNavigate('home');
              setTimeout(() => document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' }), 100);
            }}
            className="text-white/70 hover:text-ctx-blue transition-colors font-medium"
          >
            How We Deliver
          </button>
          <button
            onClick={() => {
              onNavigate('home');
              setTimeout(() => document.getElementById('brands')?.scrollIntoView({ behavior: 'smooth' }), 100);
            }}
            className="text-white/70 hover:text-ctx-blue transition-colors font-medium"
          >
            Brands
          </button>
          <button
            onClick={() => {
              onNavigate('home');
              setTimeout(() => document.getElementById('performance')?.scrollIntoView({ behavior: 'smooth' }), 100);
            }}
            className="text-white/70 hover:text-ctx-blue transition-colors font-medium"
          >
            Performance
          </button>
          <button
            onClick={() => onNavigate('quote')}
            className="text-white/70 hover:text-ctx-blue transition-colors font-medium"
          >
            Request a Quote
          </button>
          <a
            href="#"
            className="text-white/70 hover:text-ctx-blue transition-colors font-medium"
          >
            Privacy Policy
          </a>
        </div>

        {/* Contact info */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-10 mb-10 text-sm">
          <a href="tel:+19854988242" className="flex items-center gap-2 text-white/70 hover:text-ctx-blue transition-colors">
            <Phone className="w-4 h-4" />
            <span>(985) 498-8242</span>
          </a>
          <a href="mailto:info@dennisrichardsllc.org" className="flex items-center gap-2 text-white/70 hover:text-ctx-blue transition-colors">
            <Mail className="w-4 h-4" />
            <span>info@dennisrichardsllc.org</span>
          </a>
          <div className="flex items-center gap-2 text-white/70">
            <MapPin className="w-4 h-4" />
            <span>121 Sophie St, Labadieville, LA 70372</span>
          </div>
        </div>

        {/* Certifications */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {['CAGE: 10D44', 'NAICS: 492110', 'NAICS: 492210', 'NAICS: 624210'].map((cert) => (
            <div
              key={cert}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-semibold text-white/60"
            >
              <Shield className="w-3 h-3 text-ctx-blue" />
              {cert}
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-white/10 mb-8"></div>

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-white/40 text-sm">
          <span>&copy; 2026 DRL Management & Logistics. All rights reserved.</span>
          <button
            onClick={() => onNavigate('admin-login')}
            className="text-white/20 hover:text-white/50 transition-colors text-xs font-medium tracking-wide"
          >
            Admin
          </button>
        </div>
      </div>
    </footer>
  );
}
