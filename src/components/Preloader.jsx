import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './Preloader.css';

const Preloader = ({ onComplete }) => {
  const loaderRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const counter = { value: 0 };
    const tl = gsap.timeline();

    tl.to(counter, {
      value: 100,
      duration: 0.7,
      ease: 'power2.out',
      onUpdate: () => setProgress(Math.round(counter.value)),
    })
      .to('.loader-content', { y: -24, opacity: 0, duration: 0.3, ease: 'power2.in' }, '+=0.05')
      .to(
        loaderRef.current,
        {
          yPercent: -100,
          duration: 0.65,
          ease: 'power4.inOut',
          onComplete,
        },
        '-=0.15'
      );

    return () => tl.kill();
  }, [onComplete]);

  return (
    <div className="preloader" ref={loaderRef}>
      <div className="loader-content">
        <p className="loader-kicker">B2B Demand Generation</p>
        <h1 className="loader-brand">Shanmuga Priya G</h1>
        <div className="loader-progress">
          <div className="loader-bar-container">
            <div className="loader-bar" style={{ width: `${progress}%` }} />
          </div>
          <div className="loader-text">{progress}%</div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
