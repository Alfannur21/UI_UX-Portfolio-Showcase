import { useState } from 'react';
import { Portfolio } from './components/Portfolio';
import { DigitalArchive } from './components/DigitalArchive';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';

export default function App() {
  const [activeSection, setActiveSection] = useState<'home' | 'portfolio' | 'archive'>('home');

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      
      {activeSection === 'home' && <Hero setActiveSection={setActiveSection} />}
      {activeSection === 'portfolio' && <Portfolio />}
      {activeSection === 'archive' && <DigitalArchive />}
    </div>
  );
}
