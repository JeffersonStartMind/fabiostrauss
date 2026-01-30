import React, { useEffect } from 'react';
import { Hero } from './components/Hero';
import { PainSection } from './components/PainSection';
import { MethodSection } from './components/MethodSection';
import { MentorSection } from './components/MentorSection';
import { SelectionSection } from './components/SelectionSection';
import { Footer } from './components/Footer';

function App() {
  // Smooth scroll behavior check
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="min-h-screen bg-obsidian text-pearl selection:bg-champagne-500 selection:text-obsidian">
      <main>
        <Hero />
        <PainSection />
        <MethodSection />
        <MentorSection />
        <SelectionSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;