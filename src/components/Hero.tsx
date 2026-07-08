import { useEffect, useState } from 'react';
import { ArrowRight, Phone, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onQuote: () => void;
}

export default function Hero({ onQuote }: HeroProps) {
  const [count, setCount] = useState(0);
  const target = 2000000;

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(interval);
  }, []);

  const formatCount = (n: number) => {
    if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M+`;
    if (n >= 1000) return `${(n / 1000).toFixed(0)}K+`;
    return `${n}+`;
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-32 sm:py-36 md:py-40">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-ctx-mist via-white to-ctx-haze animate-gradient-drift" style={{ backgroundSize: '200% 200%' }}></div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(to right, #0C1635 1px, transparent 1px), linear-gradient(to bottom, #0C1635 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      ></div>

      {/* Top fade */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 to-white/70"></div>

      {/* Orbiting glows */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-ctx-blue rounded-full opacity-[0.04] blur-[120px] animate-orbit-slow"></div>
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-ctx-deep rounded-full opacity-[0.03] blur-[100px] animate-orbit-slower"></div>
      <div className="absolute bottom-1/4 left-1/3 w-[550px] h-[550px] bg-ctx-blue rounded-full opacity-[0.04] blur-[120px] animate-orbit-medium"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="relative group inline-block mb-8 animate-fade-only" style={{ animationDelay: '0.1s', opacity: 0 }}>
          <div className="absolute inset-0 bg-gradient-to-br from-ctx-blue/20 to-ctx-deep/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
          <div className="relative bg-white/60 backdrop-blur-xl px-12 py-7 rounded-3xl border border-white/50 shadow-[0_8px_32px_rgba(0,0,0,0.12)] group-hover:shadow-[0_12px_48px_rgba(0,0,0,0.16)] transition-all duration-300">
            <p className="text-ctx-blue font-bold text-xs sm:text-sm uppercase tracking-[0.2em] mb-2">
              Moving your business forward
            </p>
          </div>
        </div>

        {/* Headline */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-ctx-navy leading-[1.05] tracking-tight mb-6 animate-headline-enter"
          style={{ opacity: 0 }}
        >
          Same-day delivery and
          <br />
          logistics management
          <br />
          <span className="bg-gradient-to-r from-ctx-blue via-ctx-accent to-ctx-bright bg-clip-text text-transparent">
            built around your operation
          </span>
        </h1>

        {/* Subheadline */}
        <p
          className="text-base sm:text-lg md:text-xl text-ctx-navy/70 max-w-3xl mx-auto mb-4 leading-relaxed animate-subheadline-enter"
          style={{ opacity: 0 }}
        >
          Real-time tracking, optimized routing, coordinated pickups and drop-offs,
          reliable service, and pricing that scales with your business
        </p>

        {/* Trust line */}
        <p
          className="text-sm sm:text-base text-ctx-navy/50 mb-10 animate-subheadline-enter"
          style={{ opacity: 0, animationDelay: '0.3s' }}
        >
          Trusted by leading brands with{' '}
          <span className="font-bold text-ctx-blue">{formatCount(count)}</span>{' '}
          successful deliveries.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center animate-cta-enter" style={{ opacity: 0 }}>
          <button
            onClick={onQuote}
            className="group inline-flex items-center justify-center gap-3 h-[52px] sm:h-[46px] md:h-[52px] px-6 rounded-xl font-bold text-[15px] uppercase text-white bg-ctx-navy transition-all focus:outline-none focus:ring-2 focus:ring-ctx-blue focus:ring-offset-2 min-w-[220px] hover:shadow-[0_10px_24px_rgba(12,22,53,0.35)] hover:-translate-y-[6px] hover:scale-[1.02] active:translate-y-0 active:scale-100"
          >
            Request a Quote
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <a
            href="tel:+19854988242"
            className="group inline-flex items-center justify-center gap-3 h-[52px] sm:h-[46px] md:h-[52px] px-6 rounded-xl font-bold text-[15px] uppercase text-ctx-navy bg-white border-2 border-ctx-navy transition-all focus:outline-none focus:ring-2 focus:ring-ctx-blue focus:ring-offset-2 min-w-[220px] hover:bg-ctx-navy hover:text-white hover:-translate-y-[6px] hover:scale-[1.02] active:translate-y-0 active:scale-100"
          >
            <Phone className="w-4 h-4" />
            Call Us Now
          </a>
        </div>

        {/* Trust indicators */}
        <div
          className="mt-14 flex flex-wrap justify-center items-center gap-x-8 gap-y-3 text-sm text-ctx-navy/60 animate-fade-only"
          style={{ animationDelay: '0.6s', opacity: 0 }}
        >
          {['24/7/365 Operations', 'Real-Time GPS Tracking', '12+ Years Experience', '2M+ Deliveries'].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-ctx-blue" />
              <span className="font-medium">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
