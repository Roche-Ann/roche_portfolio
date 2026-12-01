import React from 'react';
import { X, Download, Printer, FileText } from 'lucide-react';
import resumePdf from '../assets/resume.pdf';
import profileImg from '../assets/profile.webp';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#2E3433]/85 dark:bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="modal-enter relative bg-white dark:bg-[#1E1A29] rounded-3xl max-w-4xl w-full shadow-2xl border border-[#D5BFAE] dark:border-[#3D3550] overflow-hidden my-8 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="p-4 px-6 border-b border-[#242928] dark:border-[#3D3550] flex items-center justify-between bg-[#2E3433] text-white">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#D5BFAE]" />
            <span className="font-bold text-sm sm:text-base">
              Roche-Ann P. Mapait — Curriculum Vitae
            </span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={resumePdf}
              download="Roche-Ann_Mapait_Full_Stack_Developer.pdf"
              className="px-3.5 py-1.5 rounded-lg bg-[#A96A75] hover:bg-[#955863] text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
              title="Download PDF"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download</span> PDF
            </a>
            <button
              onClick={() => window.print()}
              className="px-3.5 py-1.5 rounded-lg bg-[#5F6650] hover:bg-[#6E8B7A] text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Print CV"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#D5BFAE] hover:text-white hover:bg-[#5F6650]/40 transition-colors cursor-pointer"
              title="Close Preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Content */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-6 flex-1 text-[#2E3433] dark:text-[#FDF9F3] bg-white dark:bg-[#1E1A29]">

          {/* Header */}
          <div className="border-b-2 border-[#2E3433] dark:border-[#3D3550] pb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-[#5F6650] shrink-0 bg-[#2E3433] shadow-md">
                  <img
                    src={profileImg}
                    alt="Roche-Ann P. Mapait"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: 'center 15%' }}
                  />
                </div>
                <div>
                  <h1 className="font-name text-2xl sm:text-3xl font-extrabold text-[#2E3433] dark:text-white">
                    Roche-Ann P. Mapait
                  </h1>
                  <div className="text-sm sm:text-base font-bold text-[#A96A75] dark:text-[#FF8C42]">
                    Full-Stack Web Developer | BS Information Technology
                  </div>
                  <div className="text-xs text-[#5F6650] dark:text-[#D4AFB9] mt-1">
                    Philippines • English &amp; Filipino
                  </div>
                </div>
              </div>
              <div className="text-xs space-y-1 font-mono text-left sm:text-right text-[#5F6650] dark:text-[#D4AFB9]">
                <div>roche.mapait@gmail.com</div>
                <div>+63 934 6264 296</div>
                <div>linkedin.com/in/roche-ann-mapait</div>
              </div>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="text-xs font-bold text-[#A96A75] dark:text-[#FF8C42] uppercase tracking-wider mb-2">
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm text-[#2E3433]/85 dark:text-[#FDF9F3]/85 leading-relaxed">
              Results-driven Full-Stack Web Developer and BS Information Technology graduate from Bestlink College of the Philippines.
              Demonstrated leadership as Capstone Project Manager &amp; System Developer for municipal market management software.
              Skilled across PHP, MySQL, React, Tailwind CSS, WordPress CMS, and IT infrastructure administration.
            </p>
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="text-xs font-bold text-[#A96A75] dark:text-[#FF8C42] uppercase tracking-wider mb-2">
              Core Technical Competencies
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div><strong>Frontend:</strong> React.js, JavaScript (ES6+), Tailwind CSS, Bootstrap 5, HTML5/CSS3</div>
              <div><strong>Backend:</strong> PHP 8 (OOP), RESTful APIs, Session Security, JSON</div>
              <div><strong>Database:</strong> MySQL, phpMyAdmin, Schema Normalization, Complex Queries</div>
              <div><strong>CMS &amp; Tools:</strong> WordPress, Elementor Pro, Git, GitHub, VS Code, XAMPP</div>
              <div><strong>Infrastructure:</strong> LAN Routing, Windows OS Formatting, Printer Sharing, Hardware Diagnostics</div>
              <div><strong>Soft Skills:</strong> Project Management, Agile Collaboration, Quality Assurance, Diligence</div>
            </div>
          </div>

          {/* Education & Experience */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div>
              <h2 className="text-xs font-bold text-[#A96A75] dark:text-[#FF8C42] uppercase tracking-wider mb-2">
                Education
              </h2>
              <div className="text-xs space-y-1">
                <div className="font-bold text-[#2E3433] dark:text-white">
                  Bachelor of Science in Information Technology (BS IT)
                </div>
                <div className="text-[#5F6650] dark:text-[#D4AFB9]">
                  Bestlink College of the Philippines • Class of 2024
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xs font-bold text-[#A96A75] dark:text-[#FF8C42] uppercase tracking-wider mb-2">
                Certification
              </h2>
              <div className="text-xs space-y-1">
                <div className="font-bold text-[#2E3433] dark:text-white">
                  WordPress Web Development Certification
                </div>
                <div className="text-[#5F6650] dark:text-[#D4AFB9]">
                  CloudTech • Certified 2024
                </div>
              </div>
            </div>
          </div>

          {/* Project Experience */}
          <div>
            <h2 className="text-xs font-bold text-[#A96A75] dark:text-[#FF8C42] uppercase tracking-wider mb-2">
              Key Project Experience
            </h2>
            <div className="space-y-3 text-xs">
              <div>
                <div className="font-bold text-[#2E3433] dark:text-white">
                  UMAN: Quezon City Public Market Management System
                </div>
                <div className="text-[#A96A75] dark:text-[#FF8C42] font-semibold">
                  Role: Project Manager &amp; System Developer (Capstone)
                </div>
                <p className="text-[#5F6650] dark:text-[#D4AFB9] mt-0.5">
                  Led 4-person development team in building a production municipal system. Designed normalized MySQL schema,
                  implemented role-based access for Admins/Collectors/Vendors, and built daily transaction collection audits.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 px-6 border-t border-[#D5BFAE]/40 dark:border-[#3D3550] bg-[#F7F0EB] dark:bg-[#121018] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <span className="text-xs text-[#5F6650] dark:text-[#D4AFB9] text-center sm:text-left">
            roche.mapait@gmail.com | +63 934 6264 296
          </span>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
            <a
              href={resumePdf}
              download="Roche-Ann_Mapait_Full_Stack_Developer.pdf"
              className="w-full sm:w-auto px-4 py-3 sm:py-2 rounded-xl bg-[#A96A75] hover:bg-[#955863] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-sm touch-manipulation"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-3 sm:py-2.5 rounded-xl bg-[#2E3433] dark:bg-[#3D3550] hover:bg-[#3D4544] text-white text-xs font-bold transition-colors cursor-pointer touch-manipulation"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
