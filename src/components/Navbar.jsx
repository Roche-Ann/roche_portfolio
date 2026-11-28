import React, { useState } from 'react';
import {
  Home,
  Briefcase,
  Search,
  X,
  Sun,
  Moon,
  Heart,
} from 'lucide-react';
import logoImg from '../assets/logo-navbar.png';

// Icons sourced directly from the project icons folder (/icons/)
const IconAbout = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 40 40" className={className} fill="currentColor" aria-hidden="true">
    <path d="M9.42,29.08q2.46-1.76 5.06-2.73T20,25.39t5.54,0.97t5.07,2.73q1.71-2.07 2.49-4.32T33.89,20q0-5.88-4.01-9.88T20,6.11t-9.88,4.01T6.11,20q0,2.51 0.8,4.76t2.51,4.32Zm6.49-9.35q-1.66-1.66-1.66-4.09t1.66-4.09T20,9.89t4.09,1.66t1.66,4.09t-1.66,4.09T20,21.39t-4.09-1.66ZM20,36.67q-3.43,0-6.47-1.31T8.22,31.78T4.65,26.47T3.33,20q0-3.46 1.31-6.49T8.22,8.22t5.31-3.58T20,3.33q3.46,0 6.49,1.31t5.29,3.58t3.58,5.29T36.67,20q0,3.43-1.31,6.47t-3.58,5.31t-5.29,3.58T20,36.67Zm4.38-3.44q2.11-0.66 4.07-2.17q-1.96-1.4-4.08-2.15T20,28.17t-4.36,0.74t-4.08,2.15q1.96,1.51 4.07,2.17T20,33.89t4.38-0.66ZM22.14,17.78q0.83-0.83 0.83-2.14T22.14,13.5T20,12.67T17.86,13.5t-0.83,2.14t0.83,2.14T20,18.61t2.14-0.83ZM20,15.64Zm0,15.39Z"/>
  </svg>
);

const IconComputer = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 40 40" className={className} fill="currentColor" aria-hidden="true">
    <path d="M1.67,35V32.22H38.33V35H1.67Zm4.44-5q-1.12,0-1.95-0.83T3.33,27.22V7.78q0-1.12 0.83-1.95T6.11,5H33.89q1.12,0 1.95,0.83t0.83,1.95V27.22q0,1.12-0.83,1.95T33.89,30H6.11Zm0-2.78H33.89V7.78H6.11V27.22Zm0,0V7.78V27.22Z"/>
  </svg>
);

const IconProjects = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 40 40" className={className} fill="currentColor" aria-hidden="true">
    <path d="M6.11,30.56V9.44v2.78V23.36q0,0 0,2.5t0,6.08V30.56Zm0,2.78q-1.12,0-1.95-0.84T3.33,30.56V9.44q0-1.1 0.83-1.94T6.11,6.67H17.25l2.78,2.78H33.89q1.1,0 1.94,0.84t0.84,1.94V23.36H33.89V12.22H18.88L16.1,9.44H6.11V30.56H17.08v2.78H6.11Zm19.36,4.19l-5.61-5.58l5.61-5.58l1.94,1.96l-3.63,3.63l3.63,3.62l-1.94,1.96Zm7.22,0l-1.94-1.96l3.63-3.62l-3.63-3.63l1.94-1.96l5.61,5.58l-5.61,5.58Z"/>
  </svg>
);

const IconTestimonials = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 40 40" className={className} fill="currentColor" aria-hidden="true">
    <path d="M15.13,23.75L20,20.79l4.88,2.96l-1.29-5.54l4.33-3.75L22.21,14L20,8.75L17.79,14l-5.71,0.46l4.33,3.75l-1.29,5.54ZM3.33,36.67V6.11q0-1.12 0.83-1.95T6.11,3.33H33.89q1.12,0 1.95,0.83t0.83,1.95V27.22q0,1.12-0.83,1.95T33.89,30H10L3.33,36.67Zm5.47-9.44H33.89V6.11H6.11V30.07l2.69-2.85Zm-2.69,0V6.11V27.22Z"/>
  </svg>
);

const IconContacts = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 40 40" className={className} fill="currentColor" aria-hidden="true">
    <path d="M6.11,33.33q-1.12,0-1.95-0.83T3.33,30.56V9.44q0-1.12 0.83-1.95T6.11,6.67H33.89q1.12,0 1.95,0.83t0.83,1.95V30.56q0,1.12-0.83,1.95t-1.95,0.83H6.11ZM20,21.06L6.11,12.08V30.56H33.89V12.08L20,21.06Zm0-2.78L33.78,9.44H6.25L20,18.28ZM6.11,12.08V9.44v2.64V30.56V12.08Z"/>
  </svg>
);

const IconCert = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
  </svg>
);

export default function Navbar({
  activePage,
  setActivePage,
  isDark,
  toggleTheme,
  mobileMenuOpen,
  setMobileMenuOpen,
  onOpenTestimonials,
  onSelectProject,
}) {
  const [searchQuery, setSearchQuery] = useState('');

  // Left sidebar menu items in EXACT requested order:
  // About, Skills, Projects, Experiences, Services, Testimonials, Contact
  // Sidebar menu items: Home, About, Skills, Projects, Experiences, Certifications, Hobbies, Services, Testimonials, Contact
  const sidebarMenuItems = [
    {
      id: 'home',
      label: 'Home',
      page: 'home',
      icon: <Home className="w-4 h-4 text-[#A96A75] dark:text-[#FF8C42]" />,
    },
    {
      id: 'about',
      label: 'About',
      page: 'about',
      icon: <IconAbout className="w-4 h-4 text-[#D5BFAE] dark:text-[#FF8C42]" />,
    },
    {
      id: 'skills',
      label: 'Skills',
      page: 'skills',
      icon: <IconComputer className="w-4 h-4 text-[#6E8B7A] dark:text-[#4E6E5D]" />,
    },
    {
      id: 'projects',
      label: 'Projects',
      page: 'projects',
      icon: <IconProjects className="w-4 h-4 text-[#A96A75] dark:text-[#FF8C42]" />,
    },
    {
      id: 'experiences',
      label: 'Experiences',
      page: 'experiences',
      icon: <Briefcase className="w-4 h-4 text-[#D5BFAE] dark:text-[#D4AFB9]" />,
    },
    {
      id: 'certifications',
      label: 'Certifications',
      page: 'certifications',
      icon: <IconCert className="w-4 h-4 text-[#FF8C42] dark:text-[#FF8C42]" />,
    },
    {
      id: 'hobbies',
      label: 'Hobbies',
      page: 'hobbies',
      icon: <Heart className="w-4 h-4 text-[#A96A75] dark:text-[#FF8C42]" />,
    },
    {
      id: 'services',
      label: 'Services',
      page: 'services',
      icon: <IconComputer className="w-4 h-4 text-[#6E8B7A] dark:text-[#4E6E5D]" />,
    },
    {
      id: 'testimonials',
      label: 'Testimonials',
      page: 'testimonials',
      icon: <IconTestimonials className="w-4 h-4 text-[#A96A75] dark:text-[#FF8C42]" />,
    },
    {
      id: 'contact',
      label: 'Contact',
      page: 'contact',
      icon: <IconContacts className="w-4 h-4 text-[#D5BFAE] dark:text-[#FF8C42]" />,
    },
  ];

  // Below menu: Projects list with small colored dots
  // UMAN, Portfolio Website, Inventory System
  const sidebarProjects = [
    { id: 'uman', name: 'UMAN', dotColor: 'bg-[#10B981]' },
    { id: 'portfolio', name: 'Portfolio Website', dotColor: 'bg-[#FF8C42]' },
    { id: 'inventory', name: 'Inventory System', dotColor: 'bg-[#3B82F6]' },
  ];

  // Logo button click handler:
  // - When clicked: opens left sidebar menu
  // - When clicked again: closes menu / goes to Home
  const handleLogoClick = () => {
    if (mobileMenuOpen) {
      setMobileMenuOpen(false);
      setActivePage('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setMobileMenuOpen(true);
    }
  };

  // Filter items based on subtle search query
  const query = searchQuery.trim().toLowerCase();
  const filteredMenuItems = sidebarMenuItems.filter((item) =>
    item.label.toLowerCase().includes(query)
  );
  const filteredProjects = sidebarProjects.filter((p) =>
    p.name.toLowerCase().includes(query)
  );

  return (
    <>
      <style>{`
        @keyframes slideInLeftSidebar {
          from {
            transform: translateX(-100%);
            opacity: 0.6;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .slide-in-left {
          animation: slideInLeftSidebar 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/*
          ENTIRE TOP NAVBAR BAR REMOVED:
          No top strip, no dark bar across the top.
          Only the 3D logo picture in the top-left corner, and floating theme toggle in top-right corner.
      */}

      {/* FLOATING LOGO PICTURE (Top-Left Corner) */}
      {/*
          - Transparent background, no white box, no platform
          - Thin beige circle at the bottom only, upper body emerges like 3D
          - NO artificial circle frame / border around it
          - When clicked: opens left sidebar menu
          - When clicked again: closes menu / goes to Home
      */}
      <div className="fixed top-3 left-3 sm:top-5 sm:left-5 z-40">
        <button
          type="button"
          onClick={handleLogoClick}
          className="relative h-9 sm:h-10 w-auto flex items-center justify-center cursor-pointer select-none transition-transform hover:scale-105 active:scale-95 focus:outline-none bg-transparent"
          style={{ background: 'transparent' }}
          title={mobileMenuOpen ? "Close Menu / Go to Home" : "Open Menu / Go to Home"}
          aria-label="Logo Picture Menu Toggle"
        >
          <img
            src={logoImg}
            alt="Roche-Ann P. Mapait"
            className="h-8 sm:h-9 w-auto object-contain select-none"
            style={{
              background: 'transparent',
              filter: 'drop-shadow(0 2px 6px rgba(0, 0, 0, 0.16))',
            }}
            onError={(e) => {
              const target = e.currentTarget;
              const attempts = parseInt(target.dataset.attempts || '0', 10);
              target.dataset.attempts = String(attempts + 1);
              if (attempts === 0) {
                target.src = target.src.endsWith('.png')
                  ? target.src.replace(/\.png$/i, '.PNG')
                  : target.src.replace(/\.PNG$/i, '.png');
              } else if (attempts === 1) {
                target.src = './assets/logo-navbar.png';
              } else if (attempts === 2) {
                target.src = './assets/logo-navbar.PNG';
              }
            }}
          />
        </button>
      </div>

      {/* LEFT SIDEBAR MENU (Opened by clicking Logo Picture) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop Overlay */}
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity cursor-pointer"
            aria-hidden="true"
          />

          {/* Left Sidebar Panel */}
          <aside
            className="slide-in-left fixed top-0 left-0 bottom-0 z-50 w-72 sm:w-80 bg-[#2E3433] dark:bg-[#1E1A29] text-white shadow-2xl flex flex-col border-r border-[#5F6650]/40 overflow-y-auto transition-colors font-navbar"
            style={{ fontFamily: "'Delius', 'Lato', 'Science Gothic', 'Space Mono', sans-serif" }}
            role="dialog"
            aria-label="Left Sidebar Menu"
          >
            {/* Top of Sidebar: ONLY my picture with circle like 3D, no name, no FULL-STACK DEVELOPER, no Dashboard, NO outer circle */}
            <div className="relative pt-6 pb-4 flex flex-col items-center justify-center border-b border-[#5F6650]/30">
              {/* Subtle Close Button in Upper Corner */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="absolute top-3.5 right-3.5 p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                title="Close sidebar"
                aria-label="Close sidebar"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Logo Picture with circle like 3D - IS the Home button (NO outer circle wrapper) */}
              <button
                type="button"
                onClick={() => {
                  setActivePage('home');
                  setMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="relative h-16 sm:h-20 w-auto flex items-center justify-center cursor-pointer select-none transition-transform hover:scale-105 active:scale-95 focus:outline-none bg-transparent"
                style={{ background: 'transparent' }}
                title="Home (Click to go to Home)"
                aria-label="Logo Picture Home Button"
              >
                <img
                  src={logoImg}
                  alt="Roche-Ann P. Mapait"
                  className="h-16 sm:h-20 w-auto object-contain select-none"
                  style={{
                    background: 'transparent',
                    filter: 'drop-shadow(0 3px 10px rgba(0, 0, 0, 0.2))',
                  }}
                  onError={(e) => {
                    const target = e.currentTarget;
                    const attempts = parseInt(target.dataset.attempts || '0', 10);
                    target.dataset.attempts = String(attempts + 1);
                    if (attempts === 0) {
                      target.src = target.src.endsWith('.png')
                        ? target.src.replace(/\.png$/i, '.PNG')
                        : target.src.replace(/\.PNG$/i, '.png');
                    } else if (attempts === 1) {
                      target.src = './assets/logo-navbar.png';
                    } else if (attempts === 2) {
                      target.src = './assets/logo-navbar.PNG';
                    }
                  }}
                />
              </button>
            </div>

            {/* Subtle, faint, barely noticeable Search Bar */}
            <div className="px-4 pt-3 pb-2">
              <div className="relative flex items-center">
                <Search className="w-3.5 h-3.5 text-white/35 absolute left-3 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-white/[0.04] dark:bg-black/25 border border-white/10 rounded-lg text-white/80 placeholder:text-white/30 focus:outline-none focus:border-white/25 transition-all font-lato"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 text-white/40 hover:text-white text-xs"
                    aria-label="Clear search"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>

            {/* Menu in exact order: About, Skills, Projects, Experiences, Services, Testimonials, Contact */}
            {/* No separate "Home" item - logo picture IS the Home button */}
            <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
              {filteredMenuItems.map((item) => {
                const isActive = activePage === item.page;
                return (
                  <button
                    key={item.label}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      if (item.id === 'testimonials') {
                        if (onOpenTestimonials) {
                          onOpenTestimonials();
                        }
                      }
                      if (item.id === 'projects' && onSelectProject) {
                        onSelectProject('all');
                      }
                      setActivePage(item.page);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[15px] font-semibold transition-all cursor-pointer text-left font-delius tracking-wide ${
                      isActive
                        ? 'bg-[#A96A75]/25 text-white border-l-4 border-[#A96A75] dark:border-[#FF8C42] font-bold'
                        : 'text-[#F7F0EB]/90 hover:bg-white/10 dark:hover:bg-white/5 hover:text-white'
                    }`}
                    style={{ fontFamily: "'Delius', cursive" }}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                );
              })}

              {/* Below menu: Projects list with small colored dot - UMAN, Portfolio Website, Inventory System */}
              {filteredProjects.length > 0 && (
                <div className="pt-4 mt-3 border-t border-[#5F6650]/40">
                  <div
                    className="px-3.5 pb-2 text-[11px] font-bold uppercase tracking-widest text-[#D5BFAE]/70 dark:text-[#D4AFB9]/70 font-space-mono"
                    style={{ fontFamily: "'Space Mono', monospace" }}
                  >
                    Projects
                  </div>
                  <div className="space-y-1">
                    {filteredProjects.map((proj) => (
                      <button
                        key={proj.name}
                        onClick={() => {
                          setMobileMenuOpen(false);
                          if (onSelectProject) {
                            onSelectProject(proj.id);
                          } else {
                            setActivePage('projects');
                          }
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-sm font-medium text-[#F7F0EB]/85 hover:text-white hover:bg-white/10 dark:hover:bg-white/5 transition-colors cursor-pointer text-left font-delius"
                        style={{ fontFamily: "'Delius', cursive" }}
                      >
                        <span className={`w-2 h-2 rounded-full shrink-0 ${proj.dotColor}`}></span>
                        <span className="truncate">{proj.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </nav>

            {/* Sidebar Lower Section: Mode Setting (Replaced Let's Talk) */}
            <div className="p-4 border-t border-[#5F6650]/40">
              <button
                type="button"
                onClick={toggleTheme}
                className="w-full flex items-center justify-between px-3.5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] dark:bg-black/30 dark:hover:bg-black/45 border border-white/10 text-white transition-all cursor-pointer group select-none shadow-sm"
                title={isDark ? "Switch to Earthy Light Mode" : "Switch to Sunset Dark Mode"}
                aria-label="Toggle Theme Mode Setting"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#5F6650]/30 dark:bg-[#3D3550] flex items-center justify-center text-[#D5BFAE] dark:text-[#FF8C42] transition-colors">
                    {isDark ? (
                      <Sun className="w-4 h-4 text-[#FF8C42] transition-transform group-hover:rotate-45" />
                    ) : (
                      <Moon className="w-4 h-4 text-[#D5BFAE] transition-transform group-hover:rotate-12" />
                    )}
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-bold text-white font-lato tracking-wide" style={{ fontFamily: "'Lato', sans-serif" }}>
                      {isDark ? 'Sunset Dark Mode' : 'Earthy Light Mode'}
                    </div>
                    <div className="text-[10px] text-[#D5BFAE]/70 dark:text-[#D4AFB9]/70 font-space-mono" style={{ fontFamily: "'Space Mono', monospace" }}>
                      Tap to switch
                    </div>
                  </div>
                </div>

                {/* Switch indicator */}
                <div className={`w-11 h-6 rounded-full p-1 transition-colors flex items-center ${isDark ? 'bg-[#FF8C42]' : 'bg-[#5F6650]'}`}>
                  <div className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform duration-200 ${isDark ? 'translate-x-5' : 'translate-x-0'}`} />
                </div>
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
