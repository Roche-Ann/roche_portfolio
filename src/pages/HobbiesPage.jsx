import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Dumbbell,
  UtensilsCrossed,
  Mountain,
  Plane,
  Heart,
  X,
  MapPin,
} from 'lucide-react';
import HobbyAddForm from '../components/Hobbies/HobbyAddForm';
import HobbyPhotoGrid, { CATEGORY_BADGE_STYLES } from '../components/Hobbies/HobbyPhotoGrid';
import LiveMapEmbed from '../components/Hobbies/LiveMapEmbed';
import {
  HOBBY_CATEGORIES,
  fetchHobbiesGallery,
  deleteHobbyPost,
} from '../utils/hobbyService';

export default function HobbiesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeHobbyModal, setActiveHobbyModal] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [addInitialCategory, setAddInitialCategory] = useState('Cooking');
  const [previewItem, setPreviewItem] = useState(null);
  const [activeMapLocation, setActiveMapLocation] = useState('');

  const hobbies = [
    {
      id: 'gym',
      category: 'Gym',
      title: 'Gym & Fitness',
      tag: 'Discipline & Energy',
      color: '#A96A75',
      icon: <Dumbbell className="w-5 h-5 text-white" />,
      desc: 'Building strength, physical endurance, and a structured daily routine that keeps focus sharp and energy high through long development hours.',
    },
    {
      id: 'cooking',
      category: 'Cooking',
      title: 'Cooking',
      tag: 'Home Kitchen & Recipes',
      color: '#5F6650',
      icon: <UtensilsCrossed className="w-5 h-5 text-white" />,
      desc: 'Preparing comforting home-cooked dishes, experimenting with Filipino classics, and enjoying creative time away from the keyboard.',
    },
    {
      id: 'hiking',
      category: 'Hiking',
      title: 'Hiking & Outdoors',
      tag: 'Nature & Exploration',
      color: '#6E8B7A',
      icon: <Mountain className="w-5 h-5 text-white" />,
      desc: 'Conquering mountain trails, taking in panoramic summit views, and unplugging in open nature for mental reset and physical adventure.',
    },
    {
      id: 'traveling',
      category: 'Traveling',
      title: 'Traveling',
      tag: 'Wanderlust & Culture',
      color: '#2E3433',
      icon: <Plane className="w-5 h-5 text-white" />,
      desc: 'Experiencing diverse local cultures, exploring vibrant new cities, and discovering fresh creative viewpoints across different destinations.',
    },
  ];

  const loadGallery = async () => {
    const res = await fetchHobbiesGallery();
    if (res.ok) {
      setPhotos(res.data);
      setIsAdmin(res.isAdmin);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadGallery();

    const handleSync = () => {
      loadGallery();
    };

    window.addEventListener('admin-auth-changed', handleSync);
    window.addEventListener('hobbies-updated', handleSync);
    window.addEventListener('focus', handleSync);
    return () => {
      window.removeEventListener('admin-auth-changed', handleSync);
      window.removeEventListener('hobbies-updated', handleSync);
      window.removeEventListener('focus', handleSync);
    };
  }, []);

  // Lock background page scroll while a Hobbies modal is open so touch/wheel scrolls the modal cleanly
  useEffect(() => {
    const hasOpenModal = Boolean(activeHobbyModal || isAddModalOpen || previewItem);
    if (!hasOpenModal) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeHobbyModal, isAddModalOpen, previewItem]);

  const handleHobbyCardClick = (hobby) => {
    setSelectedCategory(hobby.category);
    setActiveHobbyModal(hobby);
    if (hobby.category === 'Traveling') {
      const firstLoc = photos.find((p) => p.category === 'Traveling' && p.location)?.location || '';
      setActiveMapLocation(firstLoc);
    } else {
      setActiveMapLocation('');
    }
  };

  const handleOpenAdd = (categoryHint = 'Cooking') => {
    setAddInitialCategory(categoryHint);
    setIsAddModalOpen(true);
  };

  const handleDeletePhoto = async (e, item) => {
    e.stopPropagation();
    if (!isAdmin) return;
    if (!window.confirm(`Delete "${item.title}"?`)) return;

    const res = await deleteHobbyPost(item.id);
    if (res.ok) {
      setPhotos(res.data);
      if (previewItem?.id === item.id) {
        setPreviewItem(null);
      }
    } else {
      alert(res.message || 'Failed to delete hobby photo.');
    }
  };

  const filteredPhotos =
    selectedCategory === 'All'
      ? photos
      : photos.filter((p) => p.category === selectedCategory);

  const modalPhotos = activeHobbyModal
    ? photos.filter((p) => p.category === activeHobbyModal.category)
    : [];

  const travelLocations =
    activeHobbyModal?.category === 'Traveling'
      ? modalPhotos.filter((p) => p.location && p.location.trim() !== '')
      : [];

  const displayedMapLocation =
    activeMapLocation || (travelLocations[0]?.location || '');

  return (
    <div className="view-fade pt-20 pb-14 md:py-20 bg-transparent min-h-[calc(100vh-140px)] transition-colors w-full overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-[#A96A75]/15 dark:bg-[#FF8C42]/20 text-[#A96A75] dark:text-[#FF8C42] text-[11px] sm:text-xs font-bold uppercase tracking-wider">
            <Heart className="w-3.5 h-3.5 fill-current shrink-0" />
            <span>Beyond the Screen • Lifestyle &amp; Passions</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#2E3433] dark:text-white">
            Hobbies &amp; Personal Interests
          </h1>
          <p className="text-sm sm:text-base text-[#5F6650] dark:text-[#D4AFB9]">
            How I stay energized, disciplined, inspired, and creatively balanced outside of code.
          </p>
        </div>

        {/* 4 Clickable Hobby Category Cards (No flipping — clicking opens that hobby's photo cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {hobbies.map((h) => {
            const isSelected = activeHobbyModal?.category === h.category;
            const categoryCount = photos.filter((p) => p.category === h.category).length;
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => handleHobbyCardClick(h)}
                className={`bg-white dark:bg-[#1E1A29] p-5 sm:p-6 rounded-2xl border shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all space-y-3 cursor-pointer select-none text-left min-w-0 flex flex-col justify-between touch-manipulation ${isSelected
                  ? 'border-[#A96A75] dark:border-[#FF8C42] ring-2 ring-[#A96A75]/20 dark:ring-[#FF8C42]/20'
                  : 'border-[#D5BFAE] dark:border-[#3D3550]'
                  }`}
                title={`Click to view ${h.title} photos`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      data-theme-tone={h.color === '#A96A75' ? 'accent' : 'secondary'}
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-sm"
                      style={{ backgroundColor: h.color }}
                    >
                      {h.icon}
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#F7F0EB] dark:bg-[#121018] text-[#5F6650] dark:text-[#D4AFB9] border border-[#D5BFAE]/40 dark:border-[#3D3550]">
                      {categoryCount} {categoryCount === 1 ? 'photo' : 'photos'}
                    </span>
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

                <div className="pt-2 text-xs font-bold text-[#A96A75] dark:text-[#FF8C42]">
                  My gear collection →
                </div>
              </button>
            );
          })}
        </div>

        {/* Photo Gallery Section (Admin ONLY — viewers click a hobby card above to see its photos) */}
        {isAdmin && (
          <section className="space-y-6 pt-2">
            <div className="text-center space-y-3">
              <h2 className="text-2xl sm:text-3xl font-black text-[#2E3433] dark:text-white">
                Hobbies
              </h2>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {['All', ...HOBBY_CATEGORIES].map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer touch-manipulation ${active
                        ? 'bg-[#A96A75] text-white dark:bg-[#FF8C42] dark:text-[#121018] shadow-sm'
                        : 'bg-white dark:bg-[#1E1A29] text-[#5F6650] dark:text-[#D4AFB9] border border-[#D5BFAE]/60 dark:border-[#3D3550] hover:border-[#A96A75] dark:hover:border-[#FF8C42]'
                        }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <HobbyPhotoGrid
              items={filteredPhotos}
              isAdmin={isAdmin}
              loading={loading}
              emptyLabel={
                selectedCategory === 'All'
                  ? 'No hobby photos added yet.'
                  : `No photos in ${selectedCategory} yet.`
              }
              onOpenAdd={() =>
                handleOpenAdd(selectedCategory !== 'All' ? selectedCategory : 'Cooking')
              }
              onDelete={handleDeletePhoto}
              onPreview={(item) => setPreviewItem(item)}
            />
          </section>
        )}
      </div>

      {/* Category Gallery Popup Modal (opens immediately when clicking Gym & Fitness, Cooking, Hiking, Traveling) */}
      {activeHobbyModal && createPortal(
        <div
          onClick={() => setActiveHobbyModal(null)}
          className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-black/75 backdrop-blur-sm p-2.5 sm:p-6"
          style={{ WebkitOverflowScrolling: 'touch' }}
          role="dialog"
          aria-modal="true"
          aria-label={`${activeHobbyModal.title} Photo Gallery`}
        >
          <div className="min-h-full flex items-start sm:items-center justify-center">
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-[#F7F0EB] dark:bg-[#181522] rounded-3xl border border-[#D5BFAE] dark:border-[#3D3550] shadow-2xl my-2 sm:my-6 overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-7 sm:py-5 border-b border-[#D5BFAE]/50 dark:border-[#3D3550]">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    data-theme-tone={activeHobbyModal.color === '#A96A75' ? 'accent' : 'secondary'}
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-sm shrink-0"
                    style={{ backgroundColor: activeHobbyModal.color }}
                  >
                    {activeHobbyModal.icon}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-black text-base sm:text-xl text-[#2E3433] dark:text-white truncate">
                      {activeHobbyModal.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-[#5F6650] dark:text-[#D4AFB9]">
                      {modalPhotos.length} {modalPhotos.length === 1 ? 'photo' : 'photos'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveHobbyModal(null)}
                  className="p-2 rounded-xl bg-white/80 dark:bg-[#1E1A29] text-[#2E3433] dark:text-white border border-[#D5BFAE]/60 dark:border-[#3D3550] hover:bg-white cursor-pointer shrink-0 touch-manipulation"
                  aria-label="Close gallery"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-3.5 sm:p-7 space-y-4 sm:space-y-5">
                {/* Live Map for Traveling category when any uploaded photo has a location */}
                {activeHobbyModal.category === 'Traveling' && displayedMapLocation && (
                  <div className="space-y-2.5">
                    {travelLocations.length > 1 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        {travelLocations.map((locItem) => {
                          const isCurrent = displayedMapLocation === locItem.location;
                          return (
                            <button
                              key={locItem.id}
                              type="button"
                              onClick={() => setActiveMapLocation(locItem.location)}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer touch-manipulation ${
                                isCurrent
                                  ? 'bg-[#A96A75] text-white dark:bg-[#FF8C42] dark:text-[#121018] shadow-xs'
                                  : 'bg-white dark:bg-[#1E1A29] text-[#5F6650] dark:text-[#D4AFB9] border border-[#D5BFAE]/60 dark:border-[#3D3550]'
                              }`}
                            >
                              <MapPin className="w-3 h-3 shrink-0" />
                              <span className="truncate max-w-[160px]">{locItem.location}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                    <LiveMapEmbed location={displayedMapLocation} heightClass="h-40 sm:h-56" />
                  </div>
                )}

                <HobbyPhotoGrid
                  items={modalPhotos}
                  isAdmin={isAdmin}
                  loading={loading}
                  emptyLabel={`No ${activeHobbyModal.title} photos added yet.`}
                  onOpenAdd={() => handleOpenAdd(activeHobbyModal.category)}
                  onDelete={handleDeletePhoto}
                  onPreview={(item) => setPreviewItem(item)}
                />
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Admin Add Hobby Photo Modal (only reachable when isAdmin is true) */}
      {isAdmin && isAddModalOpen && createPortal(
        <div
          onClick={() => setIsAddModalOpen(false)}
          className="fixed inset-0 z-[60] overflow-y-auto overscroll-contain bg-black/75 backdrop-blur-sm p-2.5 sm:p-6"
          style={{ WebkitOverflowScrolling: 'touch' }}
          role="dialog"
          aria-modal="true"
          aria-label="Add Hobby Photo"
        >
          <div className="min-h-full flex items-start sm:items-center justify-center">
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg bg-white dark:bg-[#1E1A29] rounded-3xl border border-[#D5BFAE] dark:border-[#3D3550] shadow-2xl my-2 sm:my-6 overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 py-3.5 sm:px-7 sm:py-5 border-b border-[#D5BFAE]/40 dark:border-[#3D3550]">
                <h3 className="font-black text-base sm:text-lg text-[#2E3433] dark:text-white">
                  Add Hobby Photo
                </h3>
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-1.5 rounded-xl text-[#5F6650] dark:text-[#D4AFB9] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer touch-manipulation"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 sm:p-7">
                <HobbyAddForm
                  initialCategory={addInitialCategory}
                  onCancel={() => setIsAddModalOpen(false)}
                  onSuccess={(updatedList) => {
                    setPhotos(updatedList);
                    if (updatedList[0]?.category === 'Traveling' && updatedList[0]?.location) {
                      setActiveMapLocation(updatedList[0].location);
                    }
                    setIsAddModalOpen(false);
                  }}
                />
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Clean Viewer Lightbox Modal */}
      {previewItem && createPortal(
        <div
          onClick={() => setPreviewItem(null)}
          className="fixed inset-0 z-[60] overflow-y-auto overscroll-contain bg-black/80 backdrop-blur-sm p-2.5 sm:p-6"
          style={{ WebkitOverflowScrolling: 'touch' }}
          role="dialog"
          aria-modal="true"
          aria-label={previewItem.title}
        >
          <div className="min-h-full flex items-start sm:items-center justify-center">
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl bg-white dark:bg-[#1E1A29] rounded-3xl border border-[#D5BFAE] dark:border-[#3D3550] shadow-2xl my-2 sm:my-6 overflow-hidden"
            >
              <div className="flex items-start justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-5 border-b border-[#D5BFAE]/40 dark:border-[#3D3550]">
                <div className="space-y-1 min-w-0">
                  <span
                    className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full ${CATEGORY_BADGE_STYLES[previewItem.category] || CATEGORY_BADGE_STYLES.Cooking
                      }`}
                  >
                    {previewItem.category}
                  </span>
                  <h3 className="font-black text-lg sm:text-xl text-[#2E3433] dark:text-white break-words">
                    {previewItem.title}
                  </h3>
                  <p className="text-xs text-[#5F6650] dark:text-[#D4AFB9] font-space-mono">
                    {previewItem.date}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="p-1.5 rounded-xl text-[#5F6650] dark:text-[#D4AFB9] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer shrink-0 touch-manipulation"
                  aria-label="Close photo preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 sm:p-6 space-y-4">
                {previewItem.description && (
                  <p className="text-xs sm:text-sm text-[#2E3433]/85 dark:text-[#FDF9F3]/85 leading-relaxed break-words">
                    {previewItem.description}
                  </p>
                )}

                <div className="rounded-2xl overflow-hidden bg-[#F7F0EB] dark:bg-[#121018]">
                  <img
                    src={previewItem.image}
                    alt={previewItem.title}
                    className="w-full max-h-[55vh] object-contain mx-auto"
                  />
                </div>

                {previewItem.location && (
                  <LiveMapEmbed location={previewItem.location} heightClass="h-44 sm:h-52" />
                )}
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
