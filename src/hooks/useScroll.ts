import { useEffect, useState } from 'react';
import {
  letterSections,
  navItems,
  type SectionId,
} from '../data/content';

type PageScrollState = {
  progress: number;
  activeSection: SectionId;
  scrolled: boolean;
};

/** Tracks reading progress, header state, and the section currently in view. */
export function usePageScroll(): PageScrollState {
  const [state, setState] = useState<PageScrollState>({
    progress: 0,
    activeSection: 'top',
    scrolled: false,
  });

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      const scrolled = y > 24;
      const threshold = window.innerHeight * 0.38;

      let activeSection: SectionId = 'top';
      for (const item of navItems) {
        if (item.id === 'top') continue;
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          activeSection = item.id;
        }
      }
      if (max > 0 && y >= max - 2) activeSection = 'contact';

      setState((previous) => {
        if (
          previous.progress === progress &&
          previous.activeSection === activeSection &&
          previous.scrolled === scrolled
        ) {
          return previous;
        }
        return { progress, activeSection, scrolled };
      });
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return state;
}

/** Tracks which numbered section of the letter is currently being read. */
export function useActiveLetterSection(): string {
  const [active, setActive] = useState<string>(letterSections[0].id);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      let current: string = letterSections[0].id;
      for (const section of letterSections) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= 190) current = section.id;
      }
      setActive((previous) => (previous === current ? previous : current));
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return active;
}

/** Adds a subtle reveal-on-scroll effect to elements marked with [data-reveal]. */
export function useRevealOnScroll(): void {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]'),
    );
    if (elements.length === 0) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
