import React from 'react';
import { X, Mail, Phone, MapPin } from 'lucide-react';
import ContactForm from './ContactForm';

export default function ContactPopup({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#2E3433]/90 dark:bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="modal-enter relative bg-white dark:bg-[#1E1A29] rounded-3xl max-w-2xl w-full shadow-2xl border-2 border-[#D5BFAE] dark:border-[#3D3550] overflow-hidden my-6 p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#D5BFAE]/60 dark:border-[#3D3550] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#A96A75] dark:bg-[#FF8C42] flex items-center justify-center text-white shadow-sm">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-xl text-[#2E3433] dark:text-white">
                Quick Contact: Roche-Ann
              </h3>
              <p className="text-xs text-[#5F6650] dark:text-[#D4AFB9]">
                Full-Stack Web Developer &amp; BS IT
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

        {/* Contact info grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3 rounded-xl bg-[#F7F0EB] dark:bg-[#121018] border border-[#D5BFAE]/40 dark:border-[#3D3550]">
            <div className="text-[10px] font-bold text-[#5F6650] dark:text-[#D4AFB9] uppercase">Direct Email</div>
            <a href="mailto:roche.mapait@gmail.com" className="text-xs font-bold text-[#2E3433] dark:text-white hover:underline truncate block">
              roche.mapait@gmail.com
            </a>
          </div>
          <div className="p-3 rounded-xl bg-[#F7F0EB] dark:bg-[#121018] border border-[#D5BFAE]/40 dark:border-[#3D3550]">
            <div className="text-[10px] font-bold text-[#5F6650] dark:text-[#D4AFB9] uppercase">Phone / Mobile</div>
            <a href="tel:+639346264296" className="text-xs font-bold text-[#2E3433] dark:text-white hover:underline block">
              +63 934 6264 296
            </a>
          </div>
          <div className="p-3 rounded-xl bg-[#F7F0EB] dark:bg-[#121018] border border-[#D5BFAE]/40 dark:border-[#3D3550]">
            <div className="text-[10px] font-bold text-[#5F6650] dark:text-[#D4AFB9] uppercase">Location</div>
            <div className="text-xs font-bold text-[#2E3433] dark:text-white">
              Philippines (GMT+8)
            </div>
          </div>
        </div>

        {/* Quick Contact Form */}
        <ContactForm />

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-3 sm:py-2.5 rounded-xl bg-[#2E3433] dark:bg-[#3D3550] hover:bg-[#3D4544] text-white text-xs font-bold transition-colors cursor-pointer touch-manipulation"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
}
