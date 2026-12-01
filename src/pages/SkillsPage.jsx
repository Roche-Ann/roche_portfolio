import React, { useState, useMemo } from 'react';
import {
  Layout,
  Server,
  Database,
  Wrench,
  Cpu,
  FileSpreadsheet,
  ShieldCheck,
  Search,
  Sparkles,
  Boxes,
  Wind,
  Network,
  RefreshCw,
  GitMerge,
  FolderArchive,
  Terminal,
  Code2,
  Laptop,
  Printer,
  Wifi,
  Router,
  Presentation,
  Mail,
  Lock,
  FileText,
  HelpCircle,
  GraduationCap
} from 'lucide-react';

import htmlLogo from '../assets/skills-logos/html.webp';
import cssLogo from '../assets/skills-logos/css.webp';
import jsLogo from '../assets/skills-logos/javascript.webp';
import reactLogo from '../assets/skills-logos/react.js.webp';
import phpLogo from '../assets/skills-logos/php.webp';
import mysqlLogo from '../assets/skills-logos/mysql.webp';
import phpmyadminLogo from '../assets/skills-logos/phymyadmin.webp';
import xamppLogo from '../assets/skills-logos/xampp.webp';
import gitLogo from '../assets/skills-logos/git.webp';
import githubLogo from '../assets/skills-logos/github.webp';
import figmaLogo from '../assets/skills-logos/figma.webp';
import wordLogo from '../assets/skills-logos/word.webp';
import excelLogo from '../assets/skills-logos/excel.webp';

const skillDomains = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    categoryName: 'Frontend',
    color: '#A96A75',
    darkColor: '#FF8C42',
    icon: Layout,
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: jsLogo },
      { name: 'Bootstrap', icon: Boxes },
      { name: 'Tailwind', icon: Wind },
      { name: 'React.js', logo: reactLogo }
    ]
  },
  {
    id: 'backend',
    title: 'Backend Development',
    categoryName: 'Backend',
    color: '#6E8B7A',
    darkColor: '#4E6E5D',
    icon: Server,
    skills: [
      { name: 'PHP', logo: phpLogo },
      { name: 'API Development', icon: Network },
      { name: 'System Development Life Cycle (SDLC)', icon: RefreshCw }
    ]
  },
  {
    id: 'database',
    title: 'Database & Data Management',
    categoryName: 'Database',
    color: '#5F6650',
    darkColor: '#D4AFB9',
    icon: Database,
    skills: [
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'phpMyAdmin', logo: phpmyadminLogo },
      { name: 'CRUD Operations', icon: Database },
      { name: 'Joins (Inner, Left, Right)', icon: GitMerge },
      { name: 'Data Encoding', icon: FileSpreadsheet },
      { name: 'Data Management & Digital Documentation', icon: FolderArchive }
    ]
  },
  {
    id: 'tools',
    title: 'Tools & Workflow',
    categoryName: 'Tools',
    color: '#A96A75',
    darkColor: '#FF8C42',
    icon: Wrench,
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', icon: Terminal },
      { name: 'Figma', logo: figmaLogo },
      { name: 'WordPress', icon: Code2 },
      { name: 'XAMPP', logo: xamppLogo }
    ]
  },
  {
    id: 'technical-support',
    title: 'Technical Support & Systems',
    categoryName: 'Technical Support',
    color: '#6E8B7A',
    darkColor: '#4E6E5D',
    icon: Cpu,
    skills: [
      { name: 'Computer Hardware & Software Troubleshooting', icon: Wrench },
      { name: 'Windows Formatting', icon: Laptop },
      { name: 'Printer', icon: Printer },
      { name: 'Wi-Fi LAN', icon: Wifi },
      { name: 'Router Config', icon: Router }
    ]
  },
  {
    id: 'productivity',
    title: 'Productivity & Office Tools',
    categoryName: 'Productivity',
    color: '#2E3433',
    darkColor: '#3D3550',
    icon: FileSpreadsheet,
    skills: [
      { name: 'Microsoft Office - Word', logo: wordLogo },
      { name: 'Microsoft Office - Excel', logo: excelLogo },
      { name: 'Microsoft Office - PowerPoint', icon: Presentation },
      { name: 'Email Management & Online Collaboration Tools', icon: Mail }
    ]
  },
  {
    id: 'security-professional',
    title: 'Security & Professional Skills',
    categoryName: 'Security & Soft Skills',
    color: '#5F6650',
    darkColor: '#D4AFB9',
    icon: ShieldCheck,
    skills: [
      { name: 'Basic Cybersecurity & Data Privacy Awareness', icon: Lock },
      { name: 'Technical Documentation', icon: FileText },
      { name: 'Technical Support & Problem-Solving', icon: HelpCircle },
      { name: 'Adaptability', icon: Sparkles },
      { name: 'Attention to Detail & Continuous Learning', icon: GraduationCap }
    ]
  }
];

export default function SkillsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('all');

  const filteredDomains = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return skillDomains
      .filter((domain) => {
        if (selectedDomain === 'all') return true;
        return domain.id === selectedDomain;
      })
      .map((domain) => {
        if (!q) return domain;

        const domainMatches = domain.title.toLowerCase().includes(q);
        const matchingSkills = domain.skills.filter((s) =>
          s.name.toLowerCase().includes(q)
        );

        if (domainMatches) return domain;
        if (matchingSkills.length > 0) {
          return { ...domain, skills: matchingSkills };
        }
        return null;
      })
      .filter(Boolean);
  }, [searchQuery, selectedDomain]);

  return (
    <div className="view-fade py-12 md:py-16 bg-transparent min-h-[calc(100vh-140px)] transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Clean Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#5F6650]/15 dark:bg-[#3D3550] text-[#5F6650] dark:text-[#D4AFB9] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#A96A75] dark:text-[#FF8C42]" />
            <span>Technical Stack</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-[#2E3433] dark:text-white tracking-tight">
            Skills
          </h1>
        </div>

        {/* Filter Controls & Search */}
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-[#5F6650] dark:text-[#D4AFB9] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills (e.g. React, PHP, MySQL, Router, Git)..."
              className="w-full pl-10 pr-10 py-2.5 rounded-2xl bg-white dark:bg-[#1E1A29] border border-[#D5BFAE]/70 dark:border-[#3D3550] text-xs sm:text-sm text-[#2E3433] dark:text-white placeholder-[#5F6650]/60 dark:placeholder-[#D4AFB9]/60 focus:outline-none focus:border-[#A96A75] dark:focus:border-[#FF8C42] shadow-sm transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#5F6650] hover:text-[#2E3433] dark:text-[#D4AFB9] dark:hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedDomain('all')}
              className={`w-full sm:w-auto px-3.5 py-2.5 sm:py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer select-none text-center touch-manipulation ${
                selectedDomain === 'all'
                  ? 'bg-[#A96A75] text-white dark:bg-[#FF8C42] dark:text-[#121018] shadow-sm'
                  : 'bg-white dark:bg-[#1E1A29] text-[#5F6650] dark:text-[#D4AFB9] border border-[#D5BFAE]/60 dark:border-[#3D3550] hover:border-[#A96A75]'
              }`}
            >
              All Skills
            </button>
            {skillDomains.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedDomain(d.id)}
                className={`w-full sm:w-auto px-3.5 py-2.5 sm:py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer select-none text-center touch-manipulation ${
                  selectedDomain === d.id
                    ? 'bg-[#A96A75] text-white dark:bg-[#FF8C42] dark:text-[#121018] shadow-sm'
                    : 'bg-white dark:bg-[#1E1A29] text-[#5F6650] dark:text-[#D4AFB9] border border-[#D5BFAE]/60 dark:border-[#3D3550] hover:border-[#A96A75]'
                }`}
              >
                {d.categoryName}
              </button>
            ))}
          </div>
        </div>

        {/* 7 Domains Clean Cards */}
        <div className="space-y-6">
          {filteredDomains.map((domain) => {
            const DomainIcon = domain.icon;

            return (
              <div
                key={domain.id}
                className="bg-white dark:bg-[#1E1A29] rounded-3xl border border-[#D5BFAE]/70 dark:border-[#3D3550] p-6 sm:p-7 shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Domain Header: Icon + Name */}
                <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-[#D5BFAE]/30 dark:border-[#3D3550]">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-sm shrink-0"
                      style={{ backgroundColor: domain.color }}
                    >
                      <DomainIcon className="w-5 h-5" />
                    </div>
                    <h2 className="text-lg sm:text-xl font-black text-[#2E3433] dark:text-white">
                      {domain.title}
                    </h2>
                  </div>

                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F7F0EB] dark:bg-[#121018] text-[#5F6650] dark:text-[#D4AFB9] border border-[#D5BFAE]/40 dark:border-[#3D3550]">
                    {domain.skills.length} skills
                  </span>
                </div>

                {/* Clean Skills Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {domain.skills.map((skill, idx) => {
                    const SkillIcon = skill.icon;

                    return (
                      <div
                        key={idx}
                        className="group p-3 rounded-2xl bg-[#F7F0EB]/60 dark:bg-[#121018]/70 border border-[#D5BFAE]/40 dark:border-[#3D3550] flex items-center gap-3 hover:bg-white dark:hover:bg-[#1A1624] hover:border-[#A96A75] dark:hover:border-[#FF8C42] hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200 select-none"
                      >
                        {/* Logo or Icon */}
                        {skill.logo ? (
                          <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#1E1A29] p-1.5 border border-[#D5BFAE]/40 dark:border-[#3D3550] flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform duration-200">
                            <img
                              src={skill.logo}
                              alt={skill.name}
                              className="w-full h-full object-contain"
                              loading="lazy"
                            />
                          </div>
                        ) : SkillIcon ? (
                          <div className="w-10 h-10 rounded-xl bg-[#5F6650]/15 dark:bg-[#3D3550] flex items-center justify-center shrink-0 text-[#A96A75] dark:text-[#FF8C42] group-hover:scale-105 transition-transform duration-200">
                            <SkillIcon className="w-5 h-5" />
                          </div>
                        ) : null}

                        {/* Skill Name */}
                        <span className="text-xs sm:text-sm font-bold text-[#2E3433] dark:text-white group-hover:text-[#A96A75] dark:group-hover:text-[#FF8C42] transition-colors leading-snug">
                          {skill.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {filteredDomains.length === 0 && (
            <div className="text-center py-12 bg-white dark:bg-[#1E1A29] rounded-3xl border border-[#D5BFAE]/60 dark:border-[#3D3550] p-8">
              <p className="text-sm font-bold text-[#2E3433] dark:text-white">
                No skills matched your search for "{searchQuery}".
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-3 w-full sm:w-auto py-2.5 sm:py-0 px-4 sm:px-0 rounded-xl sm:rounded-none border border-[#D5BFAE] dark:border-[#3D3550] sm:border-0 text-xs font-bold text-[#A96A75] dark:text-[#FF8C42] hover:underline cursor-pointer touch-manipulation"
              >
                Clear Search Query
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
