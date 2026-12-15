import { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import LeadForm from './components/LeadForm';
import About from './components/About';
import Methodology from './components/Methodology';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import CookieBanner from './components/CookieBanner';

export default function App() {
  const [plan, setPlan] = useState('');
  const selectPlan = (id: string) => {
    setPlan(id);
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Portfolio />
        <Testimonials />
        <Pricing onSelect={selectPlan} />
        <About />
        <Methodology />
        <FAQ />
        <LeadForm plan={plan} onPlanChange={setPlan} />
      </main>
      <Footer />
      <FloatingButtons />
      <CookieBanner />
    </>
  );
}
