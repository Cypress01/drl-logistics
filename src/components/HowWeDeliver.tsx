import { useEffect, useRef, useState } from 'react';
import {
  Package,
  Route,
  Gem,
  Building2,
  MapPin,
  Navigation,
  FileCheck,
  LayoutDashboard,
} from 'lucide-react';

const services = [
  {
    icon: Package,
    title: 'Final Mile & Same-Day Delivery',
    description: 'Fast, reliable delivery with guaranteed time windows.',
  },
  {
    icon: Route,
    title: 'Scheduled Route & Distribution',
    description: 'Optimized recurring routes that maximize efficiency and lower costs.',
  },
  {
    icon: Gem,
    title: 'Specialty & White-Glove Logistics',
    description: 'Premium handling with expert care for sensitive, high-value shipments.',
  },
  {
    icon: Building2,
    title: 'Medical, Government & Secure Delivery',
    description: 'Compliant, controlled delivery for regulated industries and secure environments.',
  },
];

const technology = [
  {
    icon: MapPin,
    title: 'Real-Time GPS Tracking',
    description: 'End-to-end visibility with live delivery updates and accurate ETAs.',
  },
  {
    icon: Navigation,
    title: 'Dynamic Routing & Dispatch',
    description: 'AI-powered routing for faster delivery times and maximum cost savings.',
  },
  {
    icon: FileCheck,
    title: 'Digital Chain-of-Custody',
    description: 'Verified handoffs with secure digital documentation and proof of delivery.',
  },
  {
    icon: LayoutDashboard,
    title: 'API & Dashboard Integration',
    description: 'Centralized command center with complete logistics data and control.',
  },
];

export default function HowWeDeliver() {
  const [visibleServices, setVisibleServices] = useState(false);
  const [visibleTech, setVisibleTech] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const techRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs1 = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisibleServices(true); obs1.disconnect(); } },
      { threshold: 0.15 }
    );
    if (servicesRef.current) obs1.observe(servicesRef.current);

    const obs2 = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisibleTech(true); obs2.disconnect(); } },
      { threshold: 0.15 }
    );
    if (techRef.current) obs2.observe(techRef.current);

    return () => { obs1.disconnect(); obs2.disconnect(); };
  }, []);

  return (
    <section id="how" className="relative py-28 md:py-36 overflow-hidden">
      {/* Light background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-ctx-mist to-ctx-haze"></div>
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-ctx-blue rounded-full opacity-[0.03] blur-[100px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <p className="text-ctx-blue font-bold text-sm uppercase tracking-[0.2em] mb-4">
            How We Deliver
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-ctx-navy leading-tight mb-4 max-w-3xl mx-auto">
            Scalable, cost-effective logistics solutions
          </h2>
          <p className="text-lg text-ctx-navy/60 max-w-2xl mx-auto">
            Powered by advanced technology and a trusted delivery network.
          </p>
        </div>

        {/* Services */}
        <div ref={servicesRef} className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mb-20">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`group relative bg-white border border-ctx-navy/8 rounded-2xl p-8 md:p-10 transition-all duration-500 hover:border-ctx-blue/30 hover:shadow-[0_12px_32px_rgba(38,99,255,0.12)] hover:-translate-y-1 ${
                  visibleServices ? 'animate-card-fade-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="flex items-start gap-5">
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-ctx-navy to-ctx-mid flex items-center justify-center shadow-lg group-hover:translate-y-[-4px] group-hover:shadow-[0_12px_32px_rgba(38,99,255,0.6)] transition-all duration-500">
                    <Icon className="w-7 h-7 text-white" strokeWidth={2} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-ctx-navy mb-2">
                      {service.title}
                    </h3>
                    <p className="text-ctx-navy/60 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Technology header */}
        <div className="flex items-center gap-4 mb-10">
          <div className="flex-shrink-0 w-1 h-10 bg-ctx-blue rounded-full"></div>
          <h3 className="text-2xl md:text-3xl font-extrabold text-ctx-navy">
            Technology That Keeps You In Control
          </h3>
        </div>

        {/* Technology grid */}
        <div ref={techRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {technology.map((tech, i) => {
            const Icon = tech.icon;
            return (
              <div
                key={tech.title}
                className={`group relative bg-white border border-ctx-navy/8 rounded-2xl p-7 transition-all duration-500 hover:border-ctx-blue/30 hover:shadow-[0_12px_32px_rgba(38,99,255,0.12)] hover:-translate-y-1 ${
                  visibleTech ? 'animate-card-fade-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-ctx-blue/10 flex items-center justify-center mb-5 group-hover:bg-ctx-blue transition-all duration-500">
                  <Icon className="w-6 h-6 text-ctx-blue group-hover:text-white transition-colors duration-500" strokeWidth={2} />
                </div>
                <h4 className="text-lg font-bold text-ctx-navy mb-2">
                  {tech.title}
                </h4>
                <p className="text-sm text-ctx-navy/60 leading-relaxed">
                  {tech.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
