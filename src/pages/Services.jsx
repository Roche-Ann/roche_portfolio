import React from 'react';
import { Code2, Database, Globe, Wrench, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

const servicesList = [
  {
    id: 'web-dev',
    title: 'Full-Stack Web Development',
    icon: Code2,
    color: '#A96A75',
    darkColor: '#FF8C42',
    description: 'Custom web applications built with modern React.js or HTML5/CSS3/JavaScript frontends, responsive Tailwind/Bootstrap styling, and secure PHP server-side endpoints.',
    features: [
      'Mobile-responsive, accessible UI/UX layouts',
      'Modular React component architecture & state handling',
      'Clean utility styling with Tailwind CSS & Bootstrap',
      'Cross-browser optimization & performance tuning'
    ]
  },
  {
    id: 'api-db',
    title: 'Database & API Architecture',
    icon: Database,
    color: '#5F6650',
    darkColor: '#D4AFB9',
    description: 'Relational database schemas designed with MySQL, normalized tables (3NF), complex SQL joins, and secure RESTful APIs ensuring data integrity.',
    features: [
      'Normalized 3NF MySQL relational database modeling',
      'Secure session authentication & SQL injection prevention',
      'RESTful JSON endpoints for dynamic client data exchange',
      'Data encoding, verification & structured digital documentation'
    ]
  },
  {
    id: 'wordpress',
    title: 'WordPress & CMS Solutions',
    icon: Globe,
    color: '#6E8B7A',
    darkColor: '#4E6E5D',
    description: 'Certified WordPress site creation, custom page builder workflows, responsive layout design, and client-ready dashboard setups for effortless self-management.',
    features: [
      'CloudTech certified WordPress installation & deployment',
      'Custom page layout building and template customization',
      'Hosting DNS setup, security hardening & SSL configuration',
      'Content management & digital asset organization'
    ]
  },
  {
    id: 'it-support',
    title: 'IT Support & Systems Maintenance',
    icon: Wrench,
    color: '#2E3433',
    darkColor: '#3D3550',
    description: 'Practical IT technical support, computer hardware diagnostics, operating system formatting and setup, and local area network configuration.',
    features: [
      'Computer hardware and software troubleshooting',
      'Clean Windows formatting, OS installation & driver setup',
      'Local Area Network (LAN) deployment, Wi-Fi & router setup',
      'Printer and peripheral installation & maintenance'
    ]
  }
];

export default function Services({ onNavigateContact }) {
  return (
    <div className="view-fade py-12 md:py-16 bg-transparent min-h-[calc(100vh-140px)] transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Clean Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#5F6650]/15 dark:bg-[#3D3550] text-[#5F6650] dark:text-[#D4AFB9] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#A96A75] dark:text-[#FF8C42]" />
            <span>Technical Solutions</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#2E3433] dark:text-white tracking-tight">
            Services
          </h1>
        </div>

        {/* Services Grid (Static, No Flip) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {servicesList.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.id}
                className="bg-white dark:bg-[#1E1A29] p-6 sm:p-8 rounded-3xl border border-[#D5BFAE]/70 dark:border-[#3D3550] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  {/* Icon */}
                  <div
                    data-theme-tone={service.color === '#A96A75' ? 'accent' : 'secondary'}
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform duration-200 shrink-0"
                    style={{ backgroundColor: service.color }}
                  >
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Title */}
                  <h2 className="text-xl sm:text-2xl font-black text-[#2E3433] dark:text-white group-hover:text-[#A96A75] dark:group-hover:text-[#FF8C42] transition-colors leading-snug">
                    {service.title}
                  </h2>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-[#5F6650] dark:text-[#D4AFB9] leading-relaxed">
                    {service.description}
                  </p>

                  {/* Feature Checklist */}
                  <div className="space-y-2 pt-2 border-t border-[#D5BFAE]/30 dark:border-[#3D3550]">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-[#2E3433]/85 dark:text-[#FDF9F3]/85">
                        <CheckCircle2 className="w-4 h-4 text-[#6E8B7A] dark:text-[#4E6E5D] shrink-0 mt-0.5" />
                        <span className="leading-tight">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Inquire Action */}
                <div className="mt-6 pt-4 border-t border-[#D5BFAE]/40 dark:border-[#3D3550] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <span className="text-xs text-[#5F6650] dark:text-[#D4AFB9] font-medium text-center sm:text-left">
                    Ready to build?
                  </span>
                  <button
                    type="button"
                    onClick={onNavigateContact}
                    className="w-full sm:w-auto justify-center py-3 sm:py-0 px-4 sm:px-0 rounded-xl sm:rounded-none border border-[#D5BFAE] dark:border-[#3D3550] sm:border-0 bg-[#F7F0EB]/60 dark:bg-[#121018] sm:bg-transparent text-xs font-bold text-[#A96A75] dark:text-[#FF8C42] hover:underline inline-flex items-center gap-1.5 cursor-pointer group-hover:translate-x-0.5 transition-transform touch-manipulation"
                  >
                    <span>Inquire About This Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
