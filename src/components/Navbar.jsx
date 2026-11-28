import React, { useState } from 'react';
import {
  Home,
  Briefcase,
  Search,
  X,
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
  mobileMenuOpen,
  setMobileMenuOpen,
  onOpenTestimonials,
  onSelectProject,
}) {
  const [searchQuery, setSearchQuery] = useState('');

  // Left sidebar menu items in EXACT requested order:
  // Home, About, Skills, Projects, Experiences, Certifications, Hobbies, Services, Testimonials, Contact
  const sidebarMenuItems = [
    {
      id: 'home',
      label: 'Home',
      page: 'home',
      icon: <Home className="w-4 h-4 text-[#4F7A7A]" />,
    },
    {
      id: 'about',
      label: 'About',
      page: 'about',
      icon: <IconAbout className="w-4 h-4 text-[#4F7A7A]" />,
    },
    {
      id: 'skills',
      label: 'Skills',
      page: 'skills',
      icon: <IconComputer className="w-4 h-4 text-[#4F7A7A]" />,
    },
    {
      id: 'projects',
      label: 'Projects',
      page: 'projects',
      icon: <IconProjects className="w-4 h-4 text-[#4F7A7A]" />,
    },
    {
      id: 'experiences',
      label: 'Experiences',
      page: 'experiences',
      icon: <Briefcase className="w-4 h-4 text-[#4F7A7A]" />,
    },
    {
      id: 'certifications',
      label: 'Certifications',
      page: 'certifications',
      icon: <IconCert className="w-4 h-4 text-[#4F7A7A]" />,
    },
    {
      id: 'hobbies',
      label: 'Hobbies',
      page: 'hobbies',
      icon: <Heart className="w-4 h-4 text-[#4F7A7A]" />,
    },
    {
      id: 'services',
      label: 'Services',
      page: 'services',
      icon: <IconComputer className="w-4 h-4 text-[#4F7A7A]" />,
    },
    {
      id: 'testimonials',
      label: 'Testimonials',
      page: 'testimonials',
      icon: <IconTestimonials className="w-4 h-4 text-[#4F7A7A]" />,
    },
    {
      id: 'contact',
      label: 'Contact',
      page: 'contact',
      icon: <IconContacts className="w-4 h-4 text-[#4F7A7A]" />,
    },
  ];

  // Below menu: Projects list with small colored dots
  // UMAN, Portfolio Website, Inventory System
  const sidebarProjects = [
    { id: 'uman', name: 'UMAN', dotColor: 'bg-[#10B981]' },
    { id: 'portfolio', name: 'Portfolio Website', dotColor: 'bg-[#F5A06A]' },
    { id: 'inventory', name: 'Inventory System', dotColor: 'bg-[#3E8E8E]' },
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

          {/* Left Sidebar Panel - Clean White with Main Teal / Deep Teal Accents */}
          <aside
            className="slide-in-left fixed top-0 left-0 bottom-0 z-50 w-72 sm:w-80 bg-white text-[#2E3A3A] shadow-2xl flex flex-col border-r border-[#E2E8E8] overflow-y-auto transition-colors font-navbar sidebar-panel"
            style={{ fontFamily: "'Delius', 'Lato', 'Science Gothic', 'Space Mono', sans-serif" }}
            role="dialog"
            aria-label="Left Sidebar Menu"
          >
            {/* Top of Sidebar: ONLY picture with circle like 3D - IS the Home button */}
            <div className="relative pt-6 pb-4 flex flex-col items-center justify-center border-b border-[#EAEFEF]">
              {/* Subtle Close Button in Upper Corner */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="absolute top-3.5 right-3.5 p-1.5 rounded-lg text-[#5A6B6B]/60 hover:text-[#2E3A3A] hover:bg-[#F7F7F7] transition-colors cursor-pointer"
                title="Close sidebar"
                aria-label="Close sidebar"
              >
                <X className="w-5 h-5" />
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

            {/* Subtle, barely noticeable Search Bar at top of sidebar */}
            <div className="px-4 pt-3 pb-2">
              <div className="relative flex items-center">
                <Search className="w-3.5 h-3.5 absolute left-3 pointer-events-none text-[#5A6B6B]/50" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="w-full pl-8 pr-7 py-1.5 text-xs rounded-lg bg-[#F7F7F7] border border-[#E2E8E8] text-[#2E3A3A] placeholder-[#5A6B6B]/60 transition-all font-lato focus:outline-none focus:border-[#4F7A7A] search-input"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 text-[#5A6B6B]/60 hover:text-[#2E3A3A] text-xs cursor-pointer p-0.5"
                    aria-label="Clear search"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>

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
                        : 'text-[#2E3A3A] hover:bg-[#F7F7F7] hover:text-[#4F7A7A]'
                    }`}
                    style={{ fontFamily: "'Delius', cursive" }}
                  >
                    <span className={isActive ? 'text-white' : 'text-[#4F7A7A]'}>
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </button>
                );
              })}

              {/* Below menu: Projects list with small colored dots */}
              {filteredProjects.length > 0 && (
                <div className="pt-4 mt-3 border-t border-[#EAEFEF]">
                  <div
                    className="px-3.5 pb-2 text-[11px] font-bold uppercase tracking-widest text-[#4F7A7A] font-space-mono"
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
                        className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-sm font-medium text-[#5A6B6B] hover:text-[#2E3A3A] hover:bg-[#F7F7F7] transition-colors cursor-pointer text-left font-delius"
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
                  <p className="text-xs text-[#5A6B6B]/70 font-medium font-lato">
                    No result found
                  </p>
                </div>
              )}
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
