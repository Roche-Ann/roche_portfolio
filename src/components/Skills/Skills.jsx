import React, { useState } from 'react';
import htmlLogo from '../../assets/skills-logos/html.webp';
import cssLogo from '../../assets/skills-logos/css.webp';
import jsLogo from '../../assets/skills-logos/javascript.webp';
import reactLogo from '../../assets/skills-logos/react.js.webp';
import phpLogo from '../../assets/skills-logos/php.webp';
import mysqlLogo from '../../assets/skills-logos/mysql.webp';
import phpmyadminLogo from '../../assets/skills-logos/phymyadmin.webp';
import xamppLogo from '../../assets/skills-logos/xampp.webp';
import gitLogo from '../../assets/skills-logos/git.webp';
import githubLogo from '../../assets/skills-logos/github.webp';
import figmaLogo from '../../assets/skills-logos/figma.webp';
import wordLogo from '../../assets/skills-logos/word.webp';
import excelLogo from '../../assets/skills-logos/excel.webp';

const skillsList = [
  { id: 'html', name: 'HTML5', logo: htmlLogo, category: 'Frontend', group: 'frontend' },
  { id: 'css', name: 'CSS3', logo: cssLogo, category: 'Frontend', group: 'frontend' },
  { id: 'js', name: 'JavaScript', logo: jsLogo, category: 'Frontend', group: 'frontend' },
  { id: 'react', name: 'React.js', logo: reactLogo, category: 'Frontend', group: 'frontend' },
  { id: 'php', name: 'PHP', logo: phpLogo, category: 'Backend', group: 'backend' },
  { id: 'mysql', name: 'MySQL', logo: mysqlLogo, category: 'Database', group: 'backend' },
  { id: 'phpmyadmin', name: 'phpMyAdmin', logo: phpmyadminLogo, category: 'Database', group: 'backend' },
  { id: 'xampp', name: 'XAMPP', logo: xamppLogo, category: 'Local Server', group: 'backend' },
  { id: 'git', name: 'Git', logo: gitLogo, category: 'Version Control', group: 'tools' },
  { id: 'github', name: 'GitHub', logo: githubLogo, category: 'Repository', group: 'tools' },
  { id: 'figma', name: 'Figma', logo: figmaLogo, category: 'UI/UX Design', group: 'tools' },
  { id: 'word', name: 'Microsoft Word', logo: wordLogo, category: 'Productivity', group: 'office' },
  { id: 'excel', name: 'Microsoft Excel', logo: excelLogo, category: 'Data Analysis', group: 'office' },
];

const categoryTabs = [
  { id: 'all', label: 'All Stack', count: 13 },
  { id: 'frontend', label: 'Frontend', count: 4 },
  { id: 'backend', label: 'Backend & DB', count: 4 },
  { id: 'tools', label: 'Tools & Design', count: 3 },
  { id: 'office', label: 'Productivity', count: 2 },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredSkills = activeTab === 'all'
    ? skillsList
    : skillsList.filter((s) => s.group === activeTab);

  return (
    <div className="space-y-6">
      {/* Category Filter Pills */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center sm:justify-start gap-2">
        {categoryTabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`w-full sm:w-auto px-3.5 py-2.5 sm:py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 select-none touch-manipulation ${
                isActive
                  ? 'bg-[#A96A75] text-white dark:bg-[#FF8C42] dark:text-[#121018] shadow-sm'
                  : 'bg-white dark:bg-[#1E1A29] text-[#5F6650] dark:text-[#D4AFB9] border border-[#D5BFAE]/60 dark:border-[#3D3550] hover:border-[#A96A75] dark:hover:border-[#FF8C42]'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isActive
                    ? 'bg-white/20 text-white dark:bg-black/20 dark:text-[#121018]'
                    : 'bg-[#F7F0EB] dark:bg-[#121018] text-[#5F6650] dark:text-[#D4AFB9]'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid of Skill Cards: Only the 13 logos from skills logo folder */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 gap-3.5 sm:gap-4">
        {filteredSkills.map((skill) => (
          <div
            key={skill.id}
            className="group relative bg-white dark:bg-[#1E1A29] rounded-2xl border border-[#D5BFAE]/60 dark:border-[#3D3550] p-4 flex flex-col items-center justify-between text-center shadow-sm hover:shadow-md hover:border-[#A96A75] dark:hover:border-[#FF8C42] hover:-translate-y-1 transition-all duration-300 select-none cursor-default"
          >
            {/* Top Category Tag */}
            <span className="self-end text-[9px] font-bold px-2 py-0.5 rounded-full bg-[#F7F0EB] dark:bg-[#121018] text-[#5F6650] dark:text-[#D4AFB9] border border-[#D5BFAE]/40 dark:border-[#3D3550]">
              {skill.category}
            </span>

            {/* Logo Container */}
            <div className="w-14 h-14 sm:w-16 sm:h-16 my-2 flex items-center justify-center p-1.5 rounded-xl bg-[#F7F0EB]/60 dark:bg-[#121018]/60 group-hover:bg-[#F7F0EB] dark:group-hover:bg-[#181522] transition-colors">
              <img
                src={skill.logo}
                alt={skill.name}
                width={64}
                height={64}
                decoding="async"
                className="max-w-full max-h-full object-contain filter drop-shadow-sm group-hover:scale-110 transition-transform duration-300"
                loading="lazy"
              />
            </div>

            {/* Skill Name */}
            <h3 className="text-xs sm:text-sm font-bold text-[#2E3433] dark:text-white group-hover:text-[#A96A75] dark:group-hover:text-[#FF8C42] transition-colors tracking-tight text-center w-full truncate mt-1">
              {skill.name}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}
