import React from 'react';
import {
  Code2,
  Package,
  Award,
  Calendar,
  MapPin,
  Building2,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

const experiences = [
  {
    id: 'system-developer',
    role: 'System Developer',
    company: 'Bestlink College of the Philippines',
    location: 'Quezon City, Philippines',
    period: '2026 - October',
    type: 'Full-Stack Development',
    color: '#A96A75',
    darkColor: '#FF8C42',
    icon: Code2,
    highlights: [
      'Developed and maintained a full-stack web-based system, handling both front-end and back-end development.',
      'Designed responsive user interfaces, implemented database structures, and developed APIs for seamless system functionality.',
      'Collaborated with team members to gather requirements, troubleshoot issues, and optimize system performance while ensuring data security and reliability.'
    ],
    tags: [
      'Full-Stack Web Development',
      'API Development',
      'Database Structures',
      'Responsive UI/UX',
      'System Security & Reliability'
    ]
  },
  {
    id: 'property-custodian',
    role: 'Property Custodian (On-the-Job Trainee)',
    company: 'Bestlink College of the Philippines',
    location: 'Quezon City, Philippines',
    period: 'January 2026 - April 2026',
    type: 'OJT Trainee',
    color: '#6E8B7A',
    darkColor: '#4E6E5D',
    icon: Package,
    highlights: [
      'Managed inventory using Inventory Management Systems, Microsoft Excel for data encoding and reconciliation, and digital record keeping.',
      'Prepared reports, ensured data integrity, and supported audit preparation through accurate documentation.',
      'Coordinated with different departments and provided customer service support under pressure.'
    ],
    tags: [
      'Inventory Management Systems',
      'Microsoft Excel',
      'Data Encoding & Reconciliation',
      'Audit Preparation',
      'Digital Record Keeping'
    ]
  },
  {
    id: 'research-forum',
    role: 'Research Forum 2025',
    company: 'Bestlink College of the Philippines',
    location: 'Quezon City, Philippines',
    period: '2026 - March',
    type: 'Systems Research',
    color: '#5F6650',
    darkColor: '#D4AFB9',
    icon: Award,
    highlights: [
      'Applied the Software Development Life Cycle (SDLC) in developing the research project.',
      'Demonstrated capability in project planning, system design, and quality assurance testing.'
    ],
    tags: [
      'SDLC Methodology',
      'Project Planning',
      'System Design',
      'Quality Assurance Testing'
    ]
  }
];

export default function ExperiencesPage() {
  return (
    <div className="view-fade py-12 md:py-16 bg-transparent min-h-[calc(100vh-140px)] transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#5F6650]/15 dark:bg-[#3D3550] text-[#5F6650] dark:text-[#D4AFB9] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#A96A75] dark:text-[#FF8C42]" />
            <span>Career Journey &amp; Milestones</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-[#2E3433] dark:text-white tracking-tight">
            Professional Experience
          </h1>
        </div>

        {/* Experience Cards */}
        <div className="space-y-6">
          {experiences.map((exp) => {
            const Icon = exp.icon;

            return (
              <div
                key={exp.id}
                className="bg-white dark:bg-[#1E1A29] p-6 sm:p-8 rounded-3xl border border-[#D5BFAE]/70 dark:border-[#3D3550] shadow-sm hover:shadow-md transition-shadow space-y-5"
              >
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#D5BFAE]/30 dark:border-[#3D3550] pb-4">
                  <div className="flex items-start gap-4">
                    <div
                      data-theme-tone={exp.color === '#A96A75' ? 'accent' : 'secondary'}
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-sm shrink-0"
                      style={{ backgroundColor: exp.color }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-lg sm:text-xl font-black text-[#2E3433] dark:text-white">
                          {exp.role}
                        </h2>
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F7F0EB] dark:bg-[#121018] text-[#5F6650] dark:text-[#D4AFB9] border border-[#D5BFAE]/40 dark:border-[#3D3550]">
                          {exp.type}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-xs text-[#5F6650] dark:text-[#D4AFB9]">
                        <span className="flex items-center gap-1 font-semibold text-[#A96A75] dark:text-[#FF8C42]">
                          <Building2 className="w-3.5 h-3.5 shrink-0" />
                          {exp.company}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 shrink-0" />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Period Badge */}
                  <div className="inline-flex items-center gap-1.5 self-start sm:self-center px-3.5 py-1.5 rounded-full bg-[#F7F0EB] dark:bg-[#121018] border border-[#D5BFAE]/60 dark:border-[#3D3550] text-xs font-bold text-[#2E3433] dark:text-white shrink-0">
                    <Calendar className="w-3.5 h-3.5 text-[#A96A75] dark:text-[#FF8C42]" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Highlights / Responsibilities */}
                <div className="space-y-2.5">
                  {exp.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#5F6650]/15 dark:bg-[#3D3550] flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#6E8B7A] dark:text-[#4E6E5D]" />
                      </div>
                      <p className="text-xs sm:text-sm text-[#2E3433]/85 dark:text-[#FDF9F3]/85 leading-relaxed">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Competency Tags */}
                <div className="pt-2 flex flex-wrap gap-2">
                  {exp.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-semibold px-2.5 py-1 rounded-xl bg-[#F7F0EB]/80 dark:bg-[#121018]/80 text-[#5F6650] dark:text-[#D4AFB9] border border-[#D5BFAE]/40 dark:border-[#3D3550]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
