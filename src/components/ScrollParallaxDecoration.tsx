import React, { useState, useEffect } from 'react';

export default function ScrollParallaxDecoration() {
  const [rotationY, setRotationY] = useState(0);
  const [translationY, setTranslationY] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY;
          // Subtly rotate and shift in Y axis based on scrolled depths
          // 360 degrees scale. We cap or damp it for gentle float.
          setRotationY((scrolled * 0.075) % 360);
          setTranslationY(scrolled * -0.08); // Parallax factor
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      className="absolute right-0 left-0 -z-10 pointer-events-none overflow-hidden select-none"
      style={{ top: '15%', bottom: 0 }}
    >
      <div 
        className="sticky top-1/4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-end"
        style={{
          transform: `translateY(${translationY}px)`,
          transition: 'transform 0.15s cubic-bezier(0.1, 0.8, 0.3, 1)',
        }}
      >
        {/* Floating 3D justice Scale Emblem */}
        <div 
          className="opacity-5 md:opacity-10 text-gold-500 w-64 h-64 md:w-96 md:h-96"
          style={{
            transform: `rotateY(${rotationY}deg) rotateZ(5deg)`,
            transformStyle: 'preserve-3d',
            perspective: '1000px',
            transformOrigin: 'center center',
          }}
        >
          {/* Classic Justice Scale vector draft */}
          <svg 
            viewBox="0 0 100 100" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="0.8"
            className="w-full h-full"
          >
            {/* Base */}
            <path d="M 30,95 L 70,95 M 50,95 L 50,20" strokeLinecap="round" />
            <path d="M 45,95 L 50,85 L 55,95" />
            <circle cx="50" cy="18" r="3" fill="currentColor" />
            
            {/* T-bar crossbeam */}
            <path d="M 15,22 L 85,22" strokeWidth="1.2" strokeLinecap="round" />
            
            {/* Left scale basket cables & basket */}
            <path d="M 15,22 L 7,45 L 23,45" />
            <path d="M 15,22 L 15,45" />
            <path d="M 5,45 A 10,12 0 0 0 25,45 Z" fill="currentColor" opacity="0.3" />
            
            {/* Right scale basket cables & basket */}
            <path d="M 85,22 L 77,45 L 93,45" />
            <path d="M 85,22 L 85,45" />
            <path d="M 75,45 A 10,12 0 0 0 95,45 Z" fill="currentColor" opacity="0.3" />

            {/* Inner rings */}
            <circle cx="50" cy="50" r="10" strokeDasharray="2 3" />
            <circle cx="50" cy="50" r="30" strokeDasharray="3 6" />
          </svg>
        </div>
      </div>
    </div>
  );
}
