import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import ContactForm from '../components/Contact/ContactForm';
import SocialLinks from '../components/Common/SocialLinks';

export default function Contact() {
  return (
    <div className="view-fade py-12 md:py-20 bg-[#F7F0EB] dark:bg-[#121018] min-h-[calc(100vh-140px)] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#A96A75] dark:text-[#FF8C42]">
            Get In Touch
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-[#2E3433] dark:text-white">
            Let's Build Something Together
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: contact me here & Socials (5 cols) */}
          <div className="lg:col-span-5 bg-white dark:bg-[#1E1A29] p-6 sm:p-8 rounded-3xl border border-[#D5BFAE] dark:border-[#3D3550] shadow-sm space-y-6">
            <h2 className="text-lg font-black text-[#2E3433] dark:text-white">
              contact me here
            </h2>

            <div className="space-y-4">
              {/* Email */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#A96A75] dark:bg-[#FF8C42] text-white flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-[#5F6650] dark:text-[#D4AFB9] uppercase">Email</div>
                  <a href="mailto:roche.mapait@gmail.com" className="text-xs sm:text-sm font-bold text-[#2E3433] dark:text-white hover:underline">
                    roche.mapait@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#6E8B7A] dark:bg-[#4E6E5D] text-white flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-[#5F6650] dark:text-[#D4AFB9] uppercase">Phone</div>
                  <a href="tel:+639346264296" className="text-xs sm:text-sm font-bold text-[#2E3433] dark:text-white hover:underline">
                    +63 934 6264 296
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#5F6650] dark:bg-[#3D3550] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-[#5F6650] dark:text-[#D4AFB9] uppercase">Location</div>
                  <div className="text-xs sm:text-sm font-bold text-[#2E3433] dark:text-white">
                    Quezon City, Metro Manila, Philippines
                  </div>
                </div>
              </div>
            </div>

            {/* Social Profiles */}
            <div className="pt-2 border-t border-[#D5BFAE]/50 dark:border-[#3D3550]">
              <div className="text-xs font-bold text-[#5F6650] dark:text-[#D4AFB9] mb-3 uppercase tracking-wider">
                Social Profiles
              </div>
              <SocialLinks />
            </div>

          </div>

          {/* Right Column: Send a Message Form (7 cols) */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

        </div>

      </div>
    </div>
  );
}
