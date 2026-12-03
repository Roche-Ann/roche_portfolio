import React from 'react';
import { Plus, Trash2, Camera, MapPin } from 'lucide-react';

export const CATEGORY_BADGE_STYLES = {
  Cooking: 'bg-[#A96A75]/15 text-[#A96A75] dark:bg-[#FF8C42]/20 dark:text-[#FF8C42]',
  Traveling: 'bg-[#2E3433]/10 text-[#2E3433] dark:bg-[#3D3550] dark:text-[#FDF9F3]',
  Gym: 'bg-[#6E8B7A]/15 text-[#5F6650] dark:bg-[#4E6E5D]/30 dark:text-[#D4AFB9]',
  Hiking: 'bg-[#6E8B7A]/15 text-[#6E8B7A] dark:bg-[#4E6E5D]/25 dark:text-[#D4AFB9]',
};

/**
 * Shared 3-col desktop / 2-col phone Hobby Photo Gallery Grid.
 * Viewers: read-only cards (title, category, date + time, short description, bottom photo).
 * Admin (hidden): "+" card at start and Delete button on each card.
 */
export default function HobbyPhotoGrid({
  items,
  isAdmin,
  loading = false,
  emptyLabel = 'No hobby photos added yet.',
  onOpenAdd,
  onDelete,
  onPreview,
}) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-6">
        {/* Hidden Admin "+" Card at the start */}
        {isAdmin && (
          <button
            type="button"
            onClick={onOpenAdd}
            className="min-w-0 rounded-2xl border-2 border-dashed border-[#A96A75]/60 dark:border-[#FF8C42]/60 bg-white/70 dark:bg-[#1E1A29]/70 hover:bg-white dark:hover:bg-[#1E1A29] shadow-sm hover:shadow-md p-3 sm:p-4 flex flex-col items-center justify-center gap-2 text-center transition-all cursor-pointer min-h-[200px] sm:min-h-[260px] touch-manipulation"
            aria-label="Add Hobby Photo"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#A96A75]/15 dark:bg-[#FF8C42]/15 text-[#A96A75] dark:text-[#FF8C42] flex items-center justify-center">
              <Plus className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <span className="text-xs sm:text-sm font-bold text-[#2E3433] dark:text-white">
              Add Photo
            </span>
            <span className="text-[10px] sm:text-xs text-[#5F6650] dark:text-[#D4AFB9]">
              Admin Only
            </span>
          </button>
        )}

        {items.map((item) => {
          const badgeClass =
            CATEGORY_BADGE_STYLES[item.category] || CATEGORY_BADGE_STYLES.Cooking;
          return (
            <article
              key={item.id}
              onClick={() => onPreview && onPreview(item)}
              className="relative min-w-0 overflow-hidden bg-white dark:bg-[#1E1A29] rounded-2xl border border-[#D5BFAE]/70 dark:border-[#3D3550] shadow-md hover:shadow-lg transition-all p-2.5 sm:p-4 flex flex-col justify-between cursor-pointer group"
            >
              {/* Top Text Section */}
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-start justify-between gap-1.5">
                  <span
                    className={`inline-block text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full ${badgeClass}`}
                  >
                    {item.category}
                  </span>

                  {/* Delete Button (Admin ONLY — hidden for viewers) */}
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={(e) => onDelete && onDelete(e, item)}
                      className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 transition-colors cursor-pointer shrink-0 touch-manipulation"
                      title="Delete photo (Admin only)"
                      aria-label={`Delete ${item.title}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <h3 className="font-bold text-xs sm:text-base text-[#2E3433] dark:text-white leading-snug break-words line-clamp-2">
                  {item.title}
                </h3>

                <p className="text-[10px] sm:text-[11px] text-[#5F6650]/85 dark:text-[#D4AFB9]/85 font-space-mono leading-tight break-words">
                  {item.date}
                </p>

                {item.location && (
                  <p className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-[#A96A75] dark:text-[#FF8C42] max-w-full truncate">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </p>
                )}

                {item.description && (
                  <p className="text-[11px] sm:text-xs text-[#2E3433]/80 dark:text-[#FDF9F3]/80 leading-relaxed break-words line-clamp-3">
                    {item.description}
                  </p>
                )}
              </div>

              {/* Clean Photo Area on Bottom (Rounded Corners) */}
              <div className="mt-3 rounded-xl overflow-hidden aspect-[4/3] w-full bg-[#F7F0EB] dark:bg-[#121018] shrink-0">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 select-none"
                />
              </div>
            </article>
          );
        })}
      </div>

      {/* Clean Empty State for Viewers */}
      {!loading && items.length === 0 && !isAdmin && (
        <div className="text-center py-10 px-4 rounded-2xl bg-white/70 dark:bg-[#1E1A29]/70 border border-[#D5BFAE]/60 dark:border-[#3D3550] shadow-sm max-w-md mx-auto space-y-2">
          <Camera className="w-7 h-7 mx-auto text-[#A96A75] dark:text-[#FF8C42] opacity-80" />
          <p className="text-xs sm:text-sm font-bold text-[#2E3433] dark:text-white">
            {emptyLabel}
          </p>
          <p className="text-[11px] text-[#5F6650] dark:text-[#D4AFB9]">
            Check back soon for new moments.
          </p>
        </div>
      )}
    </div>
  );
}
