import React from 'react';
import TestimonialsComponent from '../components/Testimonials/Testimonials';

export default function Testimonials() {
  return (
    <div className="view-fade py-12 md:py-20 bg-[#F7F0EB] dark:bg-[#121018] min-h-[calc(100vh-140px)] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TestimonialsComponent />
      </div>
    </div>
  );
}
