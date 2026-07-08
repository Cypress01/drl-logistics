import Hero from '../components/Hero';
import WhyChoose from '../components/WhyChoose';
import HowWeDeliver from '../components/HowWeDeliver';
import TrustedBrands from '../components/TrustedBrands';
import Performance from '../components/Performance';
import CTA from '../components/CTA';

interface HomePageProps {
  onQuote: () => void;
}

export default function HomePage({ onQuote }: HomePageProps) {
  return (
    <>
      <Hero onQuote={onQuote} />
      <WhyChoose />
      <HowWeDeliver />
      <TrustedBrands />
      <Performance />
      <CTA onQuote={onQuote} />
    </>
  );
}
