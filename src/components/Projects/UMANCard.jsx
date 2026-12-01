import React, { useState } from 'react';
import { ExternalLink, Users, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function UMANCard() {
  const [isFlipping, setIsFlipping] = useState(false);

  const handleFlip = () => {
    setIsFlipping(true);
    setTimeout(() => setIsFlipping(false), 800);
  };

  return (
    <div
      onClick={handleFlip}
      className={`book-flip-card bg-white dark:bg-[#1E1A29] rounded-3xl border-2 border-[#D5BFAE] dark:border-[#3D3550] shadow-xl overflow-hidden ${
        isFlipping ? 'flipping' : ''
      }`}
      title="Click to flip card"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 sm:p-8">

        {/* Left Column: Visual Mockup & Badge */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#2E3433] to-[#121018] text-white min-h-[260px] flex flex-col justify-between border border-white/10 shadow-inner group">
            <div className="relative aspect-video w-full overflow-hidden bg-black/40">
              <img
                src="./assets/images/project-uman.svg"
                alt="UMAN - Research Capstone Project"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
              <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-1.5">
                <span className="px-3 py-1 rounded-full bg-[#A96A75] dark:bg-[#FF8C42] text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                  Featured Capstone
                </span>
                <span className="text-xs font-mono text-[#D5BFAE] dark:text-[#D4AFB9] bg-black/50 px-2 py-0.5 rounded-md backdrop-blur-sm">Live in Production</span>
              </div>
            </div>

            <div className="p-5 space-y-2">
              <div className="text-2xl font-black tracking-tight text-white">UMAN</div>
              <div className="text-xs font-semibold text-[#D5BFAE] dark:text-[#D4AFB9]">
                Quezon City Public Market Management &amp; Stall System
              </div>
              <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#F7F0EB]/80 border-t border-white/10">
                <span className="flex items-center gap-1.5 font-bold text-[#6E8B7A] dark:text-[#4E6E5D]">
                  <ShieldCheck className="w-4 h-4" /> Bestlink Capstone
                </span>
                <span className="font-mono">PHP / MySQL</span>
              </div>
            </div>
          </div>

          <div className="mt-4 p-3 rounded-xl bg-[#F7F0EB] dark:bg-[#121018] border border-[#D5BFAE]/60 dark:border-[#3D3550] flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-[#5F6650] dark:text-[#D4AFB9] font-medium">Production Domain:</span>
            <span className="font-mono font-bold text-[#2E3433] dark:text-white truncate max-w-[200px]">
              uman.infragovservices.com
            </span>
          </div>
        </div>

        {/* Right Column: Roles, Highlights, Stack */}
        <div className="lg:col-span-7 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-[#5F6650]/20 dark:bg-[#3D3550] text-[#5F6650] dark:text-[#D4AFB9] text-xs font-bold flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" /> Group Capstone Project
              </span>
              <span className="px-3 py-1 rounded-full bg-[#A96A75]/20 dark:bg-[#FF8C42]/20 text-[#A96A75] dark:text-[#FF8C42] text-xs font-bold">
                Role: Project Manager &amp; System Developer
              </span>
            </div>

            <h3 className="text-2xl font-black text-[#2E3433] dark:text-white">
              UMAN: Enterprise Market Governance &amp; Stall Collection
            </h3>

            <p className="text-xs sm:text-sm text-[#5F6650] dark:text-[#D4AFB9] leading-relaxed mt-2">
              A comprehensive municipal market management system facilitating vendor stall allocations, daily fee collection logs,
              automated financial reports, and administrative audit trails. Built with secure role-based access for Market Administrators,
              Revenue Collectors, and Registered Vendors.
            </p>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-bold text-[#2E3433] dark:text-white uppercase tracking-wider">
              Key Contributions &amp; Architectural Highlights
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#2E3433]/90 dark:text-[#FDF9F3]/90">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#6E8B7A] shrink-0" />
                <span>Multi-role Auth (Admin / Collector / Vendor)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#6E8B7A] shrink-0" />
                <span>Stall mapping &amp; real-time occupancy status</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#6E8B7A] shrink-0" />
                <span>Transaction auditing &amp; daily collection summaries</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#6E8B7A] shrink-0" />
                <span>Normalized MySQL database schema &amp; backups</span>
              </div>
            </div>
          </div>

          {/* Tech Badges & Live Link */}
          <div className="pt-2 border-t border-[#D5BFAE]/60 dark:border-[#3D3550] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              <span className="px-2.5 py-1 rounded-md bg-[#2E3433] text-white text-[11px] font-bold">PHP 8</span>
              <span className="px-2.5 py-1 rounded-md bg-[#2E3433] text-white text-[11px] font-bold">MySQL</span>
              <span className="px-2.5 py-1 rounded-md bg-[#2E3433] text-white text-[11px] font-bold">Tailwind CSS</span>
              <span className="px-2.5 py-1 rounded-md bg-[#2E3433] text-white text-[11px] font-bold">JavaScript</span>
            </div>

            <a
              href="https://uman.infragovservices.com/home.php"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#A96A75] hover:bg-[#955863] dark:bg-[#FF8C42] dark:hover:bg-[#E87A30] text-white font-bold text-xs shadow-md transition-all cursor-pointer"
            >
              <span>Visit Live System</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

      </div>
    </div>
  );
}
