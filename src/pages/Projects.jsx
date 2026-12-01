import React, { useState, useEffect } from 'react';
import UMANCard from '../components/Projects/UMANCard';
import ProjectCard from '../components/Projects/ProjectCard';
import { CheckCircle } from 'lucide-react';

const standaloneProjects = {
  portfolio: {
    id: "portfolio",
    title: "Portfolio Website",
    category: "Modern Frontend Architecture",
    status: "Live in Production",
    image: "./assets/images/project-portfolio.svg",
    description: "High-performance responsive personal portfolio web application built with React 19, Tailwind CSS, Vite, and dark mode theming with interactive showcases.",
    highlights: [
      "React component modularity with clean state management",
      "Earthy Light & Sunset Dark seamless theme switching",
      "Isolated section routing for all navbar pages",
      "Interactive 3D portrait animations with clean transitions",
      "100% responsive cross-platform interface",
      "Zero-latency preloaded asset pipeline",
    ],
    tags: ["React.js", "Tailwind CSS", "Vite", "JavaScript", "HTML5", "CSS3"],
    role: "Full-Stack Developer & UI Designer"
  },
  inventory: {
    id: "inventory",
    title: "Inventory & Hotel Management System",
    category: "Full-Stack Web Application",
    status: "Production Ready",
    image: "./assets/images/project-inventory.svg",
    description: "Comprehensive inventory tracking and front-desk reservation management system with real-time room occupancy grid, automated invoice calculations, supplier directory, and reporting.",
    highlights: [
      "Dynamic room & asset occupancy status grid",
      "Automated invoice calculations with tax and surcharge breakdown",
      "Role-based staff authentication (Admin, Manager, Staff)",
      "Real-time low-inventory alerts and supplier management",
      "Exportable data audit reports and printable invoices",
      "Secure parameterized PDO queries preventing SQL injection",
    ],
    tags: ["PHP 8", "MySQL", "JavaScript", "Bootstrap", "PDO"],
    role: "Full-Stack Developer"
  }
};

const otherProjects = [
  {
    id: "hotel-mgmt",
    title: "Hotel Management Project",
    category: "Web Application",
    status: "Production Ready",
    image: "./assets/images/project-hotel.svg",
    description: "An automated hotel front-desk and reservation system managing guest bookings, room availability calendars, payment invoicing, and real-time housekeeping statuses.",
    highlights: [
      "Dynamic room status & occupancy grid",
      "Automated invoice calculation with tax breakdown",
      "Role-based staff login (Receptionist, Manager)",
      "Exportable reservation audit reports"
    ],
    tags: ["PHP 8", "MySQL", "JavaScript", "Bootstrap"],
    role: "Full-Stack Developer"
  },
  {
    id: "taskmaster",
    title: "React TaskMaster & Planner",
    category: "Frontend Architecture",
    status: "Live System",
    image: "./assets/images/project-todo.svg",
    description: "Interactive productivity dashboard featuring drag-and-drop task categorization, persistent local state synchronization, deadline reminders, and theme switching.",
    highlights: [
      "Context API state management",
      "Fast search filtering & priority tags",
      "100% responsive mobile layout",
      "Clean component modularity"
    ],
    tags: ["React.js", "Tailwind CSS", "LocalStorage", "Lucide"],
    role: "Frontend Developer"
  },
  {
    id: "student-crud",
    title: "Student Information CRUD System",
    category: "Academic Database",
    status: "Completed",
    image: "./assets/images/project-student-crud.svg",
    description: "Centralized registrar data portal for managing student records, course enrollments, grade entries, and academic transcripts with parameterized SQL security.",
    highlights: [
      "Full Create, Read, Update, Delete workflows",
      "Secure PDO queries preventing SQL injection",
      "Multi-parameter student search filters",
      "Pagination and clean data tables"
    ],
    tags: ["PHP (PDO)", "MySQL", "CSS3", "JavaScript"],
    role: "Backend Developer"
  },
  {
    id: "helpdesk",
    title: "IT Helpdesk & Asset Tracker",
    category: "IT Infrastructure",
    status: "Internal System",
    image: "./assets/images/project-it-tracker.svg",
    description: "Internal IT ticketing platform tracking hardware assets, maintenance schedules, technician ticket assignments, and resolution turnaround times.",
    highlights: [
      "Ticket lifecycle tracking (Open, In Progress, Resolved)",
      "Asset barcode & serial number inventory",
      "Technician assignment notifications",
      "Excel data audit export engine"
    ],
    tags: ["PHP", "MariaDB", "HTML5", "AdminLTE"],
    role: "Full-Stack Developer"
  },
  {
    id: "wp-enterprise",
    title: "WordPress Enterprise Platform",
    category: "CMS Solution",
    status: "Certified Build",
    image: "./assets/images/project-wordpress.svg",
    description: "Custom multi-page business website built under CloudTech standards, featuring Elementor Pro templating, contact integrations, and speed-optimized caching.",
    highlights: [
      "CloudTech certified WordPress architecture",
      "Elementor Pro bespoke theme components",
      "Speed optimization & asset minification",
      "Mobile-first responsive styling"
    ],
    tags: ["WordPress", "Elementor Pro", "SEO", "CloudTech"],
    role: "CMS Developer"
  }
];

function FeaturedSingleCard({ project }) {
  return (
    <div className="max-w-4xl mx-auto bg-white dark:bg-[#1E1A29] rounded-3xl border-2 border-[#D5BFAE] dark:border-[#3D3550] shadow-xl overflow-hidden p-6 sm:p-8 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-5 relative aspect-video rounded-2xl overflow-hidden bg-[#2E3433] dark:bg-[#121018] border border-white/10 shadow-inner group">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1 rounded-full bg-[#A96A75] dark:bg-[#FF8C42] text-white text-xs font-bold uppercase tracking-wider shadow-sm">
              {project.status}
            </span>
          </div>
        </div>

        <div className="md:col-span-7 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-[#6E8B7A] dark:text-[#4E6E5D]">
            {project.category}
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#2E3433] dark:text-white">
            {project.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#5F6650] dark:text-[#D4AFB9] leading-relaxed">
            {project.description}
          </p>
          <div className="pt-2 flex flex-wrap gap-1.5">
            {project.tags.map((t, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-lg bg-[#F7F0EB] dark:bg-[#121018] text-[#2E3433] dark:text-[#D4AFB9] text-xs font-medium border border-[#D5BFAE]/50 dark:border-[#3D3550]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-[#D5BFAE]/40 dark:border-[#3D3550] pt-4 space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-[#2E3433] dark:text-white">
          Key Architecture &amp; System Highlights
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#2E3433]/90 dark:text-[#FDF9F3]/90">
          {project.highlights.map((h, i) => (
            <div key={i} className="flex items-center gap-2 p-2.5 rounded-xl bg-[#F7F0EB]/60 dark:bg-[#121018]/60 border border-[#D5BFAE]/30 dark:border-[#3D3550]">
              <CheckCircle className="w-4 h-4 text-[#6E8B7A] shrink-0" />
              <span>{h}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects({ initialFilter = 'all', onSelectFilter }) {
  const [filter, setFilter] = useState(initialFilter || 'all');

  useEffect(() => {
    if (initialFilter) {
      setFilter(initialFilter);
    }
  }, [initialFilter]);

  const handleFilterClick = (newFilter) => {
    setFilter(newFilter);
    if (onSelectFilter) {
      onSelectFilter(newFilter);
    }
  };

  const filterTabs = [
    { id: 'all', label: 'All Projects' },
    { id: 'uman', label: 'UMAN' },
    { id: 'portfolio', label: 'Portfolio Website' },
    { id: 'inventory', label: 'Inventory System' },
    { id: 'hotel-mgmt', label: 'Hotel Management' },
    { id: 'student-crud', label: 'Student Info' },
    { id: 'helpdesk', label: 'IT Helpdesk' },
    { id: 'taskmaster', label: 'TaskMaster' },
    { id: 'more', label: 'More Systems' },
  ];

  return (
    <div className="view-fade py-12 md:py-20 bg-transparent min-h-[calc(100vh-140px)] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#5F6650]/15 dark:bg-[#3D3550] text-[#5F6650] dark:text-[#D4AFB9] text-xs font-bold uppercase tracking-wider">
            {filter === 'uman' && 'Featured Capstone Project'}
            {filter === 'portfolio' && 'Frontend Architecture'}
            {filter === 'inventory' && 'Full-Stack Management System'}
            {filter === 'more' && 'Extended Systems'}
            {filter === 'all' && 'Portfolio Showcase'}
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#2E3433] dark:text-white">
            {filter === 'uman' && 'UMAN Public Market System'}
            {filter === 'portfolio' && 'Portfolio Website'}
            {filter === 'inventory' && 'Inventory System'}
            {filter === 'hotel-mgmt' && 'Hotel Management System'}
            {filter === 'student-crud' && 'Student Information System'}
            {filter === 'helpdesk' && 'IT Helpdesk & Asset Tracker'}
            {filter === 'taskmaster' && 'React TaskMaster & Planner'}
            {filter === 'more' && 'Core Systems & Applications'}
            {filter === 'all' && 'Featured Systems & Projects'}
          </h1>
          <p className="text-sm sm:text-base text-[#5F6650] dark:text-[#D4AFB9]">
            {filter === 'all'
              ? 'Production applications, capstone projects, and software systems engineered with modern full-stack architectures.'
              : 'Detailed system specification, architecture highlights, and engineering accomplishments.'}
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-2 pt-2">
          {filterTabs.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleFilterClick(tab.id)}
                className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-full text-xs font-bold transition-all cursor-pointer select-none text-center touch-manipulation ${
                  isActive
                    ? 'bg-[#A96A75] text-white dark:bg-[#FF8C42] dark:text-[#121018] shadow-sm'
                    : 'bg-white dark:bg-[#1E1A29] text-[#5F6650] dark:text-[#D4AFB9] border border-[#D5BFAE]/60 dark:border-[#3D3550] hover:border-[#A96A75] dark:hover:border-[#FF8C42]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 1. ONLY UMAN */}
        {filter === 'uman' && (
          <div className="space-y-6">
            <UMANCard />
          </div>
        )}

        {/* 2. ONLY PORTFOLIO WEBSITE */}
        {filter === 'portfolio' && (
          <div className="space-y-6">
            <FeaturedSingleCard project={standaloneProjects.portfolio} />
          </div>
        )}

        {/* 3. ONLY INVENTORY SYSTEM */}
        {filter === 'inventory' && (
          <div className="space-y-6">
            <FeaturedSingleCard project={standaloneProjects.inventory} />
          </div>
        )}

        {/* 3b. SPECIFIC SYSTEM (Hotel Mgmt, Student Crud, Helpdesk, Taskmaster) */}
        {otherProjects.some((p) => p.id === filter) && (
          <div className="space-y-6">
            <FeaturedSingleCard project={otherProjects.find((p) => p.id === filter)} />
          </div>
        )}

        {/* 4. ONLY MORE SYSTEMS */}
        {filter === 'more' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        )}

        {/* 5. ALL PROJECTS (Default) */}
        {filter === 'all' && (
          <div className="space-y-10">
            {/* Top Feature: UMAN */}
            <UMANCard />

            {/* Other Projects Section */}
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#D5BFAE]/60 dark:border-[#3D3550] pb-4">
                <div>
                  <h2 className="text-2xl font-black text-[#2E3433] dark:text-white">
                    Core Systems &amp; Applications
                  </h2>
                  <p className="text-xs sm:text-sm text-[#5F6650] dark:text-[#D4AFB9]">
                    Specialized projects spanning PHP/MySQL backends, React frontends, and CloudTech WordPress systems.
                  </p>
                </div>
              </div>

              {/* Grid of Other Projects with 3D Book Flip */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <ProjectCard project={standaloneProjects.portfolio} />
                <ProjectCard project={standaloneProjects.inventory} />
                {otherProjects.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
