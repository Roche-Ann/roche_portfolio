import React, { useState } from 'react';
import { ExternalLink, CheckCircle } from 'lucide-react';

export default function ProjectCard({ project }) {
  const [isFlipping, setIsFlipping] = useState(false);

  const handleFlip = () => {
    setIsFlipping(true);
    setTimeout(() => setIsFlipping(false), 800);
  };

  return (
    <div
      onClick={handleFlip}
      className={`book-flip-card bg-white dark:bg-[#1E1A29] rounded-2xl border border-[#D5BFAE] dark:border-[#3D3550] shadow-sm p-6 flex flex-col justify-between group overflow-hidden ${
        isFlipping ? 'flipping' : ''
      }`}
      title="Click to flip card"
    >
      <div className="space-y-3">
        {project.image && (
          <div className="relative aspect-video rounded-xl bg-[#2E3433] dark:bg-[#121018] overflow-hidden border border-[#D5BFAE]/30 dark:border-[#3D3550] mb-3">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 select-none"
              loading="lazy"
            />
          </div>
        )}

        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#5F6650]/15 dark:bg-[#3D3550] text-[#5F6650] dark:text-[#D4AFB9]">
            {project.category}
          </span>
          <span className="text-[11px] font-mono text-[#A96A75] dark:text-[#FF8C42] font-semibold">
            {project.status}
          </span>
        </div>

        <h3 className="text-xl font-bold text-[#2E3433] dark:text-white group-hover:text-[#A96A75] dark:group-hover:text-[#FF8C42] transition-colors">
          {project.title}
        </h3>

        <p className="text-xs sm:text-sm text-[#5F6650] dark:text-[#D4AFB9] leading-relaxed">
          {project.description}
        </p>

        <div className="space-y-1.5 pt-2">
          {project.highlights.map((h, i) => (
            <div key={i} className="flex items-center gap-1.5 text-xs text-[#2E3433]/80 dark:text-[#FDF9F3]/80">
              <CheckCircle className="w-3.5 h-3.5 text-[#6E8B7A] shrink-0" />
              <span>{h}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-[#D5BFAE]/40 dark:border-[#3D3550] flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {project.tags.map((t, i) => (
            <span
              key={i}
              className="px-2 py-0.5 rounded bg-[#F7F0EB] dark:bg-[#121018] text-[#2E3433] dark:text-[#D4AFB9] text-[10px] font-medium border border-[#D5BFAE]/50 dark:border-[#3D3550]"
            >
              {t}
            </span>
          ))}
        </div>

        {project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-xs font-bold text-[#A96A75] dark:text-[#FF8C42] hover:underline inline-flex items-center gap-1"
          >
            <span>Live Demo</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : (
          <span className="text-[11px] text-[#5F6650] dark:text-[#D4AFB9]/70 font-mono">
            {project.role || "Full-Stack"}
          </span>
        )}
      </div>
    </div>
  );
}
