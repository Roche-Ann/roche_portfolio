import React, { useState } from 'react';
import { MapPin, ExternalLink, Hand, Lock } from 'lucide-react';
import { buildLiveMapEmbedUrl, buildLiveMapExternalUrl } from '../../utils/hobbyService';

/**
 * Reusable interactive Live Map widget for Traveling locations.
 * Prevents scroll-trapping on mobile touch & desktop wheel by letting the user
 * toggle map pan/zoom interaction while keeping page/modal scrolling effortless.
 */
export default function LiveMapEmbed({ location, heightClass = 'h-44 sm:h-56' }) {
  const [mapInteractive, setMapInteractive] = useState(false);
  const embedUrl = buildLiveMapEmbedUrl(location);
  const externalUrl = buildLiveMapExternalUrl(location);

  if (!embedUrl) return null;

  return (
    <div className="rounded-2xl overflow-hidden border border-[#D5BFAE]/70 dark:border-[#3D3550] bg-white dark:bg-[#121018] shadow-sm">
      <div className="px-3 py-2 flex items-center justify-between gap-2 border-b border-[#D5BFAE]/40 dark:border-[#3D3550] bg-[#F7F0EB]/60 dark:bg-[#1E1A29]">
        <div className="flex items-center gap-1.5 min-w-0">
          <MapPin className="w-3.5 h-3.5 text-[#A96A75] dark:text-[#FF8C42] shrink-0" />
          <span className="text-[11px] sm:text-xs font-bold text-[#2E3433] dark:text-white truncate">
            {location}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setMapInteractive((prev) => !prev)}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] sm:text-[11px] font-bold border transition-colors cursor-pointer touch-manipulation ${
              mapInteractive
                ? 'bg-[#A96A75] text-white border-[#A96A75] dark:bg-[#FF8C42] dark:text-[#121018] dark:border-[#FF8C42]'
                : 'bg-white dark:bg-[#121018] text-[#5F6650] dark:text-[#D4AFB9] border-[#D5BFAE]/60 dark:border-[#3D3550]'
            }`}
          >
            {mapInteractive ? (
              <>
                <Lock className="w-3 h-3" />
                <span>Lock Scroll</span>
              </>
            ) : (
              <>
                <Hand className="w-3 h-3" />
                <span>Move Map</span>
              </>
            )}
          </button>

          {externalUrl && (
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#A96A75] dark:text-[#FF8C42] hover:underline shrink-0"
            >
              <span>Open</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>

      <div className="relative">
        <iframe
          title={`Live map for ${location}`}
          src={embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className={`w-full ${heightClass} border-0 block ${
            mapInteractive ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
          allowFullScreen
        />
        {!mapInteractive && (
          <button
            type="button"
            onClick={() => setMapInteractive(true)}
            className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/65 hover:bg-black/80 text-white text-[10px] font-bold backdrop-blur-xs cursor-pointer transition-colors touch-manipulation"
          >
            Tap to move map
          </button>
        )}
      </div>
    </div>
  );
}
