import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Lenis from '@studio-freight/lenis';
import Header from './components/Header';
import PhoenixBackground from './components/PhoenixBackground';
import HeroSection from './components/HeroSection';
import StorySection from './components/StorySection';
import DomainsSection from './components/DomainsSection';
import MembersSection from './components/MembersSection';
import EventsSection from './components/EventsSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';

function App() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 2.2, // long and slow scroll
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.8,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["#000000", "#080202", "#000000"]
  );

  return (
    <motion.div 
      ref={containerRef}
      style={{ backgroundColor }}
      className="relative w-full min-h-screen text-white overflow-hidden transition-colors duration-700 ease-in-out"
    >
      <Header />
      <PhoenixBackground scrollYProgress={scrollYProgress} />
      
      <main className="relative z-10">
        <div id="hero"><HeroSection /></div>
        <div id="story"><StorySection /></div>
        <div id="domains"><DomainsSection /></div>
        <div id="members"><MembersSection /></div>
        <div id="events"><EventsSection /></div>
        <div id="projects"><ProjectsSection /></div>
        <div id="contact"><ContactSection /></div>
      </main>
    </motion.div>
  );
}

export default App;
