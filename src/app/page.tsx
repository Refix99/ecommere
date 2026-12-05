'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Showcase from '@/components/Showcase';
import WhyChooseUs from '@/components/WhyChooseUs';
import Pricing from '@/components/Pricing';
import TechStack from '@/components/TechStack';
import Footer from '@/components/Footer';

export default function Home() {
  useScrollReveal();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Showcase />
        <WhyChooseUs />
        <Pricing />
        <TechStack />
      </main>
      <Footer />
    </>
  );
}
