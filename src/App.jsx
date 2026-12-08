import React, { useState, useEffect, Suspense, lazy } from 'react';
import EditorialSidebar from './components/EditorialSidebar';
import {
  EditorialHome,
  EditorialExperience,
  EditorialSkills,
  EditorialProjects,
  EditorialCertifications,
  EditorialHobbies,
  EditorialContact,
} from './pages/EditorialPages';
import ErrorBoundary from './components/Common/ErrorBoundary';
import NetworkStatus from './components/Common/NetworkStatus';
import { initCodeProtection } from './utils/codeProtection';
import { safeFetch } from './utils/apiClient';
import './styles/editorial.css';

const NotFound = lazy(() => import('./pages/NotFound'));
const AdminModal = lazy(() => import('./components/Admin/AdminModal'));

const VALID_PAGES = [
  'home',
  'experience',
  'skills',
  'projects',
  'certifications',
  'hobbies',
  'contact',
];

const PAGE_TITLES = {
  home: 'Roche-Ann Mapait | Full-Stack Web Developer — rocheannmapait.com',
  experience: 'Experience — Roche-Ann Mapait (rocheannmapait)',
  skills: 'Skills — Roche-Ann Mapait (rocheannmapait)',
  projects: 'Projects — Roche-Ann Mapait (rocheannmapait)',
  certifications: 'Certifications — Roche-Ann Mapait (rocheannmapait)',
  hobbies: 'Hobbies — Roche-Ann Mapait (rocheannmapait)',
  contact: 'Contact — Roche-Ann Mapait (rocheannmapait)',
  'not-found': 'Page Not Found — Roche-Ann Mapait',
};

function normalizeSegment(seg) {
  if (!seg) return '';
  const cleaned = seg.toLowerCase().replace(/\.html?$/i, '');
  if (cleaned === 'experiences') return 'experience';
  if (cleaned === 'about' || cleaned === 'index' || cleaned === 'index.php') return 'home';
  return cleaned;
}

function getBasePath() {
  const path = window.location.pathname;
  const segments = path.split('/').filter(Boolean);
  if (segments.length > 0) {
    const rawLast = segments[segments.length - 1].toLowerCase();
    const last = normalizeSegment(rawLast);
    if (
      VALID_PAGES.includes(last) ||
      last === 'patingin' ||
      last === 'admin' ||
      rawLast === 'index.html' ||
      rawLast === 'index.php'
    ) {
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
    const hash = normalizeSegment(window.location.hash.replace(/^#\/?/, '').trim());
    if (hash === 'patingin' || hash === 'admin') return 'patingin';
    if (VALID_PAGES.includes(hash)) return hash;

    const path = window.location.pathname;
    const segments = path.split('/').filter(Boolean).map(normalizeSegment);

    if (segments.length === 0) return 'home';

    const lastSegment = segments[segments.length - 1];
    if (lastSegment === 'patingin' || lastSegment === 'admin') {
      return 'patingin';
    }
    if (VALID_PAGES.includes(lastSegment)) {
      return lastSegment;
    }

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
    return initialPage === 'admin' || initialPage === 'patingin' ? 'home' : initialPage;
  });

  const [isAdminOpen, setIsAdminOpen] = useState(false);

  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('theme') === 'dark';
    } catch {
      return false;
    }
  });

  // 1. Initialize Code Protection & Admin Shortcut (Ctrl+Alt+A / Cmd+Opt+A) & Audit Logging
  useEffect(() => {
    const cleanupProtection = initCodeProtection();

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

    const isBot = /bot|crawl|spider|slurp|googlebot|bingbot|lighthouse|headless/i.test(
      navigator.userAgent || ''
    );

    const logAudit = () => {
      if (isBot) return;
      try {
        safeFetch('./api/audit.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'PAGE_VIEW',
            user: 'Visitor',
            details: `Loaded clean route: ${window.location.pathname}`,
          }),
        }, 4000).catch(() => {});
      } catch {
        // ignore audit errors
      }
    };

    let idleId = null;
    let auditTimer = null;
    if (!isBot) {
      if ('requestIdleCallback' in window) {
        idleId = window.requestIdleCallback(logAudit, { timeout: 2500 });
      } else {
        auditTimer = setTimeout(logAudit, 1200);
      }
    }

    return () => {
      cleanupProtection();
      window.removeEventListener('keydown', handleAdminShortcut);
      if (idleId !== null && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
      if (auditTimer !== null) {
        clearTimeout(auditTimer);
      }
    };
  }, []);

  // 2. Clean URLs & HTML5 History Routing (supports /patingin, /admin, #patingin)
  useEffect(() => {
    const page = getPageFromUrl();
    if (page === 'patingin' || page === 'admin') {
      setIsAdminOpen(true);
      window.history.replaceState({ page: 'home' }, '', getCleanUrl('home'));
    } else if (window.location.hash) {
      const targetPage = VALID_PAGES.includes(page) ? page : 'home';
      window.history.replaceState({ page: targetPage }, '', getCleanUrl(targetPage));
      setActivePage(targetPage);
    }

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

  // 3. Sync Dark Mode (.dark-mode for editorial viewer + .dark/.theme-sunset for AdminModal)
  useEffect(() => {
    try {
      const root = document.documentElement;
      root.classList.remove('theme-earthy', 'theme-white');
      if (isDark) {
        root.classList.add('dark-mode', 'dark', 'theme-sunset');
        localStorage.setItem('theme', 'dark');
      } else {
        root.classList.remove('dark-mode', 'dark', 'theme-sunset');
        localStorage.setItem('theme', 'light');
      }
    } catch (e) {
      console.error('Theme sync error:', e);
    }
  }, [isDark]);

  // 4. Sync Document Title, Canonical URL & Robots Meta per Route
  useEffect(() => {
    document.title = PAGE_TITLES[activePage] || 'Roche-Ann Mapait';

    const canonicalUrl =
      activePage === 'home' || activePage === 'not-found'
        ? 'https://rocheannmapait.com/'
        : `https://rocheannmapait.com/${activePage}`;

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', canonicalUrl);
    }

    const robotsEl = document.querySelector('meta[name="robots"]');
    if (robotsEl) {
      robotsEl.setAttribute(
        'content',
        activePage === 'not-found' ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'
      );
    }
  }, [activePage]);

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
      <NetworkStatus />

      <div className="editorial-shell">
        <EditorialSidebar
          activePage={activePage}
          onNavigate={handlePageChange}
          isDark={isDark}
          onToggleTheme={(nextDark) => setIsDark(Boolean(nextDark))}
        />

        <main key={activePage} className="main-content">
          {activePage === 'home' && <EditorialHome onNavigate={handlePageChange} />}
          {activePage === 'experience' && <EditorialExperience />}
          {activePage === 'skills' && <EditorialSkills />}
          {activePage === 'projects' && <EditorialProjects />}
          {activePage === 'certifications' && <EditorialCertifications />}
          {activePage === 'hobbies' && <EditorialHobbies />}
          {activePage === 'contact' && <EditorialContact />}
          {activePage === 'not-found' && (
            <Suspense fallback={<div className="min-h-[60vh]" />}>
              <NotFound onNavigateHome={() => handlePageChange('home')} />
            </Suspense>
          )}
        </main>
      </div>

      {/* Admin Security & Audit Modal (Hidden Portal — untouched for Admin) */}
      {isAdminOpen && (
        <Suspense fallback={null}>
          <AdminModal
            isOpen={isAdminOpen}
            onClose={() => setIsAdminOpen(false)}
          />
        </Suspense>
      )}
    </ErrorBoundary>
  );
}
