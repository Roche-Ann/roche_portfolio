import React, { useState } from 'react';
import {
  Home,
  Briefcase,
  Search,
  X,
  Heart,
  Sun,
  Moon,
  ChevronLeft,
  ChevronRight,
  Check,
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
  theme = 'white',
  setTheme,
  isDark = false,
  toggleTheme,
  mobileMenuOpen,
  setMobileMenuOpen,
  onOpenTestimonials,
  onSelectProject,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [appearanceViewOpen, setAppearanceViewOpen] = useState(false);

  // Left sidebar menu items in EXACT requested order:
  // Home, About, Skills, Projects, Experiences, Certifications, Hobbies, Services, Testimonials, Contact
  const sidebarMenuItems = [
    {
      id: 'home',
      label: 'Home',
      page: 'home',
      icon: <Home className="w-4 h-4 text-[#4F7A7A] dark:text-[#FF8C42]" />,
    },
    {
      id: 'about',
      label: 'About',
      page: 'about',
      icon: <IconAbout className="w-4 h-4 text-[#4F7A7A] dark:text-[#FF8C42]" />,
    },
    {
      id: 'skills',
      label: 'Skills',
      page: 'skills',
      icon: <IconComputer className="w-4 h-4 text-[#4F7A7A] dark:text-[#4E6E5D]" />,
    },
    {
      id: 'projects',
      label: 'Projects',
      page: 'projects',
      icon: <IconProjects className="w-4 h-4 text-[#4F7A7A] dark:text-[#FF8C42]" />,
    },
    {
      id: 'experiences',
      label: 'Experiences',
      page: 'experiences',
      icon: <Briefcase className="w-4 h-4 text-[#4F7A7A] dark:text-[#D4AFB9]" />,
    },
    {
      id: 'certifications',
      label: 'Certifications',
      page: 'certifications',
      icon: <IconCert className="w-4 h-4 text-[#4F7A7A] dark:text-[#FF8C42]" />,
    },
    {
      id: 'hobbies',
      label: 'Hobbies',
      page: 'hobbies',
      icon: <Heart className="w-4 h-4 text-[#4F7A7A] dark:text-[#FF8C42]" />,
    },
    {
      id: 'services',
      label: 'Services',
      page: 'services',
      icon: <IconComputer className="w-4 h-4 text-[#4F7A7A] dark:text-[#4E6E5D]" />,
    },
    {
      id: 'testimonials',
      label: 'Testimonials',
      page: 'testimonials',
      icon: <IconTestimonials className="w-4 h-4 text-[#4F7A7A] dark:text-[#FF8C42]" />,
    },
    {
      id: 'contact',
      label: 'Contact',
      page: 'contact',
      icon: <IconContacts className="w-4 h-4 text-[#4F7A7A] dark:text-[#FF8C42]" />,
    },
  ];

  // Below menu: Projects list with small colored dots
  // UMAN, Portfolio Website, Inventory System, Hotel Management, etc.
  const sidebarProjects = [
    { id: 'uman', name: 'UMAN', dotColor: 'bg-[#10B981]' },
    { id: 'portfolio', name: 'Portfolio Website', dotColor: 'bg-[#F5A06A]' },
    { id: 'inventory', name: 'Inventory System', dotColor: 'bg-[#3E8E8E]' },
    { id: 'hotel-mgmt', name: 'Hotel Management System', dotColor: 'bg-[#8B5CF6]' },
    { id: 'student-crud', name: 'Student Information System', dotColor: 'bg-[#EC4899]' },
    { id: 'helpdesk', name: 'IT Helpdesk & Asset Tracker', dotColor: 'bg-[#3B82F6]' },
    { id: 'taskmaster', name: 'TaskMaster & Planner', dotColor: 'bg-[#F59E0B]' },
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

      {/* FLOATING LOGO PICTURE (Top-Left Corner) - acts as Home button & sidebar opener */}
      {/* NO floating switch appearance in top-right! Kept strictly in navbar/sidebar */}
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
            className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity cursor-pointer"
            aria-hidden="true"
          />

          {/* Left Sidebar Panel with authentic frosted glassmorphism */}
          <aside
            className="slide-in-left fixed top-0 left-0 bottom-0 z-50 w-72 sm:w-80 backdrop-blur-2xl text-[#2E3A3A] dark:text-white shadow-2xl flex flex-col border-r border-white/60 dark:border-white/10 overflow-y-auto transition-all font-navbar sidebar-panel"
            style={{
              fontFamily: "'Delius', 'Lato', 'Science Gothic', 'Space Mono', sans-serif",
              backgroundColor: isDark
                ? 'rgba(30, 26, 41, 0.72)'
                : theme === 'earthy'
                ? 'rgba(253, 249, 243, 0.72)'
                : 'rgba(255, 255, 255, 0.68)',
              backdropFilter: 'blur(24px) saturate(180%)',
              WebkitBackdropFilter: 'blur(24px) saturate(180%)',
              boxShadow: isDark
                ? '0 20px 50px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                : '0 20px 50px rgba(0, 0, 0, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
            }}
            role="dialog"
            aria-label="Left Sidebar Menu"
          >
            {/* 1. SEARCH BAR AT THE VERY TOP OF THE SIDEBAR (ABOVE THE PICTURE) - Line removed */}
            <div className="p-3.5 pb-1">
              <div className="relative flex items-center">
                <Search className="w-3.5 h-3.5 absolute left-3 pointer-events-none text-[#5A6B6B]/60 dark:text-white/40" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="w-full pl-8 pr-7 py-2 text-xs rounded-xl bg-white/60 dark:bg-white/10 border border-gray-200/60 dark:border-white/15 text-[#2E3A3A] dark:text-white placeholder-[#5A6B6B]/60 dark:placeholder-white/40 transition-all font-lato focus:outline-none focus:border-[#4F7A7A] focus:bg-white/80 dark:focus:bg-white/20 search-input shadow-xs"
                  style={{ fontFamily: "'Lato', sans-serif", backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 text-[#5A6B6B]/60 hover:text-[#2E3A3A] dark:text-white/50 dark:hover:text-white text-xs cursor-pointer p-0.5"
                    aria-label="Clear search"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>

            {/* 2. PICTURE BELOW SEARCH BAR (Acts as Home button) - Line removed */}
            <div className="relative pt-2 pb-3 flex flex-col items-center justify-center">
              {/* Subtle Close Button in Upper Corner */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="absolute top-2.5 right-3 p-1.5 rounded-lg text-[#5A6B6B]/60 hover:text-[#2E3A3A] dark:text-white/50 dark:hover:text-white hover:bg-[#F7F7F7] dark:hover:bg-white/10 transition-colors cursor-pointer"
                title="Close sidebar"
                aria-label="Close sidebar"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Logo Picture with circle like 3D - IS the Home button */}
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
                    filter: 'drop-shadow(0 3px 10px rgba(0, 0, 0, 0.12))',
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

            {/* 3. MAIN MENU CONTENT OR SWITCH APPEARANCE VIEW (Matching uploaded image) */}
            {appearanceViewOpen ? (
              <div className="flex-1 flex flex-col p-4 animate-in fade-in duration-150">
                {/* Switch appearance Card matching the user's uploaded screenshot */}
                <div className="bg-white dark:bg-[#1E1A29] rounded-2xl border border-gray-100 dark:border-white/10 shadow-lg p-3.5 space-y-3">
                  {/* Header: Blue boxed back button, title, and Sun/Moon icon */}
                  <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-white/10">
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setAppearanceViewOpen(false)}
                        className="p-1 rounded-md border border-sky-400/60 bg-sky-50 dark:bg-sky-500/10 text-sky-500 hover:bg-sky-100 transition-colors cursor-pointer flex items-center justify-center"
                        title="Back to menu"
                        aria-label="Back to menu"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="font-bold text-sm tracking-tight text-gray-900 dark:text-white font-lato" style={{ fontFamily: "'Lato', sans-serif" }}>
                        Switch appearance
                      </span>
                    </div>
                    <div className="text-gray-700 dark:text-gray-300">
                      {isDark ? <Moon className="w-4 h-4 text-[#FF8C42]" /> : <Sun className="w-4 h-4 text-gray-800" />}
                    </div>
                  </div>

                  {/* Dark mode toggle row matching screenshot */}
                  <div className="flex items-center justify-between py-2 px-1">
                    <span className="text-xs font-semibold text-gray-800 dark:text-white/90">
                      Dark mode
                    </span>
                    <button
                      type="button"
                      onClick={toggleTheme}
                      className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center cursor-pointer ${
                        isDark ? 'bg-[#3E8E8E]' : 'bg-gray-300 dark:bg-gray-600'
                      }`}
                      aria-label="Toggle dark mode"
                    >
                      <div
                        className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-200 ${
                          isDark ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Theme Presets Selection */}
                  <div className="pt-2 border-t border-gray-100 dark:border-white/10 space-y-1.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#5A6B6B] dark:text-[#D4AFB9] mb-1 font-space-mono">
                      Appearance Modes
                    </div>

                    <button
                      type="button"
                      onClick={() => setTheme('white')}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left text-xs transition-all cursor-pointer ${
                        theme === 'white'
                          ? 'bg-[#3E8E8E]/10 border border-[#3E8E8E] text-[#2E3A3A] dark:text-white font-bold'
                          : 'bg-gray-50 dark:bg-white/5 border border-transparent text-[#5A6B6B] dark:text-white/80 hover:bg-gray-100 dark:hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-white border border-gray-300 shadow-inner" />
                        <div>
                          <div className="font-bold text-xs text-[#2E3A3A] dark:text-white">Plain White Appearance</div>
                          <div className="text-[10px] text-[#5A6B6B] dark:text-white/50 font-normal">Clean pure white (#FFFFFF)</div>
                        </div>
                      </div>
                      {theme === 'white' && <Check className="w-4 h-4 text-[#3E8E8E]" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => setTheme('earthy')}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left text-xs transition-all cursor-pointer ${
                        theme === 'earthy'
                          ? 'bg-[#A96A75]/15 border border-[#A96A75] text-[#2E3A3A] dark:text-white font-bold'
                          : 'bg-gray-50 dark:bg-white/5 border border-transparent text-[#5A6B6B] dark:text-white/80 hover:bg-gray-100 dark:hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-[#F7F0EB] border border-gray-300 shadow-inner" />
                        <div>
                          <div className="font-bold text-xs text-[#2E3A3A] dark:text-white">Earthy Light Mode</div>
                          <div className="text-[10px] text-[#5A6B6B] dark:text-white/50 font-normal">Warm natural beige (#F7F0EB)</div>
                        </div>
                      </div>
                      {theme === 'earthy' && <Check className="w-4 h-4 text-[#A96A75]" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => setTheme('dark')}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left text-xs transition-all cursor-pointer ${
                        theme === 'dark'
                          ? 'bg-[#FF8C42]/15 border border-[#FF8C42] text-[#2E3A3A] dark:text-white font-bold'
                          : 'bg-gray-50 dark:bg-white/5 border border-transparent text-[#5A6B6B] dark:text-white/80 hover:bg-gray-100 dark:hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-[#121018] border border-white/30 shadow-inner" />
                        <div>
                          <div className="font-bold text-xs text-[#2E3A3A] dark:text-white">Sunset Dark Mode</div>
                          <div className="text-[10px] text-[#5A6B6B] dark:text-white/50 font-normal">Deep night &amp; sunset glow</div>
                        </div>
                      </div>
                      {theme === 'dark' && <Check className="w-4 h-4 text-[#FF8C42]" />}
                    </button>
                  </div>
                </div>

                {/* Back to navigation button at bottom */}
                <div className="mt-auto pt-4">
                  <button
                    type="button"
                    onClick={() => setAppearanceViewOpen(false)}
                    className="w-full py-2.5 rounded-xl bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 text-xs font-bold text-[#2E3A3A] dark:text-white transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back to Navigation</span>
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Navigation Menu in requested order */}
                <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
                  {filteredMenuItems.map((item) => {
                    const isActive = activePage === item.page;
                    return (
                      <button
                        key={item.label}
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setSearchQuery('');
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
                            ? 'bg-[#3E8E8E] text-white border-l-4 border-[#F5A06A] font-bold shadow-sm'
                            : 'text-[#2E3A3A] dark:text-white/90 hover:bg-[#F7F7F7] dark:hover:bg-white/5 hover:text-[#4F7A7A] dark:hover:text-[#FF8C42]'
                        }`}
                        style={{ fontFamily: "'Delius', cursive" }}
                      >
                        <span className={isActive ? 'text-white' : ''}>
                          {item.icon}
                        </span>
                        <span>{item.label}</span>
                      </button>
                    );
                  })}

                  {/* Below menu: Projects list with small colored dots */}
                  {filteredProjects.length > 0 && (
                    <div className="pt-4 mt-3 border-t border-[#EAEFEF] dark:border-white/10">
                      <div
                        className="px-3.5 pb-2 text-[11px] font-bold uppercase tracking-widest text-[#4F7A7A] dark:text-[#D4AFB9] font-space-mono"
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
                              setSearchQuery('');
                              if (onSelectProject) {
                                onSelectProject(proj.id);
                              } else {
                                setActivePage('projects');
                              }
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-sm font-medium text-[#5A6B6B] dark:text-white/70 hover:text-[#2E3A3A] dark:hover:text-white hover:bg-[#F7F7F7] dark:hover:bg-white/5 transition-colors cursor-pointer text-left font-delius"
                            style={{ fontFamily: "'Delius', cursive" }}
                          >
                            <span className={`w-2 h-2 rounded-full shrink-0 ${proj.dotColor}`}></span>
                            <span className="truncate">{proj.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* No result found notice */}
                  {filteredMenuItems.length === 0 && filteredProjects.length === 0 && (
                    <div className="py-8 px-4 text-center">
                      <p className="text-xs text-[#5A6B6B]/70 dark:text-white/50 font-medium font-lato">
                        No result found
                      </p>
                    </div>
                  )}
                </nav>

                {/* 4. SWITCH APPEARANCE BUTTON IN NAVBAR ONLY (Bottom of Sidebar) */}
                <div className="p-3.5 border-t border-gray-200/50 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setAppearanceViewOpen(true)}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/60 dark:bg-white/10 hover:bg-white/80 dark:hover:bg-white/15 border border-white/80 dark:border-white/15 text-[#2E3A3A] dark:text-white transition-all cursor-pointer group select-none shadow-sm"
                    style={{ backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)' }}
                    title="Switch appearance"
                    aria-label="Switch appearance"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-sky-50 dark:bg-sky-500/10 border border-sky-400/40 flex items-center justify-center text-sky-500">
                        {isDark ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                      </div>
                      <div className="text-left">
                        <div className="text-xs font-bold font-lato tracking-tight" style={{ fontFamily: "'Lato', sans-serif" }}>
                          Switch appearance
                        </div>
                        <div className="text-[10px] text-[#5A6B6B] dark:text-white/50 font-space-mono" style={{ fontFamily: "'Space Mono', monospace" }}>
                          {theme === 'dark' ? 'Sunset Dark' : theme === 'earthy' ? 'Earthy Light' : 'Plain White'}
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#5A6B6B] dark:text-white/40 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
