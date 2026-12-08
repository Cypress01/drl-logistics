import { useEffect, useRef, useState } from 'react';
import { DollarSign, Clock, Network, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: DollarSign,
    title: 'Competitive Pricing',
    description: 'Tailored rate structures built around your delivery volume and operational needs.',
  },
  {
    icon: Clock,
    title: 'Always On',
    description: '24/7/365 operations with real-time visibility and instant support.',
  },
  {
    icon: Network,
    title: 'Full Logistics Support',
    description: 'From single shipments to enterprise-scale logistics.',
  },
  {
    icon: ShieldCheck,
    title: 'Proven Reliability',
    description: 'Over 12 years and 1500+ deliveries serving top companies.',
  },
];

export default function WhyChoose() {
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
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="why" className="relative py-28 md:py-36 overflow-hidden">
      {/* Dark gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-ctx-deep via-ctx-mid via-ctx-steel to-ctx-bright"></div>

      {/* Orbiting glows */}
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-ctx-blue rounded-full opacity-[0.1] blur-[120px] animate-orbit-slow"></div>
      <div className="absolute bottom-1/4 left-1/4 w-[700px] h-[700px] bg-ctx-blue rounded-full opacity-[0.08] blur-[140px] animate-orbit-medium"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <p className="text-ctx-blue font-bold text-sm uppercase tracking-[0.2em] mb-4">
            Why Choose DRL
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
            Experience unmatched reliability,
            <br />
            transparency, and cost efficiency
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Trusted by companies nationwide.
          </p>
        </div>

        {/* Feature cards */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 lg:gap-7">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 transition-all duration-500 hover:bg-white/10 hover:border-ctx-blue/40 hover:-translate-y-2 ${
                  visible ? 'animate-card-fade-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${i * 0.12}s` }}
              >
                {/* Glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-ctx-blue/0 to-ctx-blue/0 group-hover:from-ctx-blue/10 group-hover:to-transparent transition-all duration-500"></div>

                {/* Icon */}
                <div className="relative mb-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-ctx-blue to-ctx-bright flex items-center justify-center shadow-lg group-hover:shadow-[0_8px_24px_rgba(38,99,255,0.9)] transition-all duration-500 group-hover:scale-110">
                    <Icon className="w-7 h-7 text-white" strokeWidth={2} />
                  </div>
                </div>

                {/* Content */}
                <h3 className="relative text-xl font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="relative text-white/60 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
