import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { BackToTop } from './components/BackToTop';
import { ContactDrawer } from './components/ContactDrawer';
import { HeroScrollStage } from './components/HeroScrollStage';
import { Navbar } from './components/Navbar';
import { QuickNav } from './components/QuickNav';
import { PortfolioSections } from './components/PortfolioSections';
import { useRevealObserver } from './hooks/useRevealObserver';
import { CertificationPage } from './pages/CertificationPage';
import { HackathonPage } from './pages/HackathonPage';

interface HomePageProps {
  onOpenContact: () => void;
}

function HomePage({ onOpenContact }: HomePageProps) {
  return (
    <>
      <HeroScrollStage onOpenContact={onOpenContact} />
      <PortfolioSections onOpenContact={onOpenContact} />
    </>
  );
}

export function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  useRevealObserver();

  return (
    <div className="app-shell">
      <Navbar onOpenContact={() => setIsContactOpen(true)} />
      <main>
        <Routes>
          <Route
            path="/"
            element={<HomePage onOpenContact={() => setIsContactOpen(true)} />}
          />
          <Route path="/hackathon" element={<HackathonPage />} />
          <Route path="/certification" element={<CertificationPage />} />
        </Routes>
      </main>
      <ContactDrawer
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
      <QuickNav />
      <BackToTop />
    </div>
  );
}

export default App;
