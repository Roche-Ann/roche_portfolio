import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Star,
  CheckCircle2,
  Send,
  Paperclip,
  Image as ImageIcon,
  FileText,
  MessageSquare,
  ExternalLink,
  AlertTriangle,
  ShieldCheck,
  Trash2,
  Unlock
} from 'lucide-react';
import { sanitizeInput, isValidName, safeFetch } from '../../utils/apiClient';

const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.pdf'];

export default function TestimonialsModal({ isOpen, onClose }) {
  const [comments, setComments] = useState(() => {
    try {
      const saved = localStorage.getItem('roche_portfolio_comments_real');
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return [];
  });

  const [isAdmin, setIsAdmin] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(5);
  const [attachedFile, setAttachedFile] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  // Fetch shared comments from backend API on mount/open
  useEffect(() => {
    if (!isOpen) return;
    let mounted = true;
    safeFetch('./api/comments.php').then((res) => {
      if (!mounted) return;
      if (res.ok && Array.isArray(res.data?.data)) {
        setComments(res.data.data);
        if (res.data.is_admin) {
          setIsAdmin(true);
        }
        try {
          localStorage.setItem('roche_portfolio_comments_real', JSON.stringify(res.data.data));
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
  }, [isOpen]);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent body scrolling when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    setErrorMessage('');
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage('File size exceeds 5MB limit. Please select a smaller file.');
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
        setErrorMessage('Failed to read file attachment.');
      };
      reader.readAsDataURL(file);
    } catch {
      setErrorMessage('Error reading file attachment.');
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

    try {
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
      setTimeout(() => setSubmitted(false), 4000);
    } catch {
      setErrorMessage('Error submitting comment.');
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
    } catch {
      alert('Network error while deleting comment.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-8 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label="Comments Modal"
    >
      {/* Background click to close */}
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Main Modal Container */}
      <div className="relative w-full max-w-4xl bg-[#F7F0EB] dark:bg-[#1A1624] text-[#2E3433] dark:text-[#FDF9F3] rounded-3xl border border-[#D5BFAE] dark:border-[#3D3550] shadow-2xl p-6 sm:p-8 md:p-10 z-10 max-h-[92vh] overflow-y-auto transition-colors">
        
        {/* Close Button (X) */}
        <button
          onClick={onClose}
          type="button"
          className="absolute top-5 right-5 p-2 rounded-full bg-white/70 dark:bg-[#252033] hover:bg-white dark:hover:bg-[#2e273f] text-[#2E3433] dark:text-white border border-[#D5BFAE]/60 dark:border-[#3D3550] shadow-sm transition-all cursor-pointer z-20 group"
          title="Close (Esc)"
          aria-label="Close"
        >
          <X className="w-5 h-5 transition-transform group-hover:rotate-90" />
        </button>

        {/* Modal Header */}
        <div className="text-center max-w-xl mx-auto space-y-2 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5F6650]/15 dark:bg-[#3D3550] text-[#5F6650] dark:text-[#D4AFB9] text-xs font-bold uppercase tracking-wider">
            <MessageSquare className="w-3.5 h-3.5 text-[#A96A75] dark:text-[#FF8C42]" />
            <span>Community &amp; Testimonials</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#2E3433] dark:text-white">
            Visitor Inquiries &amp; Feedback
          </h2>
          <p className="text-xs sm:text-sm text-[#5F6650] dark:text-[#D4AFB9]">
            Have a question, inquiry, or feedback? Leave a public note below!
          </p>
          {isAdmin && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[11px] font-bold">
              <Unlock className="w-3 h-3" />
              <span>Admin Mode Active • You can delete any comment</span>
            </div>
          )}
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="mb-6 p-4 rounded-2xl flex items-center gap-3 text-xs font-bold border bg-red-500/10 border-red-500 text-red-600 dark:text-red-400">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-[#252033] rounded-3xl border border-[#D5BFAE]/80 dark:border-[#3D3550] p-5 sm:p-6 shadow-sm space-y-4 mb-8"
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
              className="w-full p-4 rounded-2xl bg-[#F7F0EB]/60 dark:bg-[#1A1624] text-xs sm:text-sm text-[#2E3433] dark:text-white placeholder:text-[#5F6650]/60 dark:placeholder:text-[#D4AFB9]/50 border border-[#D5BFAE]/60 dark:border-[#3D3550] focus:outline-none focus:border-[#A96A75] dark:focus:border-[#FF8C42] resize-none"
            />
          </div>

          {/* Attached file preview chip */}
          {attachedFile && (
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#F7F0EB] dark:bg-[#1A1624] border border-[#D5BFAE]/60 dark:border-[#3D3550] text-xs">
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

          {/* Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#D5BFAE]/40 dark:border-[#3D3550]">
            <div className="flex items-center gap-2 flex-1 min-w-[200px]">
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Your name or organization (optional)"
                className="px-3.5 py-2 rounded-xl bg-[#F7F0EB]/60 dark:bg-[#1A1624] text-xs text-[#2E3433] dark:text-white placeholder:text-[#5F6650]/60 dark:placeholder:text-[#D4AFB9]/50 border border-[#D5BFAE]/60 dark:border-[#3D3550] focus:outline-none focus:border-[#A96A75] dark:focus:border-[#FF8C42] w-full max-w-xs"
              />

              <input
                ref={fileInputRef}
                type="file"
                accept=".jpg,.jpeg,.png,.webp,.pdf"
                onChange={handleFileChange}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#D5BFAE] dark:border-[#3D3550] bg-white dark:bg-[#252033] text-[#2E3433] dark:text-white hover:border-[#A96A75] dark:hover:border-[#FF8C42] text-xs font-semibold transition-all cursor-pointer select-none shrink-0"
              >
                <Paperclip className="w-3.5 h-3.5 text-[#A96A75] dark:text-[#FF8C42]" />
                <span>Attach</span>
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
                <span>{loading ? 'Posting...' : 'Post Comment'}</span>
              </button>
            </div>
          </div>
        </form>

        {/* Existing Comments List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#D5BFAE]/60 dark:border-[#3D3550]">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#5F6650] dark:text-[#D4AFB9]">
              Comments &amp; Inquiries ({comments.length})
            </h3>
            <span className="text-[11px] text-[#5F6650] dark:text-[#D4AFB9]">
              Shared live across all visitors
            </span>
          </div>

          {comments.length > 0 ? (
            <div className="max-h-[45vh] overflow-y-auto pr-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {comments.map((t) => (
                  <div
                    key={t.id}
                    className="relative bg-white dark:bg-[#252033] rounded-2xl border border-[#D5BFAE]/60 dark:border-[#3D3550] p-4 sm:p-5 shadow-sm space-y-3 flex flex-col justify-between transition-all hover:border-[#A96A75]/40"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-0.5 text-amber-400">
                          {Array.from({ length: t.rating || 5 }).map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-current" />
                          ))}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-[#5F6650] dark:text-[#D4AFB9]">
                            {t.date || 'Recent'}
                          </span>
                          {/* Admin Delete Action - ONLY visible for authenticated admin */}
                          {isAdmin && (
                            <button
                              type="button"
                              onClick={() => handleDeleteComment(t.id, t.name)}
                              className="p-1 rounded text-red-500/70 hover:text-red-600 hover:bg-red-500/10 transition-colors cursor-pointer"
                              title="Delete comment (Admin only)"
                              aria-label="Delete comment"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      <p className="text-xs text-[#2E3433] dark:text-[#FDF9F3] leading-relaxed break-words">
                        "{t.content}"
                      </p>

                      {t.attachment && (
                        <div className="pt-2">
                          {t.attachment.type && t.attachment.type.startsWith('image/') ? (
                            <div
                              onClick={() => setPreviewImage(t.attachment.url)}
                              className="relative group cursor-pointer inline-block overflow-hidden rounded-xl border border-[#D5BFAE]/60 dark:border-[#3D3550] max-w-[200px]"
                            >
                              <img
                                src={t.attachment.url}
                                alt={t.attachment.name}
                                className="w-full h-24 object-cover group-hover:scale-105 transition-transform"
                              />
                              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-[10px] font-bold gap-1">
                                <ExternalLink className="w-3 h-3" />
                                <span>View Image</span>
                              </div>
                            </div>
                          ) : (
                            <a
                              href={t.attachment.url}
                              download={t.attachment.name}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F7F0EB] dark:bg-[#121018] border border-[#D5BFAE]/60 dark:border-[#3D3550] text-xs font-semibold text-[#A96A75] dark:text-[#FF8C42] hover:underline"
                            >
                              <FileText className="w-3.5 h-3.5" />
                              <span className="truncate max-w-[150px]">{t.attachment.name}</span>
                            </a>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-[#D5BFAE]/30 dark:border-[#3D3550] flex items-center justify-between">
                      <div className="text-xs sm:text-sm font-bold text-[#2E3433] dark:text-white">
                        {t.name === 'Verified Visitor' ? 'Anonymous' : (t.name || 'Anonymous')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-10 bg-white/40 dark:bg-[#252033]/40 rounded-2xl border border-dashed border-[#D5BFAE]/60 dark:border-[#3D3550] p-6 space-y-2">
              <MessageSquare className="w-6 h-6 text-[#5F6650] dark:text-[#D4AFB9] mx-auto opacity-50" />
              <p className="text-xs sm:text-sm font-semibold text-[#5F6650] dark:text-[#D4AFB9]">
                No comments yet. Type your thought above to share!
              </p>
            </div>
          )}

        </div>
      </div>

      {/* Image Preview Lightbox */}
      {previewImage && (
        <div
          onClick={() => setPreviewImage(null)}
          className="fixed inset-0 z-60 bg-black/85 flex items-center justify-center p-4 cursor-pointer"
        >
          <div className="relative max-w-3xl max-h-[85vh] p-2 bg-white dark:bg-[#1E1A29] rounded-2xl shadow-2xl">
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-sm font-bold"
            >
              ✕
            </button>
            <img
              src={previewImage}
              alt="Attachment preview"
              className="max-h-[80vh] w-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
