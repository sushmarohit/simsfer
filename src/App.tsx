import { useThemeSync } from './hooks/useThemeSync';
import { Navbar } from './components/organisms';
import {
  HeroSection,
  PopularDestinationsSection,
  HoweSIMWorksSection,
  DeviceCompatibilitySection,
  WhySimsferSection,
  SecuritySection,
  GlobalMapSection,
  TestimonialsSection,
  CTABanner,
  Footer,
} from './components/sections';

function App() {
  useThemeSync();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Navbar />
      <main>
        <HeroSection />
        <PopularDestinationsSection />
        <HoweSIMWorksSection />
        <DeviceCompatibilitySection />
        <WhySimsferSection />
        <SecuritySection />
        <GlobalMapSection />
        <TestimonialsSection />
        <CTABanner />
        <Footer />
      </main>
    </div>
  );
}

export default App;
