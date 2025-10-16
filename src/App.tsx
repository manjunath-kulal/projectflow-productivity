import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { Features } from './components/Features';
import { BentoFeatures } from './components/BentoFeatures';
import { Testimonials } from './components/Testimonials';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { CursorSpotlight } from './components/CursorSpotlight';
import { CommandPalette } from './components/CommandPalette';

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <CursorSpotlight />
      <CommandPalette />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Features />
        <BentoFeatures />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
