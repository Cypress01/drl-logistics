import { useEffect, useRef, useState } from 'react';
import {
  Film,
  Ghost,
  Mountain,
  Trophy,
  Landmark,
  Sparkles,
  Hotel,
  Gem,
  Palmtree,
  Medal,
  GraduationCap,
} from 'lucide-react';

const brands = [
  { name: 'Fox Entertainment', icon: Film },
  { name: 'Snapchat', icon: Ghost },
  { name: 'Paramount', icon: Mountain },
  { name: 'Los Angeles Lakers', icon: Trophy },
  { name: 'SoFi Stadium', icon: Landmark },
  { name: 'Neiman Marcus', icon: Sparkles },
  { name: 'Ritz-Carlton', icon: Hotel },
  { name: 'Hotel Bel-Air', icon: Gem },
  { name: 'PelicanHill Resort', icon: Palmtree },
  { name: 'LA Country Club', icon: Medal },
  { name: 'Pepperdine University', icon: GraduationCap },
];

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
          {brands.map((brand, i) => {
            const Icon = brand.icon;
            return (
              <div
                key={brand.name}
                className={`group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 transition-all duration-500 hover:bg-white/10 hover:border-ctx-blue/40 hover:-translate-y-2 ${
                  visible ? 'animate-logo-enter' : 'opacity-0'
                }`}
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-ctx-blue/20 transition-all duration-500">
                  <Icon className="w-6 h-6 text-white/70 group-hover:text-white transition-colors" strokeWidth={1.8} />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-white/70 group-hover:text-white transition-colors text-center leading-tight">
                  {brand.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
