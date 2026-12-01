import React, { useState, useEffect } from 'react';
import smileImg from '../assets/roche-smile.webp';
import seriousImg from '../assets/roche-serious.webp';
import smirkImg from '../assets/roche-smirk.webp';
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

  // Preload alternate expression images cleanly during idle time so initial load is instant
  useEffect(() => {
    const preloadOthers = () => {
      [smileImg, smirkImg].forEach((src) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = src;
      });
    };

    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const id = window.requestIdleCallback(preloadOthers, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(preloadOthers, 700);
    return () => clearTimeout(timer);
  }, []);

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
    <section className="relative pt-16 pb-16 md:pt-16 md:pb-28 overflow-hidden bg-transparent transition-colors">
      {/* Ambient Earthy Blobs (hidden on small phones to keep mobile GPU scrolling silky smooth) */}
      <div className="ambient-blobs hidden sm:block absolute -top-32 -left-32 w-96 h-96 bg-[#D5BFAE]/30 dark:bg-[#3D3550]/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="ambient-blobs hidden sm:block absolute top-1/2 -right-32 w-96 h-96 bg-[#A96A75]/15 dark:bg-[#FF8C42]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="ambient-blobs hidden sm:block absolute bottom-0 left-1/3 w-80 h-80 bg-[#6E8B7A]/20 dark:bg-[#4E6E5D]/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          {/* Left Column on Desktop / Second on Phone: Copy & Actions */}
          <div className="order-2 lg:order-1 lg:col-span-7 space-y-6 text-center lg:text-left">

            {/* Name with Typing Animation */}
            <div>
              <div className="text-sm sm:text-base font-semibold text-[#5F6650] dark:text-[#D4AFB9] uppercase tracking-widest mb-2">
                Hello, I am
              </div>
              <h1 className="font-name text-3xl sm:text-5xl lg:text-6xl font-black text-[#2E3433] dark:text-white tracking-tight min-h-[1.2em]">
                <span>{typedName}</span>
                <span className="typing-cursor text-[#A96A75] dark:text-[#FF8C42]"></span>
              </h1>
            </div>

            {/* Title & Tagline */}
            <div className="space-y-2">
              <p className="text-lg sm:text-xl font-bold text-[#A96A75] dark:text-[#FF8C42]">
                Full-Stack Web Developer | BS Information Technology
              </p>
              <p className="hidden lg:block text-base sm:text-lg font-bold text-[#2E3433] dark:text-[#FDF9F3]">
                "Where Logic Meets Imagination"
              </p>
            </div>

            {/* Value Description */}
            <p className="text-[#2E3433]/80 dark:text-[#FDF9F3]/80 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto lg:mx-0">
              I build responsive web systems from frontend to backend and database — with clear interfaces, dependable data, and systems people can use every day.
            </p>

            {/* Social Links */}
            <div className="pt-2 flex items-center justify-center lg:justify-start">
              <SocialLinks className="justify-center lg:justify-start" />
            </div>

            {/* Quick Badges */}
            <div className="hero-badges-grid pt-4 grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-4 max-w-xl mx-auto lg:mx-0">
              <div className="bg-white dark:bg-[#1E1A29] p-3 rounded-xl border border-[#D5BFAE] dark:border-[#3D3550] text-center shadow-sm min-w-0 overflow-hidden flex flex-col justify-center">
                <div className="text-xl sm:text-2xl font-black text-[#2E3433] dark:text-white">BS IT</div>
                <div className="text-[11px] sm:text-xs text-[#5F6650] dark:text-[#D4AFB9] font-medium">Graduate Degree</div>
              </div>
              <div className="bg-white dark:bg-[#1E1A29] p-3 rounded-xl border border-[#D5BFAE] dark:border-[#3D3550] text-center shadow-sm min-w-0 overflow-hidden flex flex-col justify-center">
                <div className="text-xl sm:text-2xl font-black text-[#A96A75] dark:text-[#FF8C42]">6+</div>
                <div className="text-[11px] sm:text-xs text-[#5F6650] dark:text-[#D4AFB9] font-medium">Core Projects</div>
              </div>
              <div className="hero-badge-php col-span-2 sm:col-span-1 bg-white dark:bg-[#1E1A29] p-3 rounded-xl border border-[#D5BFAE] dark:border-[#3D3550] text-center shadow-sm min-w-0 overflow-hidden flex flex-col justify-center">
                <div className="hero-badge-php-title text-lg sm:text-base md:text-lg xl:text-xl font-black text-[#6E8B7A] dark:text-[#4E6E5D] break-words leading-snug">PHP/MySQL</div>
                <div className="text-[11px] text-[#5F6650] dark:text-[#D4AFB9] font-medium leading-tight mt-0.5">Adaptable for new technologies</div>
              </div>
            </div>

          </div>

          {/* Right Column on Desktop / FIRST on Phone: 3D Pop-Out Interactive Picture */}
          <div className="order-1 lg:order-2 lg:col-span-5 flex flex-col justify-center items-center">
            <div
              role="button"
              tabIndex={0}
              onClick={handlePictureClick}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handlePictureClick();
                }
              }}
              className="relative cursor-pointer select-none max-w-[230px] sm:max-w-sm md:max-w-md w-full flex items-center justify-center transition-transform hover:scale-[1.01] active:scale-[0.99] touch-manipulation focus:outline-none"
              style={{ touchAction: 'manipulation' }}
              aria-label="Profile Picture (Click to change expression)"
            >
              <img
                key={expression}
                src={currentImgSrc}
                alt="Roche-Ann P. Mapait"
                width={720}
                height={1572}
                decoding="async"
                fetchPriority="high"
                className="w-full h-auto object-contain select-none"
                style={{
                  background: 'transparent',
                  filter: 'none',
                }}
                onError={(e) => {
                  const target = e.currentTarget;
                  const attempts = parseInt(target.dataset.attempts || '0', 10);
                  target.dataset.attempts = String(attempts + 1);
                  const expName = expression === 'serious' ? 'roche-serious' : expression === 'smirk' ? 'roche-smirk' : 'roche-smile';
                  if (attempts === 0) {
                    target.src = `./assets/${expName}.webp`;
                  } else if (attempts === 1) {
                    target.src = `./assets/${expName}.png`;
                  } else if (attempts === 2) {
                    target.src = `./assets/${expName}.PNG`;
                  } else if (attempts === 3) {
                    target.src = `/assets/${expName}.webp`;
                  }
                }}
              />
            </div>

            {/* Small tagline below picture on phone / mobile view */}
            <p className="mt-3 text-sm sm:text-base font-bold text-[#2E3433] dark:text-[#FDF9F3] text-center lg:hidden">
              "Where Logic Meets Imagination"
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
