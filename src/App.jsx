import React from 'react';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import Nav from './components/Nav';
import CommandMenu from './components/CommandMenu';
import useSpotlight from './components/useSpotlight';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Work from './components/Work';
import Skills from './components/Skills';
import About from './components/About';
import Contact from './components/Contact';

const App = () => {
  useSpotlight();
  return (
  <ThemeProvider>
    <MotionConfig reducedMotion="user">
      <Nav />
      <CommandMenu />
      <main>
        <Hero />
        <Experience />
        <Work />
        <Skills />
        <About />
        <Contact />
      </main>
    </MotionConfig>
  </ThemeProvider>
  );
};

export default App;
