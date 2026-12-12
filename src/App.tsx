import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import About from './components/About';
import Methodology from './components/Methodology';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

function App() {
  const scrollToPrecios = () => {
    const element = document.getElementById('precios');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-900">
      <Navigation onCtaClick={scrollToPrecios} />
      <Hero onCtaClick={scrollToPrecios} />
      <Portfolio />
      <Pricing />
      <About />
      <Methodology />
      <FAQ />
      <Footer />
      <FloatingButtons />
    </div>
  );
}

export default App;
