import { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import Navigation from './components/Navigation';
import MobileSocialFab from './components/MobileSocialFab';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import LayerDots from './components/LayerDots';
import ThreeCanvas from './components/ThreeCanvas';
import { LayerProvider } from './context/ScrollContext';
import './App.css';

function App() {
  const [loading, setLoading] = useState(true);
  const mainRef = useRef(null);

  useEffect(() => {
    if (loading) return;
    document.documentElement.classList.add('layer-mode');
    return () => document.documentElement.classList.remove('layer-mode');
  }, [loading]);

  return (
    <>
      <CustomCursor />
      {loading ? (
        <Preloader onComplete={() => setLoading(false)} />
      ) : (
        <LayerProvider>
          <div className="app-wrapper" ref={mainRef}>
            <Navigation />
            <LayerDots />
            <MobileSocialFab />
            <ThreeCanvas />
            <div className="canvas-container">
              <Hero />
              <About />
              <Experience />
              <Skills />
              <Education />
              <Contact />
            </div>
          </div>
        </LayerProvider>
      )}
    </>
  );
}

export default App;
