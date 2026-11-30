import React, { useState } from 'react';
import LoadingScreen from './components/layout/LoadingScreen';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import LivingBackground from './components/common/LivingBackground';
import SnakeCursor from './components/common/SnakeCursor';
import EasterEggModal from './components/common/EasterEggModal';
import MusicPlayer from './components/common/MusicPlayer';

import Hero from './components/sections/Hero';
import AboutProfile from './components/sections/AboutProfile';
import JourneyTimeline from './components/sections/JourneyTimeline';
import AcademicDashboard from './components/sections/AcademicDashboard';
import SkillsArsenal from './components/sections/SkillsArsenal';
import ProjectsForge from './components/sections/ProjectsForge';
import OpenSourceCommand from './components/sections/OpenSourceCommand';
import CodingArena from './components/sections/CodingArena';
import AchievementsVault from './components/sections/AchievementsVault';
import CommandCenter from './components/sections/CommandCenter';
import TransmitMessage from './components/sections/TransmitMessage';

import { useScrollProgress } from './hooks/useScrollProgress';
import { useSoundEffects } from './hooks/useSoundEffects';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isCursorEnabled, setIsCursorEnabled] = useState(true);

  const { isScrolled, activeSection } = useScrollProgress();
  const soundEffects = useSoundEffects();
  const backgroundMusic = useBackgroundMusic();

  const toggleCursor = () => {
    setIsCursorEnabled((prev) => !prev);
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#FFFFFF] selection:bg-[#7C3AED] selection:text-white font-sans overflow-x-hidden">
      
      {/* 0. Custom Cinematic Loading Screen */}
      {isLoading && (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      )}

      {/* 1. Custom Segmented Glowing Snake Cursor */}
      <SnakeCursor isEnabled={isCursorEnabled} />

      {/* 2. Multi-Layer Living Canvas Background */}
      <LivingBackground />

      {/* 3. Floating 80s Supernatural Synthwave Music Controller & Visualizer */}
      <MusicPlayer musicHook={backgroundMusic} />

      {/* 4. Floating Cinematic Glassmorphic Navigation */}
      <Navbar
        activeSection={activeSection}
        isScrolled={isScrolled}
        isSoundEnabled={soundEffects.isSoundEnabled}
        toggleSound={soundEffects.toggleSound}
        isCursorEnabled={isCursorEnabled}
        toggleCursor={toggleCursor}
        soundEffects={soundEffects}
      />

      {/* Main Experience Flow */}
      <main className="relative z-10">
        
        {/* Section 01: Hero Singularity */}
        <Hero soundEffects={soundEffects} />

        {/* Section 02: Player Profile & Architect Overview */}
        <AboutProfile soundEffects={soundEffects} />

        {/* Section 03: The Chronicles Timeline */}
        <JourneyTimeline soundEffects={soundEffects} />

        {/* Section 04: Foundational Competencies & Technical Rigor */}
        <AcademicDashboard soundEffects={soundEffects} />

        {/* Section 05: Tech Arsenal & Interactive Skills */}
        <SkillsArsenal soundEffects={soundEffects} />

        {/* Section 06: Projects Forge */}
        <ProjectsForge soundEffects={soundEffects} />

        {/* Section 06.5: Open Source Command Center (16 Big Tech Merged PRs) */}
        <OpenSourceCommand soundEffects={soundEffects} />

        {/* Section 07: The Arena & Coder's War Room */}
        <CodingArena soundEffects={soundEffects} />

        {/* Section 08: Achievements Vault */}
        <AchievementsVault soundEffects={soundEffects} />

        {/* Section 09: The Command Center (Interactive Strategy Room) */}
        <CommandCenter soundEffects={soundEffects} />

        {/* Section 10: Transmit Message Array */}
        <TransmitMessage soundEffects={soundEffects} />

      </main>

      {/* 5. Cinematic Footer */}
      <Footer soundEffects={soundEffects} />

      {/* 6. Easter Egg Override Protocol Modal */}
      <EasterEggModal playUnlockSound={soundEffects.playVaultUnlock} />

    </div>
  );
}
