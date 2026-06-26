import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './Preloader.css';

const Preloader = ({ onComplete }) => {
  const loaderRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 10) + 1;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        
        // Cinematic exit
        gsap.to('.loader-text', { y: -50, opacity: 0, duration: 0.5 });
        gsap.to(loaderRef.current, {
          yPercent: -100,
          duration: 1.2,
          ease: 'power4.inOut',
          delay: 0.5,
          onComplete: onComplete
        });
      }
      setProgress(current);
    }, 50);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="preloader" ref={loaderRef}>
      <div className="loader-content">
        <h1 className="loader-brand">Shanmuga Priya G</h1>
        <div className="loader-progress">
          <div className="loader-text">{progress}%</div>
          <div className="loader-bar-container">
            <div className="loader-bar" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
