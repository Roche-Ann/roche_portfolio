import React from 'react';
import {
  ArrowUp,
  ArrowRight,
  Award,
  GraduationCap,
  Briefcase,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';
import Hero from '../components/Hero';
import Skills from '../components/Skills/Skills';
import ProjectCard from '../components/Projects/ProjectCard';
import ContactForm from '../components/Contact/ContactForm';
import SocialLinks from '../components/Common/SocialLinks';
import certImg from '../assets/cloudtech-certificate.webp';

const summaryProjects = [
  {
    id: "uman",
    title: "UMAN - Public Market Management System",
    category: "Full-Stack Web System",
    status: "Production Ready",
    image: "./assets/images/project-uman.svg",
    description: "Comprehensive public market operations portal with real-time stall mapping, automated rental collections, penalty computing, and vendor verification.",
    highlights: [
      "Interactive SVG stall status grid with occupancy filters",
      "Automated PDF billing & official receipt generation",
      "Full role-based security & audit logging",
    ],
    tags: ["PHP", "MySQL", "JavaScript", "Tailwind CSS"],
    role: "Lead Developer & Project Manager"
  },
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
    ],
    tags: ["PHP 8", "MySQL", "JavaScript", "Bootstrap"],
    role: "Full-Stack Developer"
  },
  {
    id: "portfolio-web",
    title: "Portfolio Website",
    category: "Modern Frontend System",
    status: "Live Production",
    image: "./assets/images/project-portfolio.svg",
    description: "High-performance responsive personal portfolio web application built with React, Tailwind CSS, Vite, and dark mode theming with interactive showcases.",
    highlights: [
      "React modular component architecture & theme state",
      "Fully responsive cross-platform interface",
      "Clean UI/UX design with smooth transitions",
    ],
    tags: ["React.js", "Tailwind CSS", "Vite", "JavaScript"],
    role: "Full-Stack Developer & UI Designer"
  }
];

export default function Home({
  onOpenResume,
  onNavigateContact,
  onNavigatePage,
}) {
  return (
    <div className="view-fade space-y-16 sm:space-y-24 bg-transparent transition-colors">

      {/* 1. HERO SECTION (Waving GIF, typing animation, Resume & Contact buttons, badges) */}
      <Hero
        onOpenResume={onOpenResume}
        onNavigateContact={onNavigateContact}
      />

      {/* 2. ABOUT SUMMARY SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-black text-[#2E3433] dark:text-white">
              About Roche-Ann P. Mapait
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigatePage('about')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 sm:py-2 rounded-xl bg-white dark:bg-[#1E1A29] text-xs font-bold text-[#2E3433] dark:text-white border border-[#D5BFAE] dark:border-[#3D3550] hover:border-[#A96A75] transition-colors cursor-pointer group shrink-0 touch-manipulation"
          >
            <span>View Full Story</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2 p-5 rounded-2xl bg-white dark:bg-[#1E1A29] border border-[#D5BFAE]/60 dark:border-[#3D3550] shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#5F6650] dark:bg-[#3D3550] text-white flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-[#2E3433] dark:text-white">
              Academic Degree (2022 – 2026)
            </h3>
            <p className="text-xs text-[#5F6650] dark:text-[#D4AFB9] leading-relaxed">
              Bachelor of Science in Information Technology (2022 – 2026), Bestlink College of the Philippines. Core in software engineering and database normalization.
            </p>
          </div>

          <div className="space-y-2 p-5 rounded-2xl bg-white dark:bg-[#1E1A29] border border-[#D5BFAE]/60 dark:border-[#3D3550] shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#A96A75] dark:bg-[#FF8C42] text-white flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-[#2E3433] dark:text-white">
              System Developer &amp; Project Manager (2025 – 2026)
            </h3>
            <p className="text-xs text-[#5F6650] dark:text-[#D4AFB9] leading-relaxed">
              Led 4 developers on UMAN (QC Public Market System). Designed relational MySQL schema, backend PHP logic, and deployed to live server.
            </p>
          </div>

          <div className="space-y-2 p-5 rounded-2xl bg-white dark:bg-[#1E1A29] border border-[#D5BFAE]/60 dark:border-[#3D3550] shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#6E8B7A] dark:bg-[#4E6E5D] text-white flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-[#2E3433] dark:text-white">
              Certifications &amp; Technical Skills
            </h3>
            <p className="text-xs text-[#5F6650] dark:text-[#D4AFB9] leading-relaxed">
              WordPress Web Development (Certified 2024), full-stack web systems, MySQL databases, and responsive UI/UX architecture.
            </p>
          </div>
        </div>
      </section>

      {/* 3. SKILLS SUMMARY SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#6E8B7A] dark:text-[#4E6E5D]">
              Technical Stack
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#2E3433] dark:text-white">
              Skills
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigatePage('skills')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 sm:py-2 rounded-xl bg-white dark:bg-[#1E1A29] text-xs font-bold text-[#2E3433] dark:text-white border border-[#D5BFAE] dark:border-[#3D3550] hover:border-[#A96A75] transition-colors cursor-pointer group shrink-0 touch-manipulation"
          >
            <span>View All Skills</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <Skills />
      </section>

      {/* 4. FEATURED PROJECTS SUMMARY SECTION */}
      <section className="cv-auto max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-black text-[#2E3433] dark:text-white">
              Projects
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigatePage('projects')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 sm:py-2 rounded-xl bg-white dark:bg-[#1E1A29] text-xs font-bold text-[#2E3433] dark:text-white border border-[#D5BFAE] dark:border-[#3D3550] hover:border-[#A96A75] transition-colors cursor-pointer group shrink-0 touch-manipulation"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Featured 3 Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {summaryProjects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </section>

      {/* 5. CERTIFICATIONS SUMMARY SECTION */}
      <section className="cv-auto max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-black text-[#2E3433] dark:text-white">
              Certifications
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigatePage('certifications')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 sm:py-2 rounded-xl bg-white dark:bg-[#1E1A29] text-xs font-bold text-[#2E3433] dark:text-white border border-[#D5BFAE] dark:border-[#3D3550] hover:border-[#A96A75] transition-colors cursor-pointer group shrink-0 touch-manipulation"
          >
            <span>View All Certificates</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="bg-white dark:bg-[#1E1A29] rounded-3xl border border-[#D5BFAE] dark:border-[#3D3550] p-6 sm:p-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-4 flex justify-center">
              <div
                className="rounded-2xl overflow-hidden border border-[#D5BFAE]/60 dark:border-[#3D3550] shadow-sm max-w-xs"
              >
                <img
                  src={certImg}
                  alt="CloudTech Certificate"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="md:col-span-8 space-y-4 text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6E8B7A]/15 dark:bg-[#4E6E5D]/30 text-[#6E8B7A] dark:text-[#4E6E5D] text-xs font-bold">
                <Award className="w-3.5 h-3.5" />
                <span>Verified Qualification</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#2E3433] dark:text-white">
                WordPress Web Development for Beginners &amp; Online Businesses
              </h3>
              <p className="text-xs sm:text-sm text-[#5F6650] dark:text-[#D4AFB9] leading-relaxed">
                Awarded by CloudTech Online Tutorial Services. Confirms comprehensive capability in CMS architecture, Elementor design systems, hosting DNS, and secure database deployment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONTACT SUMMARY SECTION */}
      <section className="cv-auto max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#A96A75] dark:text-[#FF8C42]">
            Get In Touch
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#2E3433] dark:text-white">
            Let's Build Something Together
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-white dark:bg-[#1E1A29] p-6 sm:p-8 rounded-3xl border border-[#D5BFAE] dark:border-[#3D3550] shadow-sm space-y-6">
            <h3 className="text-lg font-black text-[#2E3433] dark:text-white">
              contact me here
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#A96A75] dark:bg-[#FF8C42] text-white flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-[#5F6650] dark:text-[#D4AFB9] uppercase">Email</div>
                  <a href="mailto:roche.mapait@gmail.com" className="text-xs sm:text-sm font-bold text-[#2E3433] dark:text-white hover:underline">
                    roche.mapait@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#6E8B7A] dark:bg-[#4E6E5D] text-white flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-[#5F6650] dark:text-[#D4AFB9] uppercase">Phone</div>
                  <a href="tel:+639346264296" className="text-xs sm:text-sm font-bold text-[#2E3433] dark:text-white hover:underline">
                    +63 934 6264 296
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#5F6650] dark:bg-[#3D3550] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-[#5F6650] dark:text-[#D4AFB9] uppercase">Location</div>
                  <div className="text-xs sm:text-sm font-bold text-[#2E3433] dark:text-white">
                    Quezon City, Metro Manila, Philippines
                  </div>
                </div>
              </div>
            </div>

            {/* Social Profiles */}
            <div className="pt-2 border-t border-[#D5BFAE]/50 dark:border-[#3D3550]">
              <div className="text-xs font-bold text-[#5F6650] dark:text-[#D4AFB9] mb-3 uppercase tracking-wider">
                Social Profiles
              </div>
              <SocialLinks />
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* 7. "BACK TO THE TOP" ONLY (NO FOOTER ON HOME/SUMMARY PAGE) */}
      <div className="pt-4 pb-16 px-4 sm:px-0 text-center">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-3 rounded-full bg-white dark:bg-[#1E1A29] text-[#2E3433] dark:text-white border-2 border-[#D5BFAE] dark:border-[#3D3550] shadow-md hover:shadow-lg hover:border-[#A96A75] dark:hover:border-[#FF8C42] transition-all text-xs sm:text-sm font-bold cursor-pointer group select-none touch-manipulation"
          title="Scroll back to the top"
        >
          <ArrowUp className="w-4 h-4 text-[#A96A75] dark:text-[#FF8C42] group-hover:-translate-y-1 transition-transform" />
          <span>Back to the top</span>
        </button>
      </div>

    </div>
  );
}
