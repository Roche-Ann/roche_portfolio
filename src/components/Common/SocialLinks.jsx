import React from 'react';
import facebookIcon from '../../assets/icons/facebook.png';
import tiktokIcon from '../../assets/icons/tiktok.png';
import githubIcon from '../../assets/icons/github.png';
import instagramIcon from '../../assets/icons/instagram.png';

const SOCIAL_ITEMS = [
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/share/1JJdTTwWNv/',
    icon: facebookIcon,
    title: 'Facebook'
  },
  {
    name: 'TikTok',
    url: 'https://www.tiktok.com/@sheknowsroc',
    icon: tiktokIcon,
    title: 'TikTok - @sheknowsroc'
  },
  {
    name: 'GitHub',
    url: 'https://github.com/',
    icon: githubIcon,
    title: 'GitHub'
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/sheknowsroc?bqrl=eWE3cmNyMzcyeWg3&utm_source=qr',
    icon: instagramIcon,
    title: 'Instagram - @sheknowsroc'
  }
];

export default function SocialLinks({ className = '' }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {SOCIAL_ITEMS.map((item) => (
        <a
          key={item.name}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-white dark:bg-[#1E1A29] border border-[#D5BFAE] dark:border-[#3D3550] shadow-sm hover:shadow-md hover:scale-110 flex items-center justify-center transition-all cursor-pointer p-2.5 sm:p-2 hover:border-[#A96A75] dark:hover:border-[#FF8C42] touch-manipulation"
          title={item.title}
        >
          <img
            src={item.icon}
            alt={item.name}
            className="w-full h-full object-contain social-icon filter brightness-0 dark:invert transition-all"
          />
        </a>
      ))}
    </div>
  );
}
