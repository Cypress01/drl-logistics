import { ArrowRight, Phone } from 'lucide-react';

interface CTAProps {
  onQuote: () => void;
}

export default function CTA({ onQuote }: CTAProps) {
  return (
    <section className="relative py-28 md:py-36 overflow-hidden">
      {/* Dark gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-ctx-deep via-ctx-mid to-ctx-deep"></div>

      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-ctx-blue to-transparent"></div>

      {/* Orbiting glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-ctx-blue rounded-full opacity-[0.08] blur-[160px] animate-pulse-glow"></div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      ></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6">
          Ready to Cut Costs and Scale
          <br />
          Your Logistics?
        </h2>
        <p className="text-lg text-white/60 max-w-2xl mx-auto mb-10">
          Choose the logistics partner trusted nationwide for unbeatable pricing,
          reliable delivery, and scalable logistics solutions.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <button
            onClick={onQuote}
            className="group inline-flex items-center justify-center gap-3 h-[52px] sm:h-[46px] md:h-[52px] px-8 rounded-xl font-bold text-[15px] uppercase text-ctx-navy bg-white transition-all focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-ctx-deep min-w-[220px] hover:shadow-[0_10px_24px_rgba(255,255,255,0.3)] hover:-translate-y-[6px] hover:scale-[1.02] active:translate-y-0 active:scale-100"
          >
            Request a Quote
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <a
            href="tel:+19854988242"
            className="group inline-flex items-center justify-center gap-3 h-[52px] sm:h-[46px] md:h-[52px] px-8 rounded-xl font-bold text-[15px] uppercase text-white bg-transparent border-2 border-white/30 transition-all focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-ctx-deep min-w-[220px] hover:bg-white/10 hover:border-white hover:-translate-y-[6px] hover:scale-[1.02] active:translate-y-0 active:scale-100"
          >
            <Phone className="w-4 h-4" />
            Call Us Now
          </a>
        </div>
      </div>
    </section>
  );
}
