import React, { useState, useEffect } from 'react';
import smileImg from '../assets/roche-smile.png';
import seriousImg from '../assets/roche-serious.png';
import smirkImg from '../assets/roche-smirk.png';
import SocialLinks from './Common/SocialLinks';

const expressionMap = {
  serious: seriousImg,
  smile: smileImg,
  smirk: smirkImg,
};

const CLICK_CYCLE = ['serious', 'smile', 'smirk'];

export default function Hero({ onOpenResume, onNavigateContact }) {
  const [typedName, setTypedName] = useState('');
  const fullName = 'Roche-Ann P. Mapait';

  // Profile Expression State: starts on serious face as requested
  const [expression, setExpression] = useState('serious');
  const [hasScrolled, setHasScrolled] = useState(false);

  // Typing Animation
  useEffect(() => {
    let index = 0;
    setTypedName('');
    const timer = setInterval(() => {
      index++;
      setTypedName(fullName.slice(0, index));
      if (index >= fullName.length) {
        clearInterval(timer);
      }
    }, 90);
    return () => clearInterval(timer);
  }, []);

  // Preload expression images for zero-lag switching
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

  // Click handler: cycle through the expressions (all hands down)
  const handlePictureClick = () => {
    setExpression((prev) => {
      const idx = CLICK_CYCLE.indexOf(prev);
      const nextIdx = (idx + 1) % CLICK_CYCLE.length;
      return CLICK_CYCLE[nextIdx];
    });
  };

  const currentImgSrc = expressionMap[expression] || seriousImg;

  return (
    <section className="relative pt-12 pb-20 md:pt-16 md:pb-28 overflow-hidden bg-transparent transition-colors">
      {/* Ambient Earthy Blobs */}
      <div className="ambient-blobs absolute -top-32 -left-32 w-96 h-96 bg-[#D5BFAE]/30 dark:bg-[#3D3550]/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="ambient-blobs absolute top-1/2 -right-32 w-96 h-96 bg-[#A96A75]/15 dark:bg-[#FF8C42]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="ambient-blobs absolute bottom-0 left-1/3 w-80 h-80 bg-[#6E8B7A]/20 dark:bg-[#4E6E5D]/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">

            {/* Name with Typing Animation */}
            <div>
              <div className="text-sm sm:text-base font-semibold text-[#5F6650] dark:text-[#D4AFB9] uppercase tracking-widest mb-2">
                Hello, I am
              </div>
              <h1 className="font-name text-4xl sm:text-5xl lg:text-6xl font-black text-[#2E3433] dark:text-white tracking-tight min-h-[1.2em]">
                <span>{typedName}</span>
                <span className="typing-cursor text-[#A96A75] dark:text-[#FF8C42]"></span>
              </h1>
            </div>

            {/* Title & Tagline */}
            <div className="space-y-2">
              <p className="text-lg sm:text-xl font-bold text-[#A96A75] dark:text-[#FF8C42]">
                Full-Stack Web Developer | BS Information Technology
              </p>
              <p className="text-base sm:text-lg font-bold text-[#2E3433] dark:text-[#FDF9F3]">
                "Where Logic Meets Imagination"
              </p>
            </div>

            {/* Value Description */}
            <p className="text-[#2E3433]/80 dark:text-[#FDF9F3]/80 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto lg:mx-0">
              I build responsive web systems from frontend to backend and database — with clear interfaces, dependable data, and systems people can use every day.
            </p>

            {/* Social Links */}
            <div className="pt-2 flex items-center justify-center lg:justify-start">
              <SocialLinks />
            </div>

            {/* Quick Badges */}
            <div className="pt-4 grid grid-cols-3 gap-2 sm:gap-4 max-w-lg mx-auto lg:mx-0">
              <div className="bg-white dark:bg-[#1E1A29] p-3 rounded-xl border border-[#D5BFAE] dark:border-[#3D3550] text-center shadow-sm">
                <div className="text-xl sm:text-2xl font-black text-[#2E3433] dark:text-white">BS IT</div>
                <div className="text-[11px] sm:text-xs text-[#5F6650] dark:text-[#D4AFB9] font-medium">Graduate Degree</div>
              </div>
              <div className="bg-white dark:bg-[#1E1A29] p-3 rounded-xl border border-[#D5BFAE] dark:border-[#3D3550] text-center shadow-sm">
                <div className="text-xl sm:text-2xl font-black text-[#A96A75] dark:text-[#FF8C42]">6+</div>
                <div className="text-[11px] sm:text-xs text-[#5F6650] dark:text-[#D4AFB9] font-medium">Core Projects</div>
              </div>
              <div className="bg-white dark:bg-[#1E1A29] p-3 rounded-xl border border-[#D5BFAE] dark:border-[#3D3550] text-center shadow-sm">
                <div className="text-xl sm:text-2xl font-black text-[#6E8B7A] dark:text-[#4E6E5D]">PHP/MySQL</div>
                <div className="text-[10px] sm:text-[11px] text-[#5F6650] dark:text-[#D4AFB9] font-medium leading-tight mt-0.5">Adaptable for new technologies</div>
              </div>
            </div>

          </div>

          {/* Right Column: 3D Pop-Out Interactive Picture */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div
              onClick={handlePictureClick}
              className="relative cursor-pointer select-none max-w-xs sm:max-w-sm md:max-w-md w-full flex items-center justify-center transition-transform hover:scale-[1.01] active:scale-[0.99]"
              style={{ touchAction: 'manipulation' }}
              aria-label="Profile Picture (Click to change expression)"
            >
              <img
                src={currentImgSrc}
                alt="Roche-Ann P. Mapait"
                className="w-full h-auto object-contain select-none"
                style={{
                  background: 'transparent',
                  filter: 'none',
                }}
                onError={(e) => {
                  const target = e.currentTarget;
                  const attempts = parseInt(target.dataset.attempts || '0', 10);
                  target.dataset.attempts = String(attempts + 1);
                  const expName = expression === 'smile' ? 'roche-smile' : expression === 'smirk' ? 'roche-smirk' : 'roche-serious';
                  if (attempts === 0) {
                    target.src = target.src.endsWith('.png')
                      ? target.src.replace(/\.png$/i, '.PNG')
                      : target.src.replace(/\.PNG$/i, '.png');
                  } else if (attempts === 1) {
                    target.src = `./assets/${expName}.png`;
                  } else if (attempts === 2) {
                    target.src = `./assets/${expName}.PNG`;
                  } else if (attempts === 3) {
                    target.src = `/assets/${expName}.png`;
                  }
                }}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
