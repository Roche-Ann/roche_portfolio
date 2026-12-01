import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, AlertCircle, Plus, X } from 'lucide-react';
import {
  HOBBY_CATEGORIES,
  formatNowDateTime,
  compressHobbyImage,
  addHobbyPost,
} from '../../utils/hobbyService';

/**
 * Shared Admin Form for uploading a new Hobby activity photo card.
 * Used both from the hidden "+" card on HobbiesPage and inside AdminModal.
 */
export default function HobbyAddForm({ onSuccess, onCancel, initialCategory = 'Cooking' }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(
    HOBBY_CATEGORIES.includes(initialCategory) ? initialCategory : 'Cooking'
  );
  const [dateTime, setDateTime] = useState(() => formatNowDateTime());
  const [description, setDescription] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileSelect = async (e) => {
    setError('');
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressHobbyImage(file);
      setImagePreview(compressed);
    } catch (err) {
      setError(err.message || 'Could not process image.');
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (title.trim().length < 2) {
      setError('Please enter what you did today (at least 2 characters).');
      return;
    }
    if (description.trim().length < 3) {
      setError('Please enter a short description (1–2 sentences).');
      return;
    }
    if (!imagePreview) {
      setError('Please select a photo to upload.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await addHobbyPost({
        title: title.trim(),
        category,
        date: dateTime.trim() || formatNowDateTime(),
        description: description.trim(),
        image: imagePreview,
      });

      if (!res.ok) {
        setError(res.message || 'Unable to save hobby photo.');
        return;
      }

      setTitle('');
      setDescription('');
      setImagePreview('');
      setDateTime(formatNowDateTime());
      if (fileInputRef.current) fileInputRef.current.value = '';
      if (onSuccess) onSuccess(res.data);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 rounded-xl flex items-center gap-2 text-xs font-bold border bg-red-500/10 border-red-500 text-red-600 dark:text-red-400">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className="block text-xs font-bold text-[#2E3433] dark:text-[#FDF9F3]">
            Title (What I did today)
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={120}
            placeholder='e.g. "Cooking Adobo Today"'
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5BFAE] dark:border-[#3D3550] bg-[#F7F0EB]/60 dark:bg-[#121018] text-xs text-[#2E3433] dark:text-white outline-none focus:border-[#A96A75] dark:focus:border-[#FF8C42]"
            required
          />
        </div>

        <div className="space-y-1">
          <label className="block text-xs font-bold text-[#2E3433] dark:text-[#FDF9F3]">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5BFAE] dark:border-[#3D3550] bg-[#F7F0EB]/60 dark:bg-[#121018] text-xs text-[#2E3433] dark:text-white outline-none focus:border-[#A96A75] dark:focus:border-[#FF8C42]"
          >
            {HOBBY_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1">
        <label className="block text-xs font-bold text-[#2E3433] dark:text-[#FDF9F3]">
          Date + Time
        </label>
        <input
          type="text"
          value={dateTime}
          onChange={(e) => setDateTime(e.target.value)}
          placeholder='e.g. "Dec 1, 2026 • 7:45 PM"'
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5BFAE] dark:border-[#3D3550] bg-[#F7F0EB]/60 dark:bg-[#121018] text-xs text-[#2E3433] dark:text-white outline-none focus:border-[#A96A75] dark:focus:border-[#FF8C42]"
        />
      </div>

      <div className="space-y-1">
        <label className="block text-xs font-bold text-[#2E3433] dark:text-[#FDF9F3]">
          Short Description (1–2 sentences)
        </label>
        <textarea
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={360}
          placeholder="Write 1–2 short sentences about this moment..."
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5BFAE] dark:border-[#3D3550] bg-[#F7F0EB]/60 dark:bg-[#121018] text-xs text-[#2E3433] dark:text-white outline-none focus:border-[#A96A75] dark:focus:border-[#FF8C42] resize-none"
          required
        />
      </div>

      <div className="space-y-2">
        <label className="block text-xs font-bold text-[#2E3433] dark:text-[#FDF9F3]">
          Photo
        </label>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={handleFileSelect}
          className="hidden"
        />

        {imagePreview ? (
          <div className="relative rounded-2xl overflow-hidden border border-[#D5BFAE] dark:border-[#3D3550] bg-[#F7F0EB]/60 dark:bg-[#121018]">
            <img
              src={imagePreview}
              alt="Preview"
              className="w-full max-h-56 object-cover"
            />
            <button
              type="button"
              onClick={() => {
                setImagePreview('');
                if (fileInputRef.current) fileInputRef.current.value = '';
              }}
              className="absolute top-2 right-2 p-1.5 rounded-full bg-black/70 text-white hover:bg-black cursor-pointer"
              title="Remove selected photo"
              aria-label="Remove selected photo"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-6 px-4 rounded-2xl border-2 border-dashed border-[#D5BFAE] dark:border-[#3D3550] hover:border-[#A96A75] dark:hover:border-[#FF8C42] bg-[#F7F0EB]/40 dark:bg-[#121018]/60 flex flex-col items-center justify-center gap-2 text-xs font-bold text-[#5F6650] dark:text-[#D4AFB9] transition-colors cursor-pointer touch-manipulation"
          >
            <Upload className="w-5 h-5 text-[#A96A75] dark:text-[#FF8C42]" />
            <span>Tap to choose a photo (JPG, PNG, WEBP)</span>
          </button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5 pt-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-[#D5BFAE] dark:border-[#3D3550] text-xs font-bold text-[#2E3433] dark:text-white hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer touch-manipulation"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#A96A75] hover:bg-[#955863] dark:bg-[#FF8C42] dark:hover:bg-[#E87A30] text-white text-xs font-bold shadow-md transition-all cursor-pointer disabled:opacity-60 touch-manipulation"
        >
          <Plus className="w-4 h-4" />
          <span>{submitting ? 'Uploading...' : 'Post Hobby Photo'}</span>
        </button>
      </div>
    </form>
  );
}
