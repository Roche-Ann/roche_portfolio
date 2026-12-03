import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import { buildLiveMapEmbedUrl, buildLiveMapExternalUrl } from '../../utils/hobbyService';

/**
 * Reusable interactive Live Map widget for Traveling locations.
 */
export default function LiveMapEmbed({ location, heightClass = 'h-48 sm:h-56' }) {
  const embedUrl = buildLiveMapEmbedUrl(location);
  const externalUrl = buildLiveMapExternalUrl(location);

  if (!embedUrl) return null;

  return (
    <div className="rounded-2xl overflow-hidden border border-[#D5BFAE]/70 dark:border-[#3D3550] bg-white dark:bg-[#121018] shadow-sm">
      <div className="px-3.5 py-2 flex items-center justify-between gap-2 border-b border-[#D5BFAE]/40 dark:border-[#3D3550] bg-[#F7F0EB]/60 dark:bg-[#1E1A29]">
        <div className="flex items-center gap-1.5 min-w-0">
          <MapPin className="w-3.5 h-3.5 text-[#A96A75] dark:text-[#FF8C42] shrink-0" />
          <span className="text-[11px] sm:text-xs font-bold text-[#2E3433] dark:text-white truncate">
            {location}
          </span>
        </div>
        {externalUrl && (
          <a
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#A96A75] dark:text-[#FF8C42] hover:underline shrink-0"
          >
            <span>Open Map</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>
      <iframe
        title={`Live map for ${location}`}
        src={embedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className={`w-full ${heightClass} border-0 block`}
        allowFullScreen
      />
    </div>
  );
}
