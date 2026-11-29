import { useState, useEffect, useRef } from 'react';

const SECTIONS = ['hero', 'about', 'chronicles', 'academic', 'skills', 'projects', 'open-source', 'arena', 'vault', 'command-center', 'contact'];

export function useScrollProgress() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const tickingRef = useRef(false);
  const isScrolledRef = useRef(false);
  const activeSectionRef = useRef('hero');

  useEffect(() => {
    const handleScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;

      requestAnimationFrame(() => {
        const currentScroll = window.scrollY;

        // 1. Scrolled threshold check (only trigger state if changed)
        const nextIsScrolled = currentScroll > 60;
        if (nextIsScrolled !== isScrolledRef.current) {
          isScrolledRef.current = nextIsScrolled;
          setIsScrolled(nextIsScrolled);
        }

        // 2. Active section detection (only trigger state if changed)
        const midScreen = window.innerHeight * 0.35;
        let detected = activeSectionRef.current;

        for (const sectionId of SECTIONS) {
          const el = document.getElementById(sectionId);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= midScreen && rect.bottom >= midScreen) {
              detected = sectionId;
              break;
            }
          }
        }

        if (detected !== activeSectionRef.current) {
          activeSectionRef.current = detected;
          setActiveSection(detected);
        }

        tickingRef.current = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return { isScrolled, activeSection };
}
