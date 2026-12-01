import React, { useState } from 'react';
import { Award, CheckCircle2, Calendar, BookOpen, Sparkles, MapPin, ShieldCheck, X, ExternalLink } from 'lucide-react';
import cloudtechImg from '../assets/cloudtech-certificate.webp';
import bitzImg from '../assets/bitz-certificate.webp';
import simpImg from '../assets/simp-certificate.webp';

const certificates = [
  {
    id: 'simp-2026',
    title: 'Digital Transformation in Information Management Associate Course',
    type: 'Official Certificate of Completion',
    issuer: 'Singapore Institute of Multidisciplinary Professions',
    date: 'July 24 – September 25, 2026 (Issued: October 2, 2026)',
    credentialNo: 'SIMP-VIP-DTIMA-202601530 • ACRA Reg. No. 202700791R',
    image: simpImg,
    alt: 'Singapore Institute Certificate - Digital Transformation in Information Management',
    description: 'Awarded to Roche Ann P. Mapait for successfully completing the associate course curriculum covering digital transformation frameworks, enterprise information architecture, and structured data management workflows.',
    competencies: [
      'Digital Transformation & Information Systems',
      'Enterprise Information Architecture',
      'Data Governance, Integrity & Workflow Optimization',
      'Digital Modernization & Strategic Management',
    ]
  },
  {
    id: 'cloudtech',
    title: 'WordPress Web Development for Beginners & Online Businesses',
    type: 'Official Certificate of Completion',
    issuer: 'CloudTech Online Tutorial Services',
    date: 'October 19, 2025',
    image: cloudtechImg,
    alt: 'CloudTech Certificate - WordPress Web Development',
    description: 'Comprehensive training covering full-cycle CMS development, secure database connections, custom template styling, and scalable hosting deployment.',
    competencies: [
      'WordPress Architecture & CMS Fundamentals',
      'Custom Theme & Page Building with Elementor',
      'Relational MySQL Database Configuration',
      'Domain DNS, Web Hosting & Deployment',
      'E-Commerce & Online Business Integration',
      'Web Security, SSL & Performance Optimization',
    ]
  },
  {
    id: 'bitz-2023',
    title: 'BITZ 2023 Session 1: Accelerating Digital Transformation thru Education',
    type: 'Official Certificate of Participation',
    issuer: 'Bestlink College of the Philippines in cooperation with SiriStar Travel & Tours & Vista Venice Resorts',
    date: 'April 13–15, 2023',
    location: 'Vista Venice Resort, Morong, Bataan, Philippines',
    image: bitzImg,
    alt: 'BITZ 2023 Certificate - Accelerating Digital Transformation thru Education',
    description: 'Active participation during the conduct of a three-day off-campus "STAY & LEARN" educational experience and seminar-workshop on Accelerating Digital Transformation thru Education.',
    competencies: [
      'Digital Transformation in Education',
      'Three-Day Off-Campus "Stay & Learn" Experience',
      'Educational Technology & Modern Paradigms',
      'Seminar-Workshop Engagement & Collaboration',
    ]
  }
];

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <div className="view-fade py-12 md:py-16 bg-transparent min-h-[calc(100vh-140px)] transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#5F6650]/15 dark:bg-[#3D3550] text-[#5F6650] dark:text-[#D4AFB9] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#A96A75] dark:text-[#FF8C42]" />
            <span>Verified Credentials &amp; Training</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#2E3433] dark:text-white tracking-tight">
            Certifications
          </h1>
        </div>

        {/* Certificates List */}
        <div className="space-y-8">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="bg-white dark:bg-[#1E1A29] rounded-3xl border border-[#D5BFAE]/70 dark:border-[#3D3550] p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">

                {/* Left Column: Certificate Graphic */}
                <div className="md:col-span-5 flex flex-col items-center">
                  <div
                    onClick={() => setSelectedCert(cert)}
                    className="relative group cursor-pointer overflow-hidden rounded-2xl border border-[#D5BFAE]/60 dark:border-[#3D3550] shadow-sm hover:shadow-md transition-all w-full max-w-sm flex items-center justify-center bg-[#F7F0EB]/50 dark:bg-[#121018]/50 p-2"
                    title="Click to expand certificate"
                  >
                    <img
                      src={cert.image}
                      alt={cert.alt}
                      className="w-full max-h-72 object-contain rounded-xl group-hover:scale-102 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold gap-1.5 rounded-2xl">
                      <ExternalLink className="w-4 h-4" />
                      <span>Click to Expand</span>
                    </div>
                  </div>

                  {/* Verified Badge */}
                  <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-[#6E8B7A] dark:text-[#4E6E5D]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Verified</span>
                  </div>
                </div>

                {/* Right Column: Certificate Details */}
                <div className="md:col-span-7 space-y-4 text-left">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6E8B7A]/15 dark:bg-[#4E6E5D]/30 text-[#6E8B7A] dark:text-[#4E6E5D] text-xs font-bold">
                    <Award className="w-3.5 h-3.5" />
                    <span>{cert.type}</span>
                  </div>

                  <div>
                    <h2 className="text-lg sm:text-xl font-black text-[#2E3433] dark:text-white leading-snug">
                      {cert.title}
                    </h2>
                    <div className="text-xs sm:text-sm font-bold text-[#A96A75] dark:text-[#FF8C42] mt-1">
                      {cert.issuer}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[#5F6650] dark:text-[#D4AFB9]">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#A96A75] dark:text-[#FF8C42]" />
                      <span>{cert.date}</span>
                    </div>
                    {cert.location && (
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#A96A75] dark:text-[#FF8C42]" />
                        <span>{cert.location}</span>
                      </div>
                    )}
                    {cert.credentialNo && (
                      <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#5F6650] dark:text-[#D4AFB9]">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#6E8B7A] dark:text-[#4E6E5D]" />
                        <span>{cert.credentialNo}</span>
                      </div>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-[#2E3433]/80 dark:text-[#FDF9F3]/80 leading-relaxed">
                    {cert.description}
                  </p>

                  {/* Key Competencies */}
                  <div className="space-y-2 pt-1">
                    <div className="text-[11px] font-bold text-[#2E3433] dark:text-white uppercase tracking-wider">
                      Core Competencies Verified:
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {cert.competencies.map((skill, idx) => (
                        <div key={idx} className="flex items-start gap-1.5 text-xs text-[#5F6650] dark:text-[#D4AFB9]">
                          <CheckCircle2 className="w-3 h-3 text-[#6E8B7A] dark:text-[#4E6E5D] shrink-0 mt-0.5" />
                          <span className="leading-tight">{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Preview Action */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 sm:py-2 rounded-xl bg-white dark:bg-[#121018] text-[#2E3433] dark:text-white border border-[#D5BFAE] dark:border-[#3D3550] hover:border-[#A96A75] dark:hover:border-[#FF8C42] font-bold text-xs shadow-xs hover:shadow-sm transition-all cursor-pointer touch-manipulation"
                    >
                      <BookOpen className="w-4 h-4 text-[#5F6650] dark:text-[#D4AFB9]" />
                      <span>Quick Preview</span>
                    </button>
                  </div>

                </div>

              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <div
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white dark:bg-[#1E1A29] rounded-3xl p-5 sm:p-6 shadow-2xl overflow-hidden cursor-default space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#D5BFAE]/40 dark:border-[#3D3550]">
              <div className="font-bold text-sm sm:text-base text-[#2E3433] dark:text-white pr-4 truncate">
                {selectedCert.title}
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="p-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-[#121018] text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex justify-center p-2 bg-[#F7F0EB]/60 dark:bg-[#121018]/60 rounded-2xl max-h-[75vh] overflow-auto">
              <img
                src={selectedCert.image}
                alt={selectedCert.alt}
                className="max-h-[70vh] w-auto object-contain rounded-xl shadow-md"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1 text-xs text-[#5F6650] dark:text-[#D4AFB9]">
              <span className="truncate pr-4 text-center sm:text-left">{selectedCert.issuer}</span>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="w-full sm:w-auto px-4 py-2.5 sm:py-1.5 rounded-xl bg-[#2E3433] hover:bg-[#3D4544] dark:bg-[#3D3550] dark:hover:bg-[#4E4366] text-white font-bold cursor-pointer transition-colors shrink-0 touch-manipulation text-center"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
