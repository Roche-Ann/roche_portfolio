import React, { useState, useEffect, useRef } from 'react';
import {
  Star,
  Send,
  CheckCircle2,
  Paperclip,
  Image as ImageIcon,
  FileText,
  MessageSquare,
  X,
  AlertTriangle,
  ExternalLink,
  Trash2,
  Unlock
} from 'lucide-react';
import { sanitizeInput, isValidName, safeFetch } from '../../utils/apiClient';

const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.pdf'];

const SEED_COMMENTS = [
  {
    id: 'cmt_vince_001',
    name: 'vince',
    content: 'Proud of your dedication and achievements! Keep shining, Roche!',
    rating: 5,
    attachment: null,
    date: 'Nov 28, 2026, 5:48 AM',
    created_at: 1795841300
  },
  {
    id: 'cmt_proud_002',
    name: 'someone who always proud',
    content: 'Always cheering for you! Your progress and dedication are truly inspiring.',
    rating: 5,
    attachment: null,
    date: 'Nov 28, 2026, 5:46 AM',
    created_at: 1795841200
  },
  {
    id: 'cmt_engr_003',
    name: 'Engr. Alex Rivera',
    content: 'Great portfolio Roche-Ann! Very impressed with your database normalization, security implementation, and project management skills.',
    rating: 5,
    attachment: null,
    date: 'Nov 28, 2026, 5:03 AM',
    created_at: 1795839795
  },
  {
    id: 'cmt_6b0a5c4a9dd59_797',
    name: 'cheche',
    content: 'this website is so good',
    rating: 5,
    attachment: null,
    date: 'Nov 28, 2026, 5:44 AM',
    created_at: 1795841098
  },
  {
    id: 'cmt_6b0a5c2c61fd3_121',
    name: 'Anonymous',
    content: 'this is great',
    rating: 5,
    attachment: null,
    date: 'Nov 28, 2026, 5:44 AM',
    created_at: 1795841068
  },
  {
    id: 'cmt_6b0a56bd6c6521_055',
    name: 'John Carlo Dela Cruz',
    content: 'Mabuhay Roche-Ann! Outstanding system architecture and database design on the UMAN Project. Very clean code and responsive UI!',
    rating: 5,
    attachment: null,
    date: 'Nov 28, 2026, 5:21 AM',
    created_at: 1795840877
  }
];

// Single Clean Minimal Rectangular Frosted Glass Card
function GlassCommentCard({ item, isAdmin, onDelete }) {
  return (
    <div
      className="testimonial-glass-card relative w-[310px] sm:w-[350px] md:w-[380px] shrink-0 p-5 rounded-2xl flex flex-col justify-between select-none"
    >
      <div>
        {/* Top Header: Author Name, Real-time Date & Time, Star Rating */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="min-w-0 pr-2">
            <h4 className="font-bold text-xs sm:text-sm text-[#2E3433] dark:text-white truncate font-delius tracking-wide">
              {item.name === 'Verified Visitor' ? 'Anonymous' : (item.name || 'Anonymous')}
            </h4>
            <p className="text-[10px] sm:text-[11px] text-[#5F6650]/80 dark:text-[#D4AFB9]/80 font-space-mono mt-0.5">
              {item.date || 'Recent'}
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0 bg-white/40 dark:bg-black/30 px-2 py-1 rounded-lg border border-white/50 dark:border-white/10">
            <div className="flex items-center text-amber-400">
              {Array.from({ length: item.rating || 5 }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <span className="text-[10px] font-bold text-amber-500 font-space-mono">
              {item.rating || 5}.0
            </span>
          </div>
        </div>

        {/* Comment Content enclosed in quotation marks "" */}
        <p className="text-xs sm:text-[13px] text-[#2E3433] dark:text-[#FDF9F3] leading-relaxed break-words font-lato italic">
          "{item.content}"
        </p>
      </div>

      {/* Attachment Preview (if any) */}
      {item.attachment && (
        <div className="mt-3 pt-2.5 border-t border-white/30 dark:border-white/10">
          {item.attachment.type && item.attachment.type.startsWith('image/') ? (
            <img
              src={item.attachment.url}
              alt="Attachment"
              className="max-h-28 rounded-lg object-contain border border-white/40 dark:border-white/10"
            />
          ) : (
            <a
              href={item.attachment.url}
              download={item.attachment.name}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A96A75] dark:text-[#FF8C42] hover:underline"
            >
              <FileText className="w-3.5 h-3.5" />
              <span className="truncate max-w-[200px]">{item.attachment.name}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      )}

      {/* Admin delete button */}
      {isAdmin && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(item.id, item.name);
          }}
          className="absolute top-3 right-3 p-1.5 rounded-lg text-red-500/70 hover:text-red-600 hover:bg-red-500/20 transition-colors cursor-pointer"
          title="Delete comment (Admin only)"
          aria-label="Delete comment"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}

export default function Testimonials() {
  const [comments, setComments] = useState(() => {
    try {
      const saved = localStorage.getItem('roche_portfolio_testimonials_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Error loading comments:', e);
    }
    return SEED_COMMENTS;
  });

  const [isAdmin, setIsAdmin] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [attachedFile, setAttachedFile] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  // Fetch real shared comments from backend API on mount
  useEffect(() => {
    let mounted = true;
    safeFetch('./api/comments.php').then((res) => {
      if (!mounted) return;
      if (res.ok && Array.isArray(res.data?.data) && res.data.data.length > 0) {
        setComments(res.data.data);
        if (res.data.is_admin) {
          setIsAdmin(true);
        }
        try {
          localStorage.setItem('roche_portfolio_testimonials_v2', JSON.stringify(res.data.data));
        } catch (e) {}
      }
    });

    safeFetch('./api/auth.php?action=check_session').then((res) => {
      if (!mounted) return;
      if (res.ok && res.data?.authenticated) {
        setIsAdmin(true);
      }
    });

    return () => {
      mounted = false;
    };
  }, []);

  const handleFileChange = (e) => {
    setErrorMessage('');
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage('File size exceeds 5MB limit. Please attach a smaller file.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    const fileName = file.name.toLowerCase();
    const hasValidExt = ALLOWED_EXTENSIONS.some((ext) => fileName.endsWith(ext));
    const hasValidMime = ALLOWED_MIME_TYPES.includes(file.type);

    if (!hasValidExt || !hasValidMime) {
      setErrorMessage('Invalid file format. Allowed formats: PNG, JPG, WEBP, and PDF only.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    try {
      const reader = new FileReader();
      reader.onload = () => {
        setAttachedFile({
          name: sanitizeInput(file.name),
          size: (file.size / 1024).toFixed(1) + ' KB',
          type: file.type,
          url: reader.result
        });
      };
      reader.onerror = () => {
        setErrorMessage('Failed to read the attached file. Please try another file.');
      };
      reader.readAsDataURL(file);
    } catch (err) {
      setErrorMessage('Error processing file attachment.');
    }
  };

  const handleRemoveFile = () => {
    setAttachedFile(null);
    setErrorMessage('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    const cleanComment = sanitizeInput(commentText);
    const cleanName = sanitizeInput(authorName);

    if (!cleanComment || cleanComment.length < 4) {
      setErrorMessage('Please enter at least 4 characters for your comment or question.');
      return;
    }

    if (cleanComment.length > 1200) {
      setErrorMessage('Comment cannot exceed 1200 characters.');
      return;
    }

    if (cleanName && !isValidName(cleanName)) {
      setErrorMessage('Name contains invalid characters. Please use letters and spaces only.');
      return;
    }

    const finalName = cleanName || 'Anonymous';
    setLoading(true);

    // Formatted real-time date and time
    const now = new Date();
    const dateFormatted = now.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }) + ', ' + now.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });

    try {
      const res = await safeFetch('./api/comments.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: finalName,
          content: cleanComment,
          rating: Math.max(1, Math.min(5, Number(rating) || 5)),
          attachment: attachedFile ? { ...attachedFile } : null,
          date: dateFormatted
        })
      });

      if (res.ok && res.data?.data) {
        const newEntry = res.data.data;
        const updated = [newEntry, ...comments.filter(c => c.id !== newEntry.id)];
        setComments(updated);
        try {
          localStorage.setItem('roche_portfolio_testimonials_v2', JSON.stringify(updated));
        } catch (ignore) {}
      } else {
        const fallback = {
          id: 'cmt_' + Date.now(),
          name: finalName,
          content: cleanComment,
          attachment: attachedFile ? { ...attachedFile } : null,
          rating: Math.max(1, Math.min(5, Number(rating) || 5)),
          date: dateFormatted
        };
        const updated = [fallback, ...comments];
        setComments(updated);
        try {
          localStorage.setItem('roche_portfolio_testimonials_v2', JSON.stringify(updated));
        } catch (ignore) {}
      }

      setCommentText('');
      setAuthorName('');
      setRating(5);
      setAttachedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4500);
    } catch (err) {
      setErrorMessage('Network error while posting comment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteComment = async (id, author) => {
    if (!window.confirm(`Are you sure you want to delete the comment by "${author}"?`)) {
      return;
    }

    let password = '';
    if (!isAdmin) {
      password = window.prompt('Admin credentials required. Enter Admin Password to delete:');
      if (!password) return;
    }

    try {
      const res = await safeFetch('./api/comments.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'delete',
          id: id,
          admin_password: password
        })
      });

      if (res.ok) {
        const updated = comments.filter((c) => String(c.id) !== String(id));
        setComments(updated);
        if (password) setIsAdmin(true);
        try {
          localStorage.setItem('roche_portfolio_testimonials_v2', JSON.stringify(updated));
        } catch (ignore) {}
      } else {
        alert(res.data?.message || 'Failed to delete comment. Incorrect admin credentials.');
      }
    } catch (err) {
      alert('Network error while deleting comment.');
    }
  };

  // Build seamless infinite marquee rows with duplicate tracks to prevent any gaps
  const buildMarqueeRow = (offsetIndex) => {
    const list = comments.length > 0 ? comments : SEED_COMMENTS;
    // Shift starting position for variety across rows
    const shifted = list.map((_, i) => list[(i + offsetIndex) % list.length]);
    let extended = [...shifted];
    while (extended.length < 8) {
      extended = [...extended, ...shifted];
    }
    // Duplicate 2x for seamless -50% to 0% transform loop
    return [...extended, ...extended];
  };

  const row1 = buildMarqueeRow(0);
  const row2 = buildMarqueeRow(1);
  const row3 = buildMarqueeRow(2);

  return (
    <div className="space-y-10 sm:space-y-12 w-full">

      {/* Top Header matching user mockup */}
      <div className="text-center space-y-2 max-w-2xl mx-auto px-4">
        <p className="text-xs sm:text-sm font-medium text-[#5F6650] dark:text-[#D4AFB9] tracking-wide font-lato">
          for comments, inquires, recommendations community.
        </p>

        {isAdmin && (
          <div className="pt-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[11px] font-bold">
              <Unlock className="w-3 h-3" />
              <span>Admin Mode Active • You can delete any comment</span>
            </span>
          </div>
        )}
      </div>

      {/* Error Message Banner */}
      {errorMessage && (
        <div className="max-w-2xl mx-auto px-4">
          <div className="p-4 rounded-2xl flex items-center gap-3 text-xs font-bold border bg-red-500/10 border-red-500 text-red-600 dark:text-red-400">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        </div>
      )}

      {/* Frosted Glass Submission Form matching user wireframe */}
      <div className="max-w-2xl mx-auto px-4">
        <form
          onSubmit={handleSubmit}
          className="testimonial-glass-card rounded-3xl p-5 sm:p-7 space-y-4"
        >
          {/* what's on your mind? */}
          <div className="relative">
            <textarea
              rows={3}
              value={commentText}
              onChange={(e) => {
                setCommentText(e.target.value);
                if (errorMessage) setErrorMessage('');
              }}
              placeholder="what's on your mind? write your inquiry, comment or feedback..."
              className="w-full p-3.5 sm:p-4 rounded-2xl bg-white/40 dark:bg-black/20 text-xs sm:text-sm text-[#2E3433] dark:text-white placeholder:text-[#5F6650]/70 dark:placeholder:text-[#D4AFB9]/60 border border-white/60 dark:border-white/10 focus:outline-none focus:border-[#4F7A7A] dark:focus:border-[#FF8C42] resize-none backdrop-blur-sm transition-all"
            />
          </div>

          {/* Star ratings with the number */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#5F6650] dark:text-[#D4AFB9] font-lato">
                Rating:
              </span>
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-1.5 sm:p-1 min-w-[36px] min-h-[36px] sm:min-w-0 sm:min-h-0 flex items-center justify-center text-amber-400 hover:scale-110 transition-transform cursor-pointer focus:outline-none touch-manipulation"
                    title={`${star} Star${star > 1 ? 's' : ''}`}
                    aria-label={`Rate ${star} stars`}
                  >
                    <Star
                      className={`w-4 h-4 sm:w-5 sm:h-5 ${
                        (hoverRating || rating) >= star
                          ? 'fill-current text-amber-400'
                          : 'text-gray-300 dark:text-gray-600'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <span className="text-xs font-bold text-amber-500 font-space-mono ml-1">
                {rating} / 5
              </span>
            </div>

            {/* Attached file preview chip */}
            {attachedFile && (
              <div className="flex items-center gap-2 p-1.5 px-3 rounded-xl bg-white/50 dark:bg-black/30 border border-white/60 dark:border-white/10 text-xs">
                {attachedFile.type.startsWith('image/') ? (
                  <ImageIcon className="w-3.5 h-3.5 text-[#3E8E8E] dark:text-[#FF8C42] shrink-0" />
                ) : (
                  <FileText className="w-3.5 h-3.5 text-[#3E8E8E] dark:text-[#FF8C42] shrink-0" />
                )}
                <span className="font-semibold text-[#2E3433] dark:text-white truncate max-w-[140px]">
                  {attachedFile.name}
                </span>
                <button
                  type="button"
                  onClick={handleRemoveFile}
                  className="p-0.5 text-red-500 hover:text-red-700 cursor-pointer"
                  title="Remove file"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>

          {/* yourname(optional) and submit */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-white/40 dark:border-white/10">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:flex-1 sm:min-w-[200px]">
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="yourname(optional)"
                className="px-3.5 py-2.5 sm:py-2 rounded-xl bg-white/40 dark:bg-black/20 text-xs text-[#2E3433] dark:text-white placeholder:text-[#5F6650]/70 dark:placeholder:text-[#D4AFB9]/60 border border-white/60 dark:border-white/10 focus:outline-none focus:border-[#4F7A7A] dark:focus:border-[#FF8C42] w-full sm:max-w-xs transition-all"
              />

              {/* Hidden file input */}
              <input
                ref={fileInputRef}
                type="file"
                accept=".jpg,.jpeg,.png,.webp,.pdf"
                onChange={handleFileChange}
                className="hidden"
              />

              {/* Attach File Button */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3 py-2.5 sm:py-2 rounded-xl border border-white/60 dark:border-white/10 bg-white/40 dark:bg-black/20 hover:bg-white/70 dark:hover:bg-white/10 text-[#2E3433] dark:text-white text-xs font-semibold transition-all cursor-pointer select-none shrink-0 touch-manipulation"
                title="Attach an optional image or document"
              >
                <Paperclip className="w-3.5 h-3.5 text-[#4F7A7A] dark:text-[#FF8C42]" />
                <span>Attach</span>
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              {submitted && (
                <span className="inline-flex items-center justify-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  Submitted!
                </span>
              )}
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2 rounded-xl bg-[#3E8E8E] hover:bg-[#347676] dark:bg-[#FF8C42] dark:hover:bg-[#E87A30] text-white text-xs font-bold shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-60 active:scale-95 touch-manipulation"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{loading ? 'Posting...' : 'submit'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* 3 Infinite Marquee Rows (Continuous Auto-scroll) */}
      <div className="relative w-full overflow-hidden py-4 space-y-4 sm:space-y-6">

        {/* Soft edge gradient fades for smooth card entry and exit */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-24 bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-24 bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-10" />

        {/* Row 1: Continuously auto-scroll to the RIGHT (->) */}
        <div className="w-full overflow-hidden">
          <div className="marquee-track-right gap-4 sm:gap-6">
            {row1.map((item, idx) => (
              <GlassCommentCard
                key={`r1-${item.id}-${idx}`}
                item={item}
                isAdmin={isAdmin}
                onDelete={handleDeleteComment}
              />
            ))}
          </div>
        </div>

        {/* Row 2: Continuously auto-scroll to the LEFT (<-) */}
        <div className="w-full overflow-hidden">
          <div className="marquee-track-left gap-4 sm:gap-6">
            {row2.map((item, idx) => (
              <GlassCommentCard
                key={`r2-${item.id}-${idx}`}
                item={item}
                isAdmin={isAdmin}
                onDelete={handleDeleteComment}
              />
            ))}
          </div>
        </div>

        {/* Row 3: Continuously auto-scroll to the RIGHT (->) */}
        <div className="w-full overflow-hidden">
          <div className="marquee-track-right-slow gap-4 sm:gap-6">
            {row3.map((item, idx) => (
              <GlassCommentCard
                key={`r3-${item.id}-${idx}`}
                item={item}
                isAdmin={isAdmin}
                onDelete={handleDeleteComment}
              />
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
