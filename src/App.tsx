import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import FeaturedBook from './sections/FeaturedBook';
import About from './sections/About';
import Books from './sections/Books';
import Speaking from './sections/Speaking';
import Media from './sections/Media';
import Newsletter from './sections/Newsletter';
import Footer from './sections/Footer';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Initialize scroll-triggered animations
    const ctx = gsap.context(() => {
      // Refresh ScrollTrigger after all content loads
      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-cream">
      <Navigation />
      <main>
        <Hero />
        <FeaturedBook />
        <About />
        <Books />
        <Speaking />
        <Media />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

export default App;
