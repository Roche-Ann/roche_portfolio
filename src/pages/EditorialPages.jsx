import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, MapPin, ExternalLink } from 'lucide-react';
import { playClickSound, playPopSound, playTypeSound } from '../utils/soundFx';
import { safeFetch, sanitizeInput, isValidEmail } from '../utils/apiClient';
import HobbyAddForm from '../components/Hobbies/HobbyAddForm';
import HobbyPhotoGrid, { CATEGORY_BADGE_STYLES } from '../components/Hobbies/HobbyPhotoGrid';
import LiveMapEmbed from '../components/Hobbies/LiveMapEmbed';
import {
  HOBBY_CATEGORIES,
  fetchHobbiesGallery,
  deleteHobbyPost,
} from '../utils/hobbyService';

const BIO_TOKENS = {
  fullstack: {
    label: 'full-stack web developer',
    target: 'projects',
    badgeClass: 'is-dark',
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="12" height="10" rx="2" />
        <path d="M5.5 7l-1.5 1.5L5.5 10M10.5 7L12 8.5 10.5 10M8.5 6.5l-1 4" />
      </svg>
    ),
    cards: [
      { type: 'photo', src: './profile.jpg', alt: 'Roche-Ann Mapait' },
      { type: 'graphic', badge: 'FULL STACK', title: 'End-to-End', sub: 'UI · API · DB' },
    ],
  },
  php: {
    label: 'PHP',
    target: 'skills',
    badgeClass: 'is-indigo',
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 11V5h2.2a1.8 1.8 0 0 1 0 3.6H4.5M10 11V5h2.2a1.8 1.8 0 0 1 0 3.6H10" />
      </svg>
    ),
    cards: [
      { type: 'graphic', badge: '<?php', title: 'Core PHP', sub: 'Sessions · Auth', dark: true },
      { type: 'graphic', badge: 'MAILER', title: 'Symfony', sub: 'SMTP · REST API' },
    ],
  },
  mysql: {
    label: 'MySQL',
    target: 'skills',
    badgeClass: 'is-teal',
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="8" cy="4.2" rx="4.8" ry="1.8" />
        <path d="M3.2 4.2v3.6c0 1 2.15 1.8 4.8 1.8s4.8-.8 4.8-1.8V4.2" />
        <path d="M3.2 7.8v3.6c0 1 2.15 1.8 4.8 1.8s4.8-.8 4.8-1.8V7.8" />
      </svg>
    ),
    cards: [
      { type: 'graphic', badge: 'SCHEMA', title: 'MySQL', sub: '3NF · Foreign Keys', dark: true },
      { type: 'graphic', badge: 'QUERY', title: 'CRUD + Joins', sub: 'Normalized DB' },
    ],
  },
  javascript: {
    label: 'JavaScript',
    target: 'skills',
    badgeClass: 'is-amber',
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5.5 5v4.5a1.5 1.5 0 0 1-3 0" />
        <path d="M12.5 6.2a1.6 1.6 0 0 0-1.6-1.2c-.9 0-1.6.5-1.6 1.3 0 1.9 3.4 1 3.4 3 0 .9-.8 1.7-1.8 1.7a1.8 1.8 0 0 1-1.8-1.3" />
      </svg>
    ),
    cards: [
      { type: 'graphic', badge: 'ES6+', title: 'React 19', sub: 'SPA · Hooks', dark: true },
      { type: 'graphic', badge: 'UI FX', title: 'Web Audio', sub: 'View Transitions' },
    ],
  },
  bsit: {
    label: 'BS in Information Technology',
    target: 'certifications',
    badgeClass: 'is-accent',
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1.5 6.5L8 3.5l6.5 3L8 9.5 1.5 6.5z" />
        <path d="M4 8v3.2c0 1.1 1.8 2 4 2s4-.9 4-2V8" />
      </svg>
    ),
    cards: [
      { type: 'photo', src: './cert1.jpg', alt: 'BS Information Technology & Certification' },
      { type: 'photo', src: './cert2.jpg', alt: 'Bestlink College IT Achievement' },
    ],
  },
  automated: {
    label: 'clean, automated tools',
    target: 'experience',
    badgeClass: 'is-emerald',
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 2v2M8 12v2M2 8h2M12 8h2M3.8 3.8l1.4 1.4M10.8 10.8l1.4 1.4M12.2 3.8l-1.4 1.4M5.2 10.8l-1.4 1.4" />
      </svg>
    ),
    cards: [
      { type: 'graphic', badge: 'RESULT', title: '-70%', sub: 'Stock Errors', dark: true },
      { type: 'photo', src: './cert3.jpg', alt: 'UMAN System & Digital Transformation' },
    ],
  },
};

function BioHoverCard({ card, sideClass }) {
  if (card.type === 'photo') {
    return (
      <span className={`bio-polaroid ${sideClass}`}>
        <img src={card.src} alt={card.alt} loading="lazy" />
      </span>
    );
  }
  return (
    <span className={`bio-polaroid bio-polaroid-graphic ${sideClass} ${card.dark ? 'is-dark' : ''}`}>
      <span className="bio-card-badge">{card.badge}</span>
      <span className="bio-card-title">{card.title}</span>
      <span className="bio-card-sub">{card.sub}</span>
    </span>
  );
}

function InteractiveBioToken({ tokenKey, onNavigate }) {
  const token = BIO_TOKENS[tokenKey];
  if (!token) return null;

  return (
    <button
      type="button"
      className="bio-token"
      onClick={() => {
        playPopSound();
        onNavigate(token.target);
      }}
    >
      <span className="bio-polaroid-stack" aria-hidden="true">
        <BioHoverCard card={token.cards[0]} sideClass="is-left" />
        <BioHoverCard card={token.cards[1]} sideClass="is-right" />
      </span>
      <span className={`bio-token-icon ${token.badgeClass}`} aria-hidden="true">
        {token.icon}
      </span>
      <span className="bio-token-text">{token.label}</span>
    </button>
  );
}

export function EditorialHome({ onNavigate }) {
  return (
    <div className="home-container">
      <div className="home-hero">
        <div className="status-badge">
          <span className="status-dot" /> Available for Full-Time Roles
        </div>
        <h1>
          Hi, I&apos;m<br />Roche-Ann.
        </h1>
        <div className="bio-editorial">
          <p>
            I&apos;m a <InteractiveBioToken tokenKey="fullstack" onNavigate={onNavigate} /> who builds practical web systems with{' '}
            <InteractiveBioToken tokenKey="php" onNavigate={onNavigate} />,{' '}
            <InteractiveBioToken tokenKey="mysql" onNavigate={onNavigate} />, and{' '}
            <InteractiveBioToken tokenKey="javascript" onNavigate={onNavigate} />.
          </p>
          <p>
            I recently graduated with a <InteractiveBioToken tokenKey="bsit" onNavigate={onNavigate} />, and I&apos;ve spent the last year learning how to turn messy, manual workflows into{' '}
            <InteractiveBioToken tokenKey="automated" onNavigate={onNavigate} /> that actually help people work faster.
          </p>
        </div>

        <div className="hero-links">
          <a href="./Roche-Ann_Mapait_Full_Stack_Developer.pdf" download className="link-capsule primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download Resume
          </a>
          <a href="https://www.linkedin.com/in/roche-annmapait" target="_blank" rel="noopener noreferrer" className="link-capsule">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
            LinkedIn
          </a>
          <a href="https://github.com/Roche-Ann" target="_blank" rel="noopener noreferrer" className="link-capsule">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
            GitHub
          </a>
        </div>
      </div>

      <div className="directory-list">
        <a
          href="./experience"
          className="dir-item"
          onClick={(e) => {
            e.preventDefault();
            playPopSound();
            onNavigate('experience');
          }}
        >
          <div className="dir-content">
            <span className="section-label" style={{ marginBottom: 0 }}>01 // Work History</span>
            <span className="dir-title">System Developer</span>
            <span className="dir-desc">Rebuilt a manual inventory system, cutting stock errors by 70%.</span>
          </div>
          <div className="dir-arrow">&rarr;</div>
        </a>

        <a
          href="./projects"
          className="dir-item"
          onClick={(e) => {
            e.preventDefault();
            playPopSound();
            onNavigate('projects');
          }}
        >
          <div className="dir-content">
            <span className="section-label" style={{ marginBottom: 0 }}>02 // Portfolio</span>
            <span className="dir-title">UMAN Capstone</span>
            <span className="dir-desc">Built an LGU Utilities System for a team of 6, and designed this portfolio from scratch.</span>
          </div>
          <div className="dir-arrow">&rarr;</div>
        </a>

        <a
          href="./skills"
          className="dir-item"
          onClick={(e) => {
            e.preventDefault();
            playPopSound();
            onNavigate('skills');
          }}
        >
          <div className="dir-content">
            <span className="section-label" style={{ marginBottom: 0 }}>03 // Capabilities</span>
            <span className="dir-title">Tech Stack</span>
            <span className="dir-desc">Comfortable across the stack: PHP, MySQL, JavaScript, React.js, and Tailwind.</span>
          </div>
          <div className="dir-arrow">&rarr;</div>
        </a>

        <a
          href="./certifications"
          className="dir-item"
          onClick={(e) => {
            e.preventDefault();
            playPopSound();
            onNavigate('certifications');
          }}
        >
          <div className="dir-content">
            <span className="section-label" style={{ marginBottom: 0 }}>04 // Achievements</span>
            <span className="dir-title">Certifications</span>
            <span className="dir-desc">Continuous learning in Digital Transformation, WordPress, and IT Seminars.</span>
          </div>
          <div className="dir-arrow">&rarr;</div>
        </a>
      </div>
    </div>
  );
}

export function EditorialExperience() {
  return (
    <>
      <span className="section-label">Work History</span>
      <h2 className="section-title">Experience</h2>

      <div className="experience-item">
        <h3>System Developer</h3>
        <p className="experience-company">Bestlink College of the Philippines</p>
        <p className="experience-date">2026 – October</p>
        <p>
          I was the lead developer for our capstone project, UMAN. I built the backend using Core PHP and MySQL, handled the UPAD API integration, and fixed UI issues across the admin and resident dashboards to ensure a smooth defense.
        </p>
        <ul>
          <li>Designed responsive user interfaces and implemented database structures.</li>
          <li>Collaborated with the team to gather requirements, troubleshoot bugs, and optimize system performance.</li>
          <li>Ensured data security and reliability across the entire platform.</li>
        </ul>
      </div>

      <div className="experience-item">
        <h3>Property Custodian (OJT)</h3>
        <p className="experience-company">Bestlink College of the Philippines</p>
        <p className="experience-date">January 2026 – April 2026</p>
        <p>
          I took over the office&apos;s messy, manual inventory spreadsheet and rebuilt it into a structured, 6-sheet automated tracker.
        </p>
        <ul>
          <li>Managed daily inventory encoding, physical count reconciliation, and digital record keeping.</li>
          <li>Prepared reports, ensured data integrity, and supported audit preparation through accurate documentation.</li>
          <li>Coordinated with different departments and provided customer service support under pressure.</li>
        </ul>
        <p>
          <strong>Result:</strong> Cut stock discrepancies by <strong>70%</strong> and completely eliminated the 3-to-5-day encoding backlog.
        </p>
      </div>
    </>
  );
}

const SKILL_GROUPS = [
  {
    title: 'Languages',
    items: ['PHP', 'JavaScript', 'HTML5', 'CSS3', 'SQL'],
  },
  {
    title: 'Frontend',
    items: ['Bootstrap', 'Responsive design', 'React.js', 'Tailwind CSS'],
  },
  {
    title: 'Backend & Database',
    items: ['Core PHP', 'MySQL', 'REST API integration', 'Symfony Mailer', 'CRUD Operations', 'SQL Joins'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'XAMPP', 'cPanel shared hosting', 'Microsoft Excel', 'Figma', 'WordPress'],
  },
  {
    title: 'How I Work',
    items: ['Agile Scrum', 'Project coordination', 'Requirements gathering', 'UI troubleshooting', 'Documentation', 'Testing'],
  },
  {
    title: 'IT Support & Security',
    items: [
      'Hardware & Software Troubleshooting',
      'Network & Router Configuration',
      'Windows Formatting',
      'Basic Cybersecurity',
      'Data Privacy Awareness',
    ],
  },
];

export function EditorialSkills() {
  return (
    <>
      <span className="section-label">Capabilities</span>
      <h2 className="section-title">Skills</h2>

      {SKILL_GROUPS.map((group) => (
        <div key={group.title} className="skill-group">
          <h4>{group.title}</h4>
          <ul className="chips">
            {group.items.map((item) => (
              <li key={item} onClick={playClickSound}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

function ProjectLiveLink({ href, label }) {
  return (
    <div style={{ marginTop: '18px' }}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={playClickSound}
        className="link-capsule"
      >
        <ExternalLink />
        {label}
      </a>
    </div>
  );
}

export function EditorialProjects() {
  return (
    <>
      <span className="section-label">Portfolio</span>
      <h2 className="section-title">Projects</h2>

      <div className="project">
        <h3>UMAN — Web-Based Utilities Management System</h3>
        <p className="project-meta">Capstone Project · Bestlink College · 2025–2026</p>
        <p>
          <strong>Role:</strong> System Developer &amp; Project Manager (Team of 6). <strong>Result:</strong> Defended September 12, 2026 — Passed.
        </p>
        <h4>The Problem</h4>
        <p>
          Local government units usually track public infrastructure on paper or scattered spreadsheets. Because of this, maintenance is always reactive—work orders get lost, and residents don&apos;t know when their reports will be fixed.
        </p>
        <h4>What I Did</h4>
        <p>
          I wore two hats. As the project manager, I ran our Agile Scrum workflow and kept the team on track. As a developer, I built the UPAD API integration, fixed UI issues across the resident and admin dashboards, and helped test the final system.
        </p>
        <div className="tech-grid">
          <span className="tech-item">Monolithic Web App</span>
          <span className="tech-item">Core PHP</span>
          <span className="tech-item">MySQL</span>
          <span className="tech-item">Bootstrap</span>
          <span className="tech-item">cPanel</span>
        </div>
        <ProjectLiveLink
          href="https://uman.infragovservices.com/home.php"
          label="uman.infragovservices.com"
        />
      </div>

      <div className="project">
        <h3>Personal Portfolio Website</h3>
        <p className="project-meta">Personal Project · 2026</p>
        <p>
          <strong>Role:</strong> Frontend Developer &amp; UI Designer.
        </p>
        <h4>What I Built</h4>
        <p>
          I built this portfolio from scratch instead of using a generic template. I wanted a clean, modern layout that puts my projects and experience front and center without feeling cluttered.
        </p>
        <h4>Key Features</h4>
        <ul>
          <li>
            <strong>Custom Theme Toggle:</strong> Added a dark/light mode switch with a smooth animation that expands from where you click.
          </li>
          <li>
            <strong>State Persistence:</strong> Used <code>localStorage</code> so the site remembers your theme preference if you refresh.
          </li>
          <li>
            <strong>Tabbed Navigation:</strong> Built a single-page application feel with vanilla JavaScript so you can switch sections instantly without loading new pages.
          </li>
          <li>
            <strong>Responsive Layout:</strong> Used CSS Grid and Flexbox to make sure everything looks good on phones, tablets, and desktops.
          </li>
          <li>
            <strong>Web Audio API:</strong> Synthesized subtle UI click sounds directly in the browser (with a mute button).
          </li>
        </ul>
        <div className="tech-grid">
          <span className="tech-item">HTML5</span>
          <span className="tech-item">CSS3</span>
          <span className="tech-item">JavaScript</span>
          <span className="tech-item">View Transitions API</span>
          <span className="tech-item">Web Audio API</span>
        </div>
        <ProjectLiveLink
          href="https://rocheannmapait.com/"
          label="rocheannmapait.com"
        />
      </div>
    </>
  );
}

export function EditorialCertifications() {
  const [hiddenImgs, setHiddenImgs] = useState({});

  const certs = [
    {
      id: 'cert1',
      img: './cert1.jpg',
      alt: 'Bitz 2023',
      title: 'Accelerating Digital Transformation thru Education',
      issuer: 'Bestlink College & Vista Venice Resort',
      date: 'April 15, 2023',
    },
    {
      id: 'cert2',
      img: './cert2.jpg',
      alt: 'CloudTech',
      title: 'WordPress Web Development for Beginners & Online Businesses',
      issuer: 'CloudTech Online Tutorial Services',
      date: 'October 19, 2025',
    },
    {
      id: 'cert3',
      img: './cert3.jpg',
      alt: 'SIMP',
      title: 'Digital Transformation in Info Management Associate Course',
      issuer: 'Singapore Institute of Multidisciplinary Professions',
      date: 'October 2, 2026',
    },
  ];

  return (
    <>
      <span className="section-label">Achievements</span>
      <h2 className="section-title">Certifications</h2>
      <div className="cert-grid">
        {certs.map((c) => (
          <div key={c.id} className="cert-card">
            {!hiddenImgs[c.id] && (
              <img
                src={c.img}
                alt={c.alt}
                className="cert-img"
                onError={() => setHiddenImgs((prev) => ({ ...prev, [c.id]: true }))}
              />
            )}
            <h4>{c.title}</h4>
            <p>{c.issuer}</p>
            <div className="cert-date">{c.date}</div>
          </div>
        ))}
      </div>
    </>
  );
}

export function EditorialHobbies() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeHobbyModal, setActiveHobbyModal] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [addInitialCategory, setAddInitialCategory] = useState('Cooking');
  const [previewItem, setPreviewItem] = useState(null);
  const [activeMapLocation, setActiveMapLocation] = useState('');

  const hobbies = [
    {
      id: 'gym',
      category: 'Gym',
      title: 'Gym & Fitness',
      subtitle: 'Discipline & Energy',
      desc: 'Building strength, physical endurance, and a structured daily routine that keeps focus sharp and energy high through long development hours.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 5v14" />
          <path d="M18 5v14" />
          <path d="M6 12h12" />
          <path d="M3 8v8" />
          <path d="M21 8v8" />
        </svg>
      ),
    },
    {
      id: 'cooking',
      category: 'Cooking',
      title: 'Cooking',
      subtitle: 'Home Kitchen & Recipes',
      desc: 'Preparing comforting home-cooked dishes, experimenting with Filipino classics, and enjoying creative time away from the keyboard.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z" />
          <line x1="6" y1="17" x2="18" y2="17" />
        </svg>
      ),
    },
    {
      id: 'hiking',
      category: 'Hiking',
      title: 'Hiking & Outdoors',
      subtitle: 'Nature & Exploration',
      desc: 'Conquering mountain trails, taking in panoramic summit views, and unplugging in open nature for mental reset and physical adventure.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
        </svg>
      ),
    },
    {
      id: 'traveling',
      category: 'Traveling',
      title: 'Traveling',
      subtitle: 'Wanderlust & Culture',
      desc: 'Experiencing diverse local cultures, exploring vibrant new cities, and discovering fresh creative viewpoints across different destinations.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
        </svg>
      ),
    },
  ];

  const loadGallery = async () => {
    const res = await fetchHobbiesGallery();
    if (res.ok) {
      setPhotos(res.data);
      setIsAdmin(res.isAdmin);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadGallery();
    const handleSync = () => loadGallery();
    window.addEventListener('admin-auth-changed', handleSync);
    window.addEventListener('hobbies-updated', handleSync);
    window.addEventListener('focus', handleSync);
    return () => {
      window.removeEventListener('admin-auth-changed', handleSync);
      window.removeEventListener('hobbies-updated', handleSync);
      window.removeEventListener('focus', handleSync);
    };
  }, []);

  useEffect(() => {
    const hasOpenModal = Boolean(activeHobbyModal || isAddModalOpen || previewItem);
    if (!hasOpenModal) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeHobbyModal, isAddModalOpen, previewItem]);

  const handleHobbyCardClick = (hobby) => {
    playPopSound();
    setSelectedCategory(hobby.category);
    setActiveHobbyModal(hobby);
    if (hobby.category === 'Traveling') {
      const firstLoc = photos.find((p) => p.category === 'Traveling' && p.location)?.location || '';
      setActiveMapLocation(firstLoc);
    } else {
      setActiveMapLocation('');
    }
  };

  const handleOpenAdd = (categoryHint = 'Cooking') => {
    setAddInitialCategory(categoryHint);
    setIsAddModalOpen(true);
  };

  const handleDeletePhoto = async (e, item) => {
    e.stopPropagation();
    if (!isAdmin) return;
    if (!window.confirm(`Delete "${item.title}"?`)) return;

    const res = await deleteHobbyPost(item.id);
    if (res.ok) {
      setPhotos(res.data);
      if (previewItem?.id === item.id) {
        setPreviewItem(null);
      }
    } else {
      alert(res.message || 'Failed to delete hobby photo.');
    }
  };

  const filteredPhotos =
    selectedCategory === 'All'
      ? photos
      : photos.filter((p) => p.category === selectedCategory);

  const modalPhotos = activeHobbyModal
    ? photos.filter((p) => p.category === activeHobbyModal.category)
    : [];

  const travelLocations =
    activeHobbyModal?.category === 'Traveling'
      ? modalPhotos.filter((p) => p.location && p.location.trim() !== '')
      : [];

  const displayedMapLocation =
    activeMapLocation || (travelLocations[0]?.location || '');

  return (
    <>
      <span className="section-label">Beyond the code</span>
      <h2 className="section-title">When I&apos;m not building</h2>

      <div className="hobby-grid">
        {hobbies.map((h) => {
          const categoryCount = photos.filter((p) => p.category === h.category).length;
          return (
            <div
              key={h.id}
              className="hobby-card"
              onClick={() => handleHobbyCardClick(h)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleHobbyCardClick(h);
                }
              }}
            >
              <div className="hobby-header">
                <div className="hobby-icon-box">{h.icon}</div>
                <div className="photo-badge">
                  {categoryCount} {categoryCount === 1 ? 'photo' : 'photos'}
                </div>
              </div>
              <h4>{h.title}</h4>
              <div className="hobby-subtitle">{h.subtitle}</div>
              <p>{h.desc}</p>
              <a
                href="#gallery"
                className="hobby-link"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleHobbyCardClick(h);
                }}
              >
                View Photo Gallery &rarr;
              </a>
            </div>
          );
        })}
      </div>

      {/* Admin Photo Management Section (hidden for viewers, visible when logged in as Admin) */}
      {isAdmin && (
        <section className="mt-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xl font-bold">Admin Gallery Manager</h3>
            <div className="flex flex-wrap items-center gap-2">
              {['All', ...HOBBY_CATEGORIES].map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#C2593F] text-white shadow-sm'
                        : 'bg-[#F2EFE9] dark:bg-[#1E1A29] text-[#55504B] dark:text-[#D4AFB9] border border-[#D6D1C7] dark:border-[#3D3550]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <HobbyPhotoGrid
            items={filteredPhotos}
            isAdmin={isAdmin}
            loading={loading}
            emptyLabel={
              selectedCategory === 'All'
                ? 'No hobby photos added yet.'
                : `No photos in ${selectedCategory} yet.`
            }
            onOpenAdd={() =>
              handleOpenAdd(selectedCategory !== 'All' ? selectedCategory : 'Cooking')
            }
            onDelete={handleDeletePhoto}
            onPreview={(item) => setPreviewItem(item)}
          />
        </section>
      )}

      {/* Category Gallery Popup Modal */}
      {activeHobbyModal && createPortal(
        <div
          onClick={() => setActiveHobbyModal(null)}
          className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-black/75 backdrop-blur-sm p-2.5 sm:p-6"
          style={{ WebkitOverflowScrolling: 'touch' }}
          role="dialog"
          aria-modal="true"
          aria-label={`${activeHobbyModal.title} Photo Gallery`}
        >
          <div className="min-h-full flex items-start sm:items-center justify-center">
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-[#F2EFE9] dark:bg-[#181522] rounded-3xl border border-[#D6D1C7] dark:border-[#3D3550] shadow-2xl my-2 sm:my-6 overflow-hidden"
            >
              <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-7 sm:py-5 border-b border-[#D6D1C7] dark:border-[#3D3550]">
                <div className="min-w-0">
                  <h3 className="font-black text-base sm:text-xl text-[#22201D] dark:text-white truncate">
                    {activeHobbyModal.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#55504B] dark:text-[#D4AFB9]">
                    {modalPhotos.length} {modalPhotos.length === 1 ? 'photo' : 'photos'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveHobbyModal(null)}
                  className="p-2 rounded-xl bg-white/80 dark:bg-[#1E1A29] text-[#22201D] dark:text-white border border-[#D6D1C7] dark:border-[#3D3550] hover:bg-white cursor-pointer shrink-0 touch-manipulation"
                  aria-label="Close gallery"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-3.5 sm:p-7 space-y-4 sm:space-y-5">
                {activeHobbyModal.category === 'Traveling' && displayedMapLocation && (
                  <div className="space-y-2.5">
                    {travelLocations.length > 1 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        {travelLocations.map((locItem) => {
                          const isCurrent = displayedMapLocation === locItem.location;
                          return (
                            <button
                              key={locItem.id}
                              type="button"
                              onClick={() => setActiveMapLocation(locItem.location)}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer touch-manipulation ${
                                isCurrent
                                  ? 'bg-[#C2593F] text-white dark:bg-[#FF8C42] dark:text-[#121018] shadow-xs'
                                  : 'bg-white dark:bg-[#1E1A29] text-[#55504B] dark:text-[#D4AFB9] border border-[#D6D1C7] dark:border-[#3D3550]'
                              }`}
                            >
                              <MapPin className="w-3 h-3 shrink-0" />
                              <span className="truncate max-w-[160px]">{locItem.location}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                    <LiveMapEmbed location={displayedMapLocation} heightClass="h-40 sm:h-56" />
                  </div>
                )}

                <HobbyPhotoGrid
                  items={modalPhotos}
                  isAdmin={isAdmin}
                  loading={loading}
                  emptyLabel={`No ${activeHobbyModal.title} photos added yet.`}
                  onOpenAdd={() => handleOpenAdd(activeHobbyModal.category)}
                  onDelete={handleDeletePhoto}
                  onPreview={(item) => setPreviewItem(item)}
                />
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Admin Add Hobby Photo Modal */}
      {isAdmin && isAddModalOpen && createPortal(
        <div
          onClick={() => setIsAddModalOpen(false)}
          className="fixed inset-0 z-[60] overflow-y-auto overscroll-contain bg-black/75 backdrop-blur-sm p-2.5 sm:p-6"
          style={{ WebkitOverflowScrolling: 'touch' }}
          role="dialog"
          aria-modal="true"
          aria-label="Add Hobby Photo"
        >
          <div className="min-h-full flex items-start sm:items-center justify-center">
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg bg-white dark:bg-[#1E1A29] rounded-3xl border border-[#D5BFAE] dark:border-[#3D3550] shadow-2xl my-2 sm:my-6 overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 py-3.5 sm:px-7 sm:py-5 border-b border-[#D5BFAE]/40 dark:border-[#3D3550]">
                <h3 className="font-black text-base sm:text-lg text-[#2E3433] dark:text-white">
                  Add Hobby Photo
                </h3>
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-1.5 rounded-xl text-[#5F6650] dark:text-[#D4AFB9] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer touch-manipulation"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 sm:p-7">
                <HobbyAddForm
                  initialCategory={addInitialCategory}
                  onCancel={() => setIsAddModalOpen(false)}
                  onSuccess={(updatedList) => {
                    setPhotos(updatedList);
                    if (updatedList[0]?.category === 'Traveling' && updatedList[0]?.location) {
                      setActiveMapLocation(updatedList[0].location);
                    }
                    setIsAddModalOpen(false);
                  }}
                />
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Clean Viewer Lightbox Modal */}
      {previewItem && createPortal(
        <div
          onClick={() => setPreviewItem(null)}
          className="fixed inset-0 z-[60] overflow-y-auto overscroll-contain bg-black/80 backdrop-blur-sm p-2.5 sm:p-6"
          style={{ WebkitOverflowScrolling: 'touch' }}
          role="dialog"
          aria-modal="true"
          aria-label={previewItem.title}
        >
          <div className="min-h-full flex items-start sm:items-center justify-center">
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl bg-white dark:bg-[#1E1A29] rounded-3xl border border-[#D5BFAE] dark:border-[#3D3550] shadow-2xl my-2 sm:my-6 overflow-hidden"
            >
              <div className="flex items-start justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-5 border-b border-[#D5BFAE]/40 dark:border-[#3D3550]">
                <div className="space-y-1 min-w-0">
                  <span
                    className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                      CATEGORY_BADGE_STYLES[previewItem.category] || CATEGORY_BADGE_STYLES.Cooking
                    }`}
                  >
                    {previewItem.category}
                  </span>
                  <h3 className="font-black text-lg sm:text-xl text-[#2E3433] dark:text-white break-words">
                    {previewItem.title}
                  </h3>
                  <p className="text-xs text-[#5F6650] dark:text-[#D4AFB9] font-space-mono">
                    {previewItem.date}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="p-1.5 rounded-xl text-[#5F6650] dark:text-[#D4AFB9] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer shrink-0 touch-manipulation"
                  aria-label="Close photo preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 sm:p-6 space-y-4">
                {previewItem.description && (
                  <p className="text-xs sm:text-sm text-[#2E3433]/85 dark:text-[#FDF9F3]/85 leading-relaxed break-words">
                    {previewItem.description}
                  </p>
                )}

                <div className="rounded-2xl overflow-hidden bg-[#F7F0EB] dark:bg-[#121018]">
                  <img
                    src={previewItem.image}
                    alt={previewItem.title}
                    className="w-full max-h-[55vh] object-contain mx-auto"
                  />
                </div>

                {previewItem.location && (
                  <LiveMapEmbed location={previewItem.location} heightClass="h-44 sm:h-52" />
                )}
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}

export function EditorialContact() {
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [senderEmail, setSenderEmail] = useState('');
  const [messageText, setMessageText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    if (!isComposerOpen) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setIsComposerOpen(false);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isComposerOpen]);

  const handleOpenComposer = (e) => {
    e.preventDefault();
    playPopSound();
    setFeedback(null);
    setIsComposerOpen(true);
  };

  const handleCloseComposer = () => {
    playPopSound();
    setIsComposerOpen(false);
  };

  const handleQuickSubmit = async (e) => {
    e.preventDefault();
    const cleanEmail = senderEmail.trim().toLowerCase();
    const cleanMsg = sanitizeInput(messageText).trim();

    if (!isValidEmail(cleanEmail)) {
      setFeedback({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    if (cleanMsg.length < 2) {
      setFeedback({ type: 'error', text: 'Please type a message first.' });
      return;
    }

    setIsSending(true);
    setFeedback(null);
    playPopSound();

    const payload = {
      name: 'Portfolio Visitor',
      email: cleanEmail,
      subject: 'Quick Message from Portfolio',
      message: cleanMsg,
    };

    try {
      const localForm = new FormData();
      localForm.append('name', payload.name);
      localForm.append('email', payload.email);
      localForm.append('subject', payload.subject);
      localForm.append('message', payload.message);

      const localRes = await safeFetch('./send_message.php', {
        method: 'POST',
        body: localForm,
      }, 7000);

      if (localRes.ok) {
        setSenderEmail('');
        setMessageText('');
        setFeedback({ type: 'success', text: 'Message sent! Thank you.' });
      } else {
        setFeedback({
          type: 'error',
          text: localRes.message || 'Unable to send right now.',
        });
      }
    } catch {
      setFeedback({ type: 'error', text: 'Connection issue. Please try again.' });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <span className="section-label">Get in touch</span>
      <h2 className="section-title">Let&apos;s talk.</h2>
      <p>
        I&apos;m looking for my first full-time role as a full-stack developer. If you think I&apos;d be a good fit for your team, send me an email or give me a call. I usually reply the same day.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '24px' }}>
        <a
          href="mailto:roche.mapait@gmail.com"
          onClick={handleOpenComposer}
          className="btn"
          style={{ width: 'max-content' }}
        >
          roche.mapait@gmail.com
        </a>
        <p style={{ margin: 0, fontWeight: 500, color: 'var(--ink)' }}>📞 0934-626-4296</p>
        <p style={{ margin: 0, fontSize: '14px', color: 'var(--muted)' }}>Quezon City, Philippines</p>
      </div>

      {isComposerOpen && createPortal(
        <div
          onClick={handleCloseComposer}
          className="quick-msg-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Send Quick Message"
        >
          <button
            type="button"
            onClick={handleCloseComposer}
            className="quick-msg-close"
            aria-label="Close message popup"
          >
            <X className="w-4 h-4" />
          </button>

          <form
            onSubmit={handleQuickSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md flex flex-col items-center gap-6"
          >
            <input
              type="email"
              autoFocus
              value={senderEmail}
              onChange={(e) => {
                playTypeSound();
                setSenderEmail(e.target.value);
                if (feedback) setFeedback(null);
              }}
              placeholder="Your email..."
              className="quick-msg-email"
              aria-label="Your email address"
            />

            <textarea
              rows={4}
              value={messageText}
              onChange={(e) => {
                playTypeSound();
                setMessageText(e.target.value);
                if (feedback) setFeedback(null);
              }}
              placeholder="Type here..."
              className="quick-msg-input"
              aria-label="Your message"
            />

            <button
              type="submit"
              disabled={isSending}
              className="quick-msg-submit"
            >
              {isSending ? 'Sending...' : 'Submit'}
            </button>

            {feedback && (
              <p
                style={{
                  margin: 0,
                  fontSize: '13px',
                  fontWeight: 500,
                  color: feedback.type === 'success' ? 'var(--accent)' : '#dc2626',
                }}
              >
                {feedback.text}
              </p>
            )}
          </form>
        </div>,
        document.body
      )}
    </>
  );
}
