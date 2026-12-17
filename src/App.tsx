import { Closing } from './components/Closing';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Letter } from './components/Letter';
import { Plan } from './components/Plan';
import { TrackRecord } from './components/TrackRecord';
import { usePageScroll, useRevealOnScroll } from './hooks/useScroll';

export default function App() {
  const { progress, activeSection, scrolled } = usePageScroll();
  useRevealOnScroll();

  return (
    <>
      <a className="skip-link" href="#letter">
        Skip to the letter
      </a>
      <Header
        progress={progress}
        activeSection={activeSection}
        scrolled={scrolled}
      />
      <main id="main">
        <Hero />
        <Letter />
        <Plan />
        <TrackRecord />
      </main>
      <Closing />
    </>
  );
}
