import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import SkillsPage from './pages/SkillsPage';
import ExperiencesPage from './pages/ExperiencesPage';
import HobbiesPage from './pages/HobbiesPage';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Certifications from './pages/Certifications';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import ResumeModal from './components/ResumeModal';
import TestimonialsModal from './components/Testimonials/TestimonialsModal';
import AdminModal from './components/Admin/AdminModal';
import ErrorBoundary from './components/Common/ErrorBoundary';
import NetworkStatus from './components/Common/NetworkStatus';
import { initCodeProtection } from './utils/codeProtection';
import { safeFetch } from './utils/apiClient';
import './styles/theme.css';
import './styles/animations.css';

const VALID_PAGES = [
  'home',
  'about',
  'skills',
  'experiences',
  'hobbies',
  'services',
  'projects',
  'certifications',
  'testimonials',
  'contact'
];

function getBasePath() {
  const path = window.location.pathname;
  const segments = path.split('/').filter(Boolean);
  if (segments.length > 0) {
    const last = segments[segments.length - 1].toLowerCase();
    if (VALID_PAGES.includes(last) || last === 'patingin' || last === 'admin' || last === 'index.html' || last === 'index.php') {
      const baseSegments = segments.slice(0, -1);
      return baseSegments.length > 0 ? '/' + baseSegments.join('/') : '';
    }
  }
  if (path.startsWith('/roche_portfolio')) {
    return '/roche_portfolio';
  }
  return '';
}

function getPageFromUrl() {
  try {
    // 1. Check URL hash first (e.g. #about, #/about, #patingin)
    const hash = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
    if (hash === 'patingin' || hash === 'admin') return 'patingin';
    if (VALID_PAGES.includes(hash)) return hash;

    // 2. Check path segments
    const path = window.location.pathname;
    const segments = path.split('/').filter(Boolean).map(s => s.toLowerCase());

    if (segments.length === 0) return 'home';

    // Find the last segment
    const lastSegment = segments[segments.length - 1];
    if (lastSegment === 'index.html' || lastSegment === 'index.php' || lastSegment === 'home') {
      return 'home';
    }
    if (lastSegment === 'patingin' || lastSegment === 'admin') {
      return 'patingin';
    }
    if (VALID_PAGES.includes(lastSegment)) {
      return lastSegment;
    }

    // Check if any segment matches valid pages
    for (let i = segments.length - 1; i >= 0; i--) {
      if (VALID_PAGES.includes(segments[i])) {
        return segments[i];
      }
    }

    return 'not-found';
  } catch {
    return 'home';
  }
}

function getCleanUrl(page) {
  const basePath = getBasePath();
  if (page === 'home') {
    return basePath ? `${basePath}/` : '/';
  }
  return basePath ? `${basePath}/${page}` : `/${page}`;
}

export default function App() {
  const [activePage, setActivePage] = useState(() => {
    const initialPage = getPageFromUrl();
    return (initialPage === 'admin' || initialPage === 'patingin') ? 'home' : initialPage;
  });

  const [projectFilter, setProjectFilter] = useState('all');
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isTestimonialsOpen, setIsTestimonialsOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme');
      if (saved === 'dark') return 'dark';
      if (saved === 'earthy') return 'earthy';
      if (saved === 'white') return 'white';
      return 'white';
    } catch {
      return 'white';
    }
  });

  const isDark = theme === 'dark';

  // 1. Initialize Code Protection (disable right-click, inspect, copy)
  useEffect(() => {
    const cleanupProtection = initCodeProtection();

    // Keyboard shortcut to open Admin Modal: Ctrl+Alt+A or Cmd+Opt+A
    const handleAdminShortcut = (e) => {
      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      if (
        (isMac && e.metaKey && e.altKey && (e.key === 'a' || e.key === 'A')) ||
        (!isMac && e.ctrlKey && e.altKey && (e.key === 'a' || e.key === 'A'))
      ) {
        e.preventDefault();
        setIsAdminOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleAdminShortcut);

    // Initial audit log for page access
    try {
      safeFetch('./api/audit.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'PAGE_VIEW',
          user: 'Visitor',
          details: `Loaded clean route: ${window.location.pathname}`
        })
      }, 4000).catch(() => { });
    } catch (ignore) { }

    return () => {
      cleanupProtection();
      window.removeEventListener('keydown', handleAdminShortcut);
    };
  }, []);

  // 2. Clean URLs & HTML5 History Routing (PopState & Legacy Hash Migration)
  useEffect(() => {
    // If user arrived with secret #patingin or legacy hash URL, handle accordingly
    const page = getPageFromUrl();
    if (page === 'patingin' || page === 'admin') {
      setIsAdminOpen(true);
      window.history.replaceState({ page: 'home' }, '', getCleanUrl('home'));
    } else if (window.location.hash) {
      const targetPage = VALID_PAGES.includes(page) ? page : 'home';
      window.history.replaceState({ page: targetPage }, '', getCleanUrl(targetPage));
      setActivePage(targetPage);
    }

    // Handle browser Back / Forward navigation
    const handlePopState = () => {
      const currentPage = getPageFromUrl();
      if (currentPage === 'patingin' || currentPage === 'admin') {
        setIsAdminOpen(true);
      } else {
        setActivePage(currentPage);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // 3. Theme synchronization (Earthy Light, Sunset Dark, Plain White)
  useEffect(() => {
    try {
      const root = document.documentElement;
      root.classList.remove('dark', 'theme-earthy', 'theme-sunset', 'theme-white');

      if (theme === 'dark') {
        root.classList.add('dark', 'theme-sunset');
        localStorage.setItem('portfolio-theme', 'dark');
      } else if (theme === 'white') {
        root.classList.add('theme-white');
        localStorage.setItem('portfolio-theme', 'white');
      } else {
        root.classList.add('theme-earthy');
        localStorage.setItem('portfolio-theme', 'earthy');
      }
    } catch (e) {
      console.error('Theme sync error:', e);
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'earthy' : 'dark'));
  };

  // Scroll to top and push clean URL to history
  const handlePageChange = (page) => {
    if (page === 'not-found') {
      setActivePage('not-found');
    } else {
      setActivePage(page);
      const newUrl = getCleanUrl(page);
      if (window.location.pathname !== newUrl) {
        window.history.pushState({ page }, '', newUrl);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <ErrorBoundary onNavigateHome={() => handlePageChange('home')}>
      {/* Network & Offline Status Banner */}
      <NetworkStatus />

      <div className={`min-h-screen flex flex-col transition-colors ${
        theme === 'white'
          ? 'bg-[#FFFFFF] text-[#5A6B6B]'
          : theme === 'dark'
          ? 'bg-[#121018] text-[#FDF9F3]'
          : 'bg-[#F7F0EB] text-[#2E3433]'
      }`}>
        {/* Navigation Bar */}
        <Navbar
          activePage={activePage === 'not-found' ? '' : activePage}
          setActivePage={handlePageChange}
          isDark={isDark}
          toggleTheme={toggleTheme}
          theme={theme}
          setTheme={setTheme}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          onOpenTestimonials={() => setIsTestimonialsOpen(true)}
          onSelectProject={(projectId) => {
            setProjectFilter(projectId);
            handlePageChange('projects');
          }}
        />

        {/* Main Page View */}
        <main className="flex-1">
          {activePage === 'home' && (
            <Home
              onOpenResume={() => setIsResumeOpen(true)}
              onNavigateContact={() => handlePageChange('contact')}
              onNavigatePage={(page) => handlePageChange(page)}
            />
          )}
          {activePage === 'about' && (
            <About
              onOpenResume={() => setIsResumeOpen(true)}
              onNavigateContact={() => handlePageChange('contact')}
            />
          )}
          {activePage === 'skills' && <SkillsPage />}
          {activePage === 'experiences' && <ExperiencesPage />}
          {activePage === 'hobbies' && <HobbiesPage />}
          {activePage === 'services' && (
            <Services onNavigateContact={() => handlePageChange('contact')} />
          )}
          {activePage === 'projects' && (
            <Projects
              initialFilter={projectFilter}
              onSelectFilter={(f) => setProjectFilter(f)}
            />
          )}
          {activePage === 'certifications' && <Certifications />}
          {activePage === 'testimonials' && <Testimonials />}
          {activePage === 'contact' && <Contact />}
          {activePage === 'not-found' && (
            <NotFound onNavigateHome={() => handlePageChange('home')} />
          )}
        </main>

        {/* Resume Pop-up Modal */}
        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />

        {/* Fullscreen Testimonials Modal */}
        <TestimonialsModal
          isOpen={isTestimonialsOpen}
          onClose={() => setIsTestimonialsOpen(false)}
        />

        {/* Admin Security & Audit Modal */}
        <AdminModal
          isOpen={isAdminOpen}
          onClose={() => setIsAdminOpen(false)}
        />

        {/* Footer: Centered copyright, no public admin button */}
        {activePage !== 'home' && (
          <footer className="py-8 bg-transparent text-center border-t border-[#D5BFAE]/30 dark:border-[#3D3550]/40 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <p className="text-xs sm:text-sm text-[#5F6650] dark:text-[#D4AFB9] font-medium font-lato" style={{ fontFamily: "'Lato', sans-serif" }}>
                © 2026 Roche-Ann P. Mapait. All rights reserved.
              </p>
            </div>
          </footer>
        )}
      </div>
    </ErrorBoundary>
  );
}
