import React, { useState, useEffect } from 'react';
import smileImg from '../assets/roche-smile.png';
import seriousImg from '../assets/roche-serious.png';
import smirkImg from '../assets/roche-smirk.png';
import prettyImg from '../assets/roche-pretty.png';
import modelImg from '../assets/roche-model.png';

const expressionMap = {
  serious: seriousImg,
  smile: smileImg,
  smirk: smirkImg,
  pretty: prettyImg,
  model: modelImg,
};

const CLICK_CYCLE = ['serious', 'smile', 'smirk', 'pretty', 'model'];

export default function Hero({ onOpenResume, onNavigateContact }) {
  // Profile Expression State: starts on serious face as requested
  const [expression, setExpression] = useState('serious');
  const [hasScrolled, setHasScrolled] = useState(false);

  // Preload expression images for instant switching
  useEffect(() => {
    Object.values(expressionMap).forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Scroll detection: When user starts scrolling, transition to serious
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15 && !hasScrolled) {
        setHasScrolled(true);
        setExpression('serious');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasScrolled]);

  // Click handler: cycle through the expressions (interactive)
  const handlePictureClick = () => {
    setExpression((prev) => {
      const idx = CLICK_CYCLE.indexOf(prev);
      const nextIdx = (idx + 1) % CLICK_CYCLE.length;
      return CLICK_CYCLE[nextIdx];
    });
  };

  const currentImgSrc = expressionMap[expression] || seriousImg;

  return (
    <section className="relative pt-8 pb-14 md:pt-12 md:pb-18 overflow-hidden bg-transparent">
      <style>{`
        @keyframes cleanHeroPop {
          0% {
            opacity: 0;
            transform: scale(0.85) translateY(24px);
          }
          65% {
            opacity: 1;
            transform: scale(1.02) translateY(-4px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        .clean-hero-pop {
          animation: cleanHeroPop 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center text-center">
        {/* Large, Centered Profile Picture with Clean Pop Animation */}
        <div
          onClick={handlePictureClick}
          className="clean-hero-pop relative cursor-pointer select-none max-w-sm sm:max-w-md md:max-w-lg w-full flex items-center justify-center transition-transform hover:scale-[1.015] active:scale-[0.985]"
          style={{ touchAction: 'manipulation' }}
          aria-label="Profile Picture (Click to change expression)"
        >
          <img
            src={currentImgSrc}
            alt="Roche-Ann P. Mapait"
            className="w-full h-auto max-h-[65vh] sm:max-h-[70vh] object-contain select-none"
            style={{
              background: 'transparent',
              filter: 'none',
            }}
          />
        </div>

        {/* Small Tagline Below Picture Only */}
        <div className="mt-5 sm:mt-6 space-y-1.5 clean-hero-pop">
          <p
            className="text-base sm:text-lg md:text-xl font-bold text-[#2E3A3A] tracking-tight font-lato"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            "Where Logic Meets Imagination"
          </p>
          <p
            className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#3E8E8E] font-space-mono"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            Code. Create. Conquer.
          </p>
        </div>
      </div>
    </section>
  );
}
