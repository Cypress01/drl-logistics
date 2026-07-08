import { useEffect, useRef, useState } from 'react';
import { Package, Clock, Award } from 'lucide-react';

const stats = [
  {
    icon: Package,
    value: 2000000,
    suffix: '+',
    label: 'Successful Deliveries',
    description: 'And counting — powered by precision logistics and real-time visibility.',
    format: (n: number) => (n >= 1000000 ? `${(n / 1000000).toFixed(1)}M` : n.toLocaleString()),
  },
  {
    icon: Clock,
    value: 99,
    suffix: '%',
    label: 'On-Time Rate',
    description: 'Delivering reliability across every service tier.',
    format: (n: number) => n.toString(),
  },
  {
    icon: Award,
    value: 12,
    suffix: '+',
    label: 'Years of Excellence',
    description: 'Proven expertise trusted by leading brands nationwide.',
    format: (n: number) => n.toString(),
  },
];

function CountUp({ end, format, suffix }: { end: number; format: (n: number) => string; suffix: string }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          const duration = 2000;
          const steps = 60;
          const increment = end / steps;
          let current = 0;
          const interval = setInterval(() => {
            current += increment;
            if (current >= end) {
              setCount(end);
              clearInterval(interval);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, started]);

  return (
    <span ref={ref}>
      {format(count)}{suffix}
    </span>
  );
}

export default function Performance() {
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
    <section id="performance" className="relative py-28 md:py-36 overflow-hidden">
      {/* Light background */}
      <div className="absolute inset-0 bg-gradient-to-br from-ctx-mist via-white to-ctx-haze"></div>

      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-ctx-blue rounded-full opacity-[0.04] blur-[140px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <p className="text-ctx-blue font-bold text-sm uppercase tracking-[0.2em] mb-4">
            Performance That Scales With You
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-ctx-navy leading-tight mb-4">
            Industry-leading results trusted by
            <br />
            top enterprises nationwide
          </h2>
        </div>

        {/* Stats grid */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-7 max-w-6xl mx-auto">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className={`group relative bg-white border border-ctx-navy/8 rounded-2xl p-8 md:p-10 text-center transition-all duration-500 hover:border-ctx-blue/30 hover:shadow-[0_12px_32px_rgba(38,99,255,0.12)] hover:-translate-y-2 overflow-hidden ${
                  visible ? 'animate-card-fade-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-ctx-blue group-hover:w-20 transition-all duration-500"></div>

                {/* Icon */}
                <div className="inline-flex w-16 h-16 rounded-2xl bg-gradient-to-br from-ctx-blue to-ctx-bright items-center justify-center mb-6 shadow-lg group-hover:shadow-[0_0_60px_rgba(38,99,255,0.4)] transition-all duration-500">
                  <Icon className="w-8 h-8 text-white" strokeWidth={2} />
                </div>

                {/* Value */}
                <div className="text-4xl md:text-5xl font-extrabold text-ctx-navy mb-3 tracking-tight">
                  <CountUp end={stat.value} format={stat.format} suffix={stat.suffix} />
                </div>

                {/* Label */}
                <h3 className="text-lg font-bold text-ctx-navy mb-3">
                  {stat.label}
                </h3>

                {/* Description */}
                <p className="text-sm text-ctx-navy/60 leading-relaxed max-w-xs mx-auto">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
