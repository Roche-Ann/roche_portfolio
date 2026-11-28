import React, { useState } from 'react';
import { Dumbbell, BookOpen, Mountain, Plane, Heart } from 'lucide-react';

export default function HobbiesPage() {
  const [flippedHobby, setFlippedHobby] = useState(null);

  const hobbies = [
    {
      id: 'gym',
      title: 'Gym & Fitness',
      tag: 'Discipline & Energy',
      color: '#A96A75',
      darkColor: '#FF8C42',
      icon: <Dumbbell className="w-5 h-5 text-white" />,
      desc: 'Building strength, physical endurance, and a structured daily routine that keeps focus sharp and energy high through long development hours.',
    },
    {
      id: 'reading',
      title: 'Reading',
      tag: 'Continuous Learning',
      color: '#5F6650',
      darkColor: '#D4AFB9',
      icon: <BookOpen className="w-5 h-5 text-white" />,
      desc: 'Exploring non-fiction, personal development, tech architecture, and thought-provoking literature to constantly expand perspectives.',
    },
    {
      id: 'hiking',
      title: 'Hiking & Outdoors',
      tag: 'Nature & Exploration',
      color: '#6E8B7A',
      darkColor: '#4E6E5D',
      icon: <Mountain className="w-5 h-5 text-white" />,
      desc: 'Conquering mountain trails, taking in panoramic summit views, and unplugging in open nature for mental reset and physical adventure.',
    },
    {
      id: 'traveling',
      title: 'Traveling',
      tag: 'Wanderlust & Culture',
      color: '#2E3433',
      darkColor: '#3D3550',
      icon: <Plane className="w-5 h-5 text-white" />,
      desc: 'Experiencing diverse local cultures, exploring vibrant new cities, and discovering fresh creative viewpoints across different destinations.',
    },
  ];

  return (
    <div className="view-fade py-12 md:py-20 bg-[#F7F0EB] dark:bg-[#121018] min-h-[calc(100vh-140px)] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#A96A75]/15 dark:bg-[#FF8C42]/20 text-[#A96A75] dark:text-[#FF8C42] text-xs font-bold uppercase tracking-wider">
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>Beyond the Screen • Lifestyle &amp; Passions</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#2E3433] dark:text-white">
            Hobbies &amp; Personal Interests
          </h1>
          <p className="text-sm sm:text-base text-[#5F6650] dark:text-[#D4AFB9]">
            How I stay energized, disciplined, inspired, and creatively balanced outside of code.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {hobbies.map((h) => {
            const isFlipped = flippedHobby === h.id;
            return (
              <div
                key={h.id}
                onClick={() => setFlippedHobby(isFlipped ? null : h.id)}
                className={`book-flip-card bg-white dark:bg-[#1E1A29] p-6 rounded-2xl border border-[#D5BFAE] dark:border-[#3D3550] shadow-sm hover:shadow-md transition-all space-y-3 cursor-pointer select-none text-left ${
                  isFlipped ? 'flipping' : ''
                }`}
                title="Click to interact / flip"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-sm transition-transform hover:scale-105"
                  style={{ backgroundColor: h.color }}
                >
                  {h.icon}
                </div>

                <div>
                  <h3 className="font-bold text-lg text-[#2E3433] dark:text-white">
                    {h.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#A96A75] dark:text-[#FF8C42] mt-0.5">
                    {h.tag}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-[#2E3433]/80 dark:text-[#FDF9F3]/80 leading-relaxed">
                  {h.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
