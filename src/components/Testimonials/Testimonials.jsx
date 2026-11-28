import React, { useState, useEffect, useRef } from 'react';
import {
  Star,
  Send,
  CheckCircle2,
  Paperclip,
  Image as ImageIcon,
  FileText,
  MessageSquare,
  Sparkles,
  X,
  AlertTriangle,
  ExternalLink,
  ShieldCheck,
  Trash2,
  Lock,
  Unlock
} from 'lucide-react';
import { sanitizeInput, isValidName, safeFetch } from '../../utils/apiClient';

const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.pdf'];

const SEED_COMMENTS = [
  {
    id: 'cmt_vince_001',
    name: 'Vince',
    content: 'someone who is always proud of you! Keep shining, Roche! Outstanding work on your systems and portfolio.',
    rating: 5,
    attachment: null,
    date: 'Nov 28, 2026, 5:50 AM',
    created_at: 1795841400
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
  },
  {
    id: 'cmt_6b0a5283675284_266',
    name: 'Engr. Alex Rivera',
    content: 'Great portfolio Roche-Ann! Very impressed with your database normalization, security implementation, and project management skills.',
    rating: 5,
    attachment: null,
    date: 'Nov 28, 2026, 5:03 AM',
    created_at: 1795839795
  }
];

export default function Testimonials() {
  const [comments, setComments] = useState(() => {
    try {
      const saved = localStorage.getItem('roche_portfolio_comments_real_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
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
          localStorage.setItem('roche_portfolio_comments_real_v2', JSON.stringify(res.data.data));
        } catch (e) {}
      }
    });

    // Also check admin session status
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

    // 1. File size check (Max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage('File size exceeds 5MB limit. Please attach a smaller file.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    // 2. MIME type & extension security check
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

    // Input Validation: No empty or wrong data allowed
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

    try {
      // POST to persistent backend API
      const res = await safeFetch('./api/comments.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: finalName,
          content: cleanComment,
          rating: Math.max(1, Math.min(5, Number(rating) || 5)),
          attachment: attachedFile ? { ...attachedFile } : null
        })
      });

      if (res.ok && res.data?.data) {
        const newEntry = res.data.data;
        const updated = [newEntry, ...comments.filter(c => c.id !== newEntry.id)];
        setComments(updated);
        try {
          localStorage.setItem('roche_portfolio_comments_real', JSON.stringify(updated));
        } catch (ignore) {}
      } else {
        // Fallback to local state if backend API is offline
        const fallback = {
          id: 'cmt_' + Date.now(),
          name: finalName,
          content: cleanComment,
          attachment: attachedFile ? { ...attachedFile } : null,
          rating: Math.max(1, Math.min(5, Number(rating) || 5)),
          date: 'Just now'
        };
        const updated = [fallback, ...comments];
        setComments(updated);
        try {
          localStorage.setItem('roche_portfolio_comments_real', JSON.stringify(updated));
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
          localStorage.setItem('roche_portfolio_comments_real', JSON.stringify(updated));
        } catch (ignore) {}
      } else {
        alert(res.data?.message || 'Failed to delete comment. Incorrect admin credentials.');
      }
    } catch (err) {
      alert('Network error while deleting comment.');
    }
  };

  return (
    <div className="space-y-10 max-w-5xl mx-auto">

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#5F6650]/15 dark:bg-[#3D3550] text-[#5F6650] dark:text-[#D4AFB9] text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-[#A96A75] dark:text-[#FF8C42]" />
          <span>Community &amp; Inquiries</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-[#2E3433] dark:text-white tracking-tight">
          Visitor Inquiries &amp; Feedback
        </h2>
        <p className="text-xs sm:text-sm text-[#5F6650] dark:text-[#D4AFB9] max-w-lg mx-auto font-medium">
          Have a question, inquiry, or feedback? Leave a public note below!
        </p>

        {isAdmin && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[11px] font-bold">
            <Unlock className="w-3 h-3" />
            <span>Admin Mode Active • You can delete any comment</span>
          </div>
        )}
      </div>

      {/* Error Message Banner */}
      {errorMessage && (
        <div className="p-4 rounded-2xl flex items-center gap-3 text-xs font-bold border bg-red-500/10 border-red-500 text-red-600 dark:text-red-400">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Typing Comment Box */}
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-[#1E1A29] rounded-3xl border border-[#D5BFAE]/70 dark:border-[#3D3550] p-6 shadow-sm space-y-4"
      >
        <div className="relative">
          <textarea
            rows={3}
            value={commentText}
            onChange={(e) => {
              setCommentText(e.target.value);
              if (errorMessage) setErrorMessage('');
            }}
            placeholder="what's on your mind? write your inquiry, comment or feedback..."
            className="w-full p-4 rounded-2xl bg-[#F7F0EB]/60 dark:bg-[#121018] text-xs sm:text-sm text-[#2E3433] dark:text-white placeholder:text-[#5F6650]/70 dark:placeholder:text-[#D4AFB9]/60 border border-[#D5BFAE]/60 dark:border-[#3D3550] focus:outline-none focus:border-[#A96A75] dark:focus:border-[#FF8C42] resize-none"
          />
        </div>

        {/* Rating Selector */}
        <div className="flex items-center gap-3 pt-1">
          <span className="text-xs font-bold text-[#5F6650] dark:text-[#D4AFB9]">Rating:</span>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className="p-1 text-amber-400 hover:scale-110 transition-transform cursor-pointer focus:outline-none"
                title={`${star} Star${star > 1 ? 's' : ''}`}
                aria-label={`Rate ${star} stars`}
              >
                <Star
                  className={`w-4 h-4 sm:w-5 sm:h-5 ${
                    (hoverRating || rating) >= star ? 'fill-current text-amber-400' : 'text-gray-300 dark:text-gray-600'
                  }`}
                />
              </button>
            ))}
          </div>
          <span className="text-xs font-semibold text-amber-500">
            {rating} / 5
          </span>
        </div>

        {/* Attached file preview chip */}
        {attachedFile && (
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#F7F0EB] dark:bg-[#121018] border border-[#D5BFAE]/60 dark:border-[#3D3550] text-xs">
            {attachedFile.type.startsWith('image/') ? (
              <ImageIcon className="w-4 h-4 text-[#A96A75] dark:text-[#FF8C42] shrink-0" />
            ) : (
              <FileText className="w-4 h-4 text-[#6E8B7A] dark:text-[#4E6E5D] shrink-0" />
            )}
            <span className="font-semibold text-[#2E3433] dark:text-white truncate max-w-[200px]">
              {attachedFile.name}
            </span>
            <span className="text-[10px] text-[#5F6650] dark:text-[#D4AFB9]">
              ({attachedFile.size})
            </span>
            <button
              type="button"
              onClick={handleRemoveFile}
              className="ml-auto p-1 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 text-red-500 cursor-pointer"
              title="Remove file"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Bottom row: name input, attach file, submit */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#D5BFAE]/40 dark:border-[#3D3550]/60">
          <div className="flex items-center gap-2 flex-1 min-w-[200px]">
            <input
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="Your name or affiliation (optional)"
              className="px-3.5 py-2 rounded-xl bg-[#F7F0EB]/60 dark:bg-[#121018] text-xs text-[#2E3433] dark:text-white placeholder:text-[#5F6650]/70 dark:placeholder:text-[#D4AFB9]/60 border border-[#D5BFAE]/60 dark:border-[#3D3550] focus:outline-none focus:border-[#A96A75] dark:focus:border-[#FF8C42] w-full max-w-xs"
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
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#D5BFAE] dark:border-[#3D3550] bg-white dark:bg-[#1E1A29] text-[#2E3433] dark:text-white hover:border-[#A96A75] dark:hover:border-[#FF8C42] text-xs font-semibold transition-all cursor-pointer select-none shrink-0"
            >
              <Paperclip className="w-3.5 h-3.5 text-[#A96A75] dark:text-[#FF8C42]" />
              <span>Attach File</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            {submitted && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#6E8B7A] dark:text-[#4E6E5D]">
                <CheckCircle2 className="w-4 h-4" />
                Submitted!
              </span>
            )}
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#A96A75] hover:bg-[#955863] dark:bg-[#FF8C42] dark:hover:bg-[#E87A30] text-white text-xs font-bold shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-60"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{loading ? 'Posting...' : 'Submit'}</span>
            </button>
          </div>
        </div>
      </form>

      {/* Real Data Testimonials Display */}
      {comments.length > 0 ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#5F6650] dark:text-[#D4AFB9]">
              Recent Interactions ({comments.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {comments.map((item) => (
              <div
                key={item.id}
                className="relative bg-white dark:bg-[#1E1A29] rounded-2xl border border-[#D5BFAE]/60 dark:border-[#3D3550] p-5 shadow-sm space-y-3 transition-all hover:border-[#A96A75]/50"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-xs sm:text-sm text-[#2E3433] dark:text-white">
                      {item.name === 'Verified Visitor' ? 'Anonymous' : (item.name || 'Anonymous')}
                    </h3>
                    <p className="text-[10px] text-[#5F6650] dark:text-[#D4AFB9]">
                      {item.date || 'Recent'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: item.rating || 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>

                    {/* Admin Delete Action - ONLY visible for authenticated admin */}
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={() => handleDeleteComment(item.id, item.name)}
                        className="p-1.5 rounded-lg text-red-500/70 hover:text-red-600 hover:bg-red-500/15 transition-colors cursor-pointer"
                        title="Delete comment (Admin only)"
                        aria-label="Delete comment"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <p className="text-xs text-[#2E3433] dark:text-[#FDF9F3] leading-relaxed break-words">
                  "{item.content}"
                </p>

                {item.attachment && (
                  <div className="pt-2 border-t border-[#D5BFAE]/30 dark:border-[#3D3550]/40">
                    {item.attachment.type && item.attachment.type.startsWith('image/') ? (
                      <img
                        src={item.attachment.url}
                        alt="User attached proof"
                        className="max-h-36 rounded-lg object-contain border border-[#D5BFAE]/40 dark:border-[#3D3550]"
                      />
                    ) : (
                      <a
                        href={item.attachment.url}
                        download={item.attachment.name}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A96A75] dark:text-[#FF8C42] hover:underline"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>{item.attachment.name}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-12 bg-white/40 dark:bg-[#1E1A29]/40 rounded-3xl border border-dashed border-[#D5BFAE] dark:border-[#3D3550] p-8 space-y-2">
          <MessageSquare className="w-8 h-8 mx-auto text-[#A96A75] dark:text-[#FF8C42] opacity-60" />
          <p className="text-xs sm:text-sm font-bold text-[#2E3433] dark:text-white">
            No inquiries or comments yet
          </p>
          <p className="text-xs text-[#5F6650] dark:text-[#D4AFB9]">
            Be the first to share your thoughts, inquiries, or feedback above!
          </p>
        </div>
      )}
    </div>
  );
}
