import React, { useState, useEffect } from 'react';
import LandingHeader from './LandingHeader';
import { LandingPageId } from '../App';
import Footer from './Footer';

interface LandingLayoutProps {
    children: React.ReactNode;
    activePage: LandingPageId;
    setActivePage: (page: LandingPageId) => void;
}

const LandingLayout: React.FC<LandingLayoutProps> = ({ children, activePage, setActivePage }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const touchCheck = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    setIsTouchDevice(touchCheck);

    if (!touchCheck) {
      const handleMouseMove = (event: MouseEvent) => {
        setMousePosition({ x: event.clientX, y: event.clientY });
      };
      window.addEventListener('mousemove', handleMouseMove);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
      };
    }
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-slate-900 text-white overflow-y-auto flex flex-col">
      <div
        className="pointer-events-none fixed inset-0 z-0 transition duration-300"
        style={{
          background: isTouchDevice
            ? `radial-gradient(circle at center 20%, rgba(20, 184, 166, 0.15), transparent 70%)`
            : `radial-gradient(clamp(500px, 40vw, 800px) at ${mousePosition.x}px ${mousePosition.y}px, rgba(20, 184, 166, 0.15), transparent 80%)`,
        }}
      />
      
      <LandingHeader activePage={activePage} setActivePage={setActivePage} />

      <div className="relative z-10 flex flex-col items-center justify-center flex-grow w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        {children}
      </div>

      <div className="relative z-10 mt-auto">
        <Footer />
      </div>
    </div>
  );
};

export default LandingLayout;