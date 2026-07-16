import { useEffect, useRef, useState } from 'react';

const brands = [
  { name: 'Fox Entertainment', domain: 'fox.com', initial: 'F' },
  { name: 'Snapchat', domain: 'snapchat.com', initial: 'S' },
  { name: 'Paramount', domain: 'paramount.com', initial: 'P' },
  { name: 'Los Angeles Lakers', domain: 'lakers.com', initial: 'L' },
  { name: 'SoFi Stadium', domain: 'sofistadium.com', initial: 'S' },
  { name: 'Neiman Marcus', domain: 'neimanmarcus.com', initial: 'N' },
  { name: 'Ritz-Carlton', domain: 'ritzcarlton.com', initial: 'R' },
  { name: 'Hotel Bel-Air', domain: 'hotelbelair.com', initial: 'B' },
  { name: 'Pelican Hill Resort', domain: 'pelicanhill.com', initial: 'P' },
  { name: 'LA Country Club', domain: 'thelacc.org', initial: 'L' },
  { name: 'Pepperdine University', domain: 'pepperdine.edu', initial: 'P' },
];

const SOURCES = (domain: string) => [
  `https://logo.uplead.com/${domain}`,
  `https://www.google.com/s2/favicons?domain=${domain}&sz=256`,
];

function BrandLogo({ domain, name, initial }: { domain: string; name: string; initial: string }) {
  const [sourceIndex, setSourceIndex] = useState(0);

  const sources = SOURCES(domain);
  const allFailed = sourceIndex >= sources.length;

  if (allFailed) {
    return (
      <span
        className="text-2xl font-black select-none"
        style={{ color: '#0C1635', opacity: 0.6 }}
      >
        {initial}
      </span>
    );
  }

  return (
    <img
      src={sources[sourceIndex]}
      alt={name}
      className="max-h-9 max-w-[88px] w-auto object-contain rounded-xl transition-all duration-500 grayscale group-hover:grayscale-0"
      onError={() => setSourceIndex((i) => i + 1)}
    />
  );
}

export default function TrustedBrands() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="brands" className="relative overflow-hidden py-28 md:py-36">
      {/* Dark gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-ctx-deep via-ctx-mid to-ctx-steel"></div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      ></div>

      {/* Glow */}
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-ctx-blue rounded-full opacity-[0.1] blur-[140px]"></div>
      <div className="absolute bottom-1/4 right-1/3 w-[500px] h-[500px] bg-ctx-blue rounded-full opacity-[0.08] blur-[120px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <p className="text-ctx-blue font-bold text-sm uppercase tracking-[0.2em] mb-4">
            Trusted by Leading Brands
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4 max-w-3xl mx-auto">
            We proudly support world-class companies
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Across industries such as retail, media, technology, healthcare, hospitality,
            food, and beverage nationwide.
          </p>
        </div>

        {/* Brand grid */}
        <div ref={ref} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-5">
          {brands.map((brand, i) => (
            <div
              key={brand.name}
              className={`group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 flex flex-col items-center justify-center gap-3 transition-all duration-500 hover:bg-white/10 hover:border-ctx-blue/40 hover:-translate-y-2 ${
                visible ? 'animate-logo-enter' : 'opacity-0'
              }`}
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              {/* Logo — glassmorphism pill */}
              <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_4px_16px_rgba(0,0,0,0.25)] group-hover:bg-white/20 group-hover:border-white/35 group-hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_8px_32px_rgba(38,99,255,0.18)] transition-all duration-500">
                <BrandLogo domain={brand.domain} name={brand.name} initial={brand.initial} />
              </div>

              {/* Brand name */}
              <span className="text-xs font-semibold text-white/60 group-hover:text-white/90 transition-colors text-center leading-tight">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

