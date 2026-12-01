import React from 'react';
import {
  Send,
  Award,
  GraduationCap,
  Briefcase,
  Sparkles,
} from 'lucide-react';

export default function About({ onNavigateContact }) {
  return (
    <div className="view-fade py-12 md:py-20 bg-transparent min-h-[calc(100vh-140px)] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#5F6650]/15 dark:bg-[#3D3550] text-[#5F6650] dark:text-[#D4AFB9] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#A96A75] dark:text-[#FF8C42]" />
            <span>Professional Profile &amp; Background</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#2E3433] dark:text-white">
            About Roche-Ann
          </h1>
          <p className="text-sm sm:text-base text-[#5F6650] dark:text-[#D4AFB9] font-semibold">
            Full-Stack Web Developer • BS Information Technology
          </p>
        </div>

        {/* Biography & Key Highlights Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left: Bio Narrative */}
          <div className="lg:col-span-7 bg-white dark:bg-[#1E1A29] p-6 sm:p-10 rounded-3xl border border-[#D5BFAE] dark:border-[#3D3550] shadow-sm space-y-6">
            <h2 className="text-2xl font-black text-[#2E3433] dark:text-white">
              full stack web developer
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#2E3433]/85 dark:text-[#FDF9F3]/85 leading-relaxed">
              <p>
                Mabuhay! I'm Roche-Ann P. Mapait, a Full-Stack Web Developer and BS IT graduate from the Philippines and a graduate of Bachelor of Science in Information Technology (BS IT) from Bestlink College of the Philippines.
              </p>
              <p>
                My technical foundation bridges clean frontend design with robust server-side data workflows. As the Project Manager and System Developer for our capstone system UMAN (Quezon City Public Market Management System), I led architectural planning, relational database modeling, and session-secured PHP/MySQL development for a live municipal application.
              </p>
              <p>
                We built the UMAN website where I'm System Developer and Lead of 5 members and deployed to live server. I led 4 developers, planned tasks, coordinated the team, followed SDLC, and delivered the project on time.
              </p>
              <p>
                Beyond application code, my background in IT technical support gives me deep appreciation for system stability, OS configuration, network routing, and hardware diagnostics — allowing me to troubleshoot issues across the entire stack.
              </p>
            </div>

            {/* CTA: Send Inquiries */}
            <div className="pt-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4 border-t border-[#D5BFAE]/50 dark:border-[#3D3550]">
              <button
                type="button"
                onClick={onNavigateContact}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#2E3433] hover:bg-[#3D4544] dark:bg-[#3D3550] dark:hover:bg-[#4E4366] text-white font-bold text-sm shadow-md transition-all cursor-pointer touch-manipulation"
              >
                <Send className="w-4 h-4 text-[#A96A75] dark:text-[#FF8C42]" />
                <span>Send Inquiries</span>
              </button>
            </div>
          </div>

          {/* Right: Education, Certification & Experience */}
          <div className="lg:col-span-5 space-y-6">

            {/* Academic Degree Card */}
            <div className="bg-white dark:bg-[#1E1A29] p-6 rounded-2xl border border-[#D5BFAE] dark:border-[#3D3550] shadow-sm space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#5F6650] dark:bg-[#4E6E5D] text-white flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-[#2E3433] dark:text-white">
                    Academic Degree (2022 – 2026)
                  </h3>
                  <p className="text-xs text-[#5F6650] dark:text-[#D4AFB9]">
                    Bestlink College of the Philippines
                  </p>
                </div>
              </div>
              <p className="text-xs text-[#2E3433]/80 dark:text-[#FDF9F3]/80 leading-relaxed">
                Bachelor of Science in Information Technology (2022 – 2026), Bestlink College of the Philippines. Core in software engineering and database normalization.
              </p>
            </div>

            {/* System Developer & Project Manager Card */}
            <div className="bg-white dark:bg-[#1E1A29] p-6 rounded-2xl border border-[#D5BFAE] dark:border-[#3D3550] shadow-sm space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#A96A75] dark:bg-[#FF8C42] text-white flex items-center justify-center shrink-0">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-[#2E3433] dark:text-white">
                    System Developer &amp; Project Manager (2025 – 2026)
                  </h3>
                  <p className="text-xs text-[#5F6650] dark:text-[#D4AFB9]">
                    UMAN (QC Public Market System)
                  </p>
                </div>
              </div>
              <p className="text-xs text-[#2E3433]/80 dark:text-[#FDF9F3]/80 leading-relaxed">
                Led 4 developers on UMAN (QC Public Market System). Designed relational MySQL schema, backend PHP logic, and deployed to live server.
              </p>
            </div>

            {/* Certifications & Technical Skills Card */}
            <div className="bg-white dark:bg-[#1E1A29] p-6 rounded-2xl border border-[#D5BFAE] dark:border-[#3D3550] shadow-sm space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#6E8B7A] dark:bg-[#4E6E5D] text-white flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-[#2E3433] dark:text-white">
                    Certifications &amp; Technical Skills
                  </h3>
                  <p className="text-xs text-[#5F6650] dark:text-[#D4AFB9]">
                    WordPress Web Development (Certified 2024)
                  </p>
                </div>
              </div>
              <p className="text-xs text-[#2E3433]/80 dark:text-[#FDF9F3]/80 leading-relaxed">
                WordPress Web Development (Certified 2024), full-stack web systems, MySQL databases, and responsive UI/UX architecture.
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
