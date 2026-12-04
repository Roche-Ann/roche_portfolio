import React from 'react';
import { X, CheckCircle2 } from 'lucide-react';

export default function SkillsPopup({ skill, onClose }) {
  if (!skill) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#2E3433]/80 dark:bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="modal-enter relative bg-white dark:bg-[#1E1A29] rounded-3xl max-w-lg w-full shadow-2xl border-2 border-[#D5BFAE] dark:border-[#3D3550] overflow-hidden my-6 p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#D5BFAE]/60 dark:border-[#3D3550] pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div
              data-theme-tone={skill.color === '#A96A75' ? 'accent' : 'secondary'}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
              style={{ backgroundColor: skill.color }}
            >
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg sm:text-xl text-[#2E3433] dark:text-white">
                {skill.title}
              </h3>
              <p className="text-xs text-[#5F6650] dark:text-[#D4AFB9]">
                Proficiency Level: {skill.proficiency}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#5F6650] dark:text-[#D4AFB9] hover:bg-[#F7F0EB] dark:hover:bg-[#121018] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs sm:text-sm text-[#2E3433]/90 dark:text-[#FDF9F3]/90 mb-5 leading-relaxed">
          {skill.description}
        </p>

        <div className="space-y-3">
          <div className="text-xs font-bold text-[#5F6650] dark:text-[#D4AFB9] uppercase tracking-wider">
            Key Competencies &amp; Strengths
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {skill.items.map((item, idx) => (
              <div
                key={idx}
                className="p-2.5 rounded-xl bg-[#F7F0EB] dark:bg-[#121018] border border-[#D5BFAE]/40 dark:border-[#3D3550] flex items-center justify-between"
              >
                <div>
                  <div className="text-xs font-bold text-[#2E3433] dark:text-white">
                    {item.name}
                  </div>
                  <div className="text-[10px] text-[#5F6650] dark:text-[#D4AFB9]">
                    {item.type}
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-[#A96A75] dark:text-[#FF8C42]">
                  {item.level}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-[#D5BFAE]/60 dark:border-[#3D3550] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-3 sm:py-2 rounded-xl bg-[#2E3433] dark:bg-[#3D3550] hover:bg-[#3D4544] text-white text-xs font-bold transition-colors cursor-pointer touch-manipulation"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
