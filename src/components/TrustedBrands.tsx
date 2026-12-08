import { useEffect, useRef, useState } from 'react';

const brands: { name: string; initial: string; logo?: string }[] = [
  { name: 'Pelican Companies of America', initial: 'P', logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/PELICAN-COMPANIES-LOGO-ieIDuwAPCZwfrIMgmS6zVw3GVoWcVO.png' },
  { name: 'Tiger Island Hardware & Outdoors', initial: 'T', logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1796749287756-7scINPwktWTS5NQoKNHgoco70Q7WA9.jpg' },
  { name: 'Clinic Pharmacy', initial: 'C', logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1796749291673-GeMNazTmg0VZjMK3lYBcpesDPE2Z4K.jpg' },
  { name: 'GJ Curbside', initial: 'G', logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1796749940381-dPhTCwjMEYGuuwnLOaxImNWcaF14JM.jpg' },
  { name: 'Patterson State Bank', initial: 'P', logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1796749933648-52qrAKaPshzjlXmMUZfcQEMMCevbys.jpg' },
  { name: 'Barousse Furniture', initial: 'B', logo: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1796749918969-tO1QQJlnqKikLTLYwbl2EsQb9PUWE9.jpg' },
];

function BrandLogo({ logo, initial }: { logo?: string; initial: string }) {
  const [failed, setFailed] = useState(false);

  if (!logo || failed) {
    return <span aria-hidden="true" className="text-2xl font-black select-none text-white/80">{initial}</span>;
  }

  return (
    <img
      src={logo}
      alt=""
      className="h-full w-full rounded-xl bg-white p-1 object-contain transition-all duration-500"
      onError={() => setFailed(true)}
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
        <div ref={ref} className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5 max-w-4xl mx-auto">
          {brands.map((brand, i) => (
            <div
              key={brand.name}
              className={`group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 flex flex-col items-center justify-center gap-3 transition-all duration-500 hover:bg-white/10 hover:border-ctx-blue/40 hover:-translate-y-2 ${
                visible ? 'animate-logo-enter' : 'opacity-0'
              }`}
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              {/* Logo — glassmorphism pill */}
              <div className="w-20 h-20 p-3 flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_4px_16px_rgba(0,0,0,0.25)] group-hover:bg-white/20 group-hover:border-white/35 group-hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_8px_32px_rgba(38,99,255,0.18)] transition-all duration-500">
                <BrandLogo logo={brand.logo} initial={brand.initial} />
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

