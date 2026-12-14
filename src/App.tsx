import { useCallback, useEffect, useState } from 'react';
import { AbilityCardModal } from './components/AbilityCardModal';
import { DisciplineView } from './components/DisciplineView';
import { DoorsSection } from './components/DoorsSection';
import { Footer } from './components/Footer';
import { HeaderBar } from './components/HeaderBar';
import { HeroSection } from './components/HeroSection';
import { HireMeModal } from './components/HireMeModal';
import { MenuOverlay } from './components/MenuOverlay';
import { Preloader } from './components/Preloader';
import { PullCord } from './components/PullCord';
import { SkillsSection } from './components/SkillsSection';
import { StorySection } from './components/StorySection';
import { DisciplineId } from './data/portfolioData';

const MODE_STORAGE_KEY = 'siddharth-portfolio-mode';

export function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [mode, setMode] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(MODE_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignore storage failure
    }
    return 'light';
  });
  const [activeDiscipline, setActiveDiscipline] = useState<DisciplineId | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hireOpen, setHireOpen] = useState(false);
  const [abilityOpen, setAbilityOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-mode', mode);
    try {
      localStorage.setItem(MODE_STORAGE_KEY, mode);
    } catch {
      // ignore storage failure
    }
  }, [mode]);

  const toggleMode = useCallback(() => {
    const nextMode = mode === 'light' ? 'dark' : 'light';
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (typeof doc.startViewTransition === 'function') {
      doc.startViewTransition(() => setMode(nextMode));
    } else {
      setMode(nextMode);
    }
  }, [mode]);

  const scrollToSection = useCallback((sectionId?: string) => {
    setActiveDiscipline(null);
    window.setTimeout(() => {
      if (!sectionId) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  }, []);

  const openDiscipline = useCallback((id: DisciplineId) => {
    setActiveDiscipline(id);
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {!preloaderDone && <Preloader onDone={() => setPreloaderDone(true)} />}

      <HeaderBar
        onOpenMenu={() => setMenuOpen(true)}
        activeSubpage={activeDiscipline}
        onBackToDoors={() => scrollToSection('doors')}
      />

      <PullCord mode={mode} onToggle={toggleMode} />

      {activeDiscipline ? (
        <DisciplineView
          disciplineId={activeDiscipline}
          onSelectDoor={openDiscipline}
          onOpenHire={() => setHireOpen(true)}
        />
      ) : (
        <main>
          <HeroSection
            onOpenHire={() => setHireOpen(true)}
            onSeeWork={() => scrollToSection('doors')}
            onOpenAbilityCard={() => setAbilityOpen(true)}
          />
          <DoorsSection onSelectDoor={openDiscipline} />
          <SkillsSection />
          <StorySection />
        </main>
      )}

      <Footer
        onOpenHire={() => setHireOpen(true)}
        onSeeWork={() => scrollToSection('doors')}
        onOpenDiscipline={openDiscipline}
        onNavigateHomeSection={scrollToSection}
        onOpenAbilityCard={() => setAbilityOpen(true)}
      />

      <MenuOverlay
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigateHomeSection={scrollToSection}
        onOpenDiscipline={openDiscipline}
        onOpenHire={() => setHireOpen(true)}
        onOpenAbilityCard={() => setAbilityOpen(true)}
      />

      <HireMeModal open={hireOpen} onClose={() => setHireOpen(false)} />

      <AbilityCardModal open={abilityOpen} onClose={() => setAbilityOpen(false)} />
    </>
  );
}

export default App;
