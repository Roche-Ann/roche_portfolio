import React, { useState, useEffect } from 'react';
import {
  X,
  Lock,
  Shield,
  Clock,
  User,
  AlertCircle,
  LogOut,
  Activity,
  Mail,
  RefreshCw,
  Search,
  MessageSquare,
  Trash2,
  Star,
  ExternalLink,
  FileText,
  Camera
} from 'lucide-react';
import { safeFetch, sanitizeInput } from '../../utils/apiClient';
import HobbyAddForm from '../Hobbies/HobbyAddForm';
import { fetchHobbiesGallery, deleteHobbyPost } from '../../utils/hobbyService';

export default function AdminModal({ isOpen, onClose }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('roche_admin');
  const [password, setPassword] = useState('');
  const [remainingAttempts, setRemainingAttempts] = useState(null);
  const [isLocked, setIsLocked] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // Active admin tab: 'audit' | 'messages' | 'comments' | 'hobbies'
  const [activeTab, setActiveTab] = useState('audit');
  const [auditLogs, setAuditLogs] = useState([]);
  const [messages, setMessages] = useState([]);
  const [comments, setComments] = useState([]);
  const [hobbyPhotos, setHobbyPhotos] = useState([]);
  const [filterQuery, setFilterQuery] = useState('');
  const [sessionSeconds, setSessionSeconds] = useState(900); // 15 mins

  // Check existing session on open
  useEffect(() => {
    if (!isOpen) return;

    let mounted = true;
    safeFetch('./api/auth.php?action=check_session').then((res) => {
      if (!mounted) return;
      if (res.ok && res.data?.authenticated) {
        setIsAuthenticated(true);
        setSessionSeconds(res.data.remaining_seconds || 900);
        fetchAdminData();
      } else {
        setIsAuthenticated(false);
      }
    });

    return () => {
      mounted = false;
    };
  }, [isOpen]);

  // Session timeout countdown timer
  useEffect(() => {
    if (!isAuthenticated || !isOpen) return;

    const timer = setInterval(() => {
      setSessionSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsAuthenticated(false);
          setErrorMessage('Session expired due to inactivity. Please log in again.');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isAuthenticated, isOpen]);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      // 1. Fetch Audit Trail
      const auditRes = await safeFetch('./api/audit.php?limit=60');
      if (auditRes.ok && auditRes.data?.logs) {
        setAuditLogs(auditRes.data.logs);
      }

      // 2. Fetch contact messages
      const msgRes = await safeFetch('./data/messages.json');
      if (msgRes.ok && Array.isArray(msgRes.data)) {
        setMessages(msgRes.data);
      }

      // 3. Fetch public comments/testimonials
      const commentsRes = await safeFetch('./api/comments.php');
      if (commentsRes.ok && Array.isArray(commentsRes.data?.data)) {
        setComments(commentsRes.data.data);
      }

      // 4. Fetch hobbies photo gallery
      const hobbiesRes = await fetchHobbiesGallery();
      if (hobbiesRes.ok) {
        setHobbyPhotos(hobbiesRes.data);
      }
    } catch (e) {
      console.error('Failed to load admin data:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setLoading(true);

    try {
      const res = await safeFetch('./api/auth.php?action=login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: sanitizeInput(username),
          password: password
        })
      });

      if (res.ok && res.data?.ok) {
        setIsAuthenticated(true);
        setPassword('');
        setRemainingAttempts(null);
        setIsLocked(false);
        setSessionSeconds(res.data.timeout_seconds || 900);
        window.dispatchEvent(new Event('admin-auth-changed'));
        fetchAdminData();
      } else {
        setErrorMessage(res.data?.message || 'Authentication failed.');
        if (res.data?.remaining_attempts !== undefined) {
          setRemainingAttempts(res.data.remaining_attempts);
        }
        if (res.data?.locked) {
          setIsLocked(true);
        }
      }
    } catch {
      setErrorMessage('Network or server error during authentication.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await safeFetch('./api/auth.php?action=logout');
    setIsAuthenticated(false);
    setPassword('');
    setAuditLogs([]);
    setMessages([]);
    setComments([]);
    setHobbyPhotos([]);
    window.dispatchEvent(new Event('admin-auth-changed'));
  };

  const handleDeleteHobby = async (id, title) => {
    if (!window.confirm(`Permanently delete hobby photo "${title}"?`)) {
      return;
    }
    setLoading(true);
    try {
      const res = await deleteHobbyPost(id);
      if (res.ok) {
        setHobbyPhotos(res.data);
      } else {
        alert(res.message || 'Failed to delete hobby photo.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteComment = async (id, author) => {
    if (!window.confirm(`Are you sure you want to permanently delete the comment by "${author}"?`)) {
      return;
    }
    setLoading(true);
    try {
      const res = await safeFetch('./api/comments.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'delete',
          id: id
        })
      });
      if (res.ok) {
        setComments((prev) => prev.filter((c) => String(c.id) !== String(id)));
        try {
          // Update localStorage cache as well
          const currentLocal = JSON.parse(localStorage.getItem('roche_portfolio_comments_real') || '[]');
          localStorage.setItem('roche_portfolio_comments_real', JSON.stringify(currentLocal.filter((c) => String(c.id) !== String(id))));
        } catch (e) {}
      } else {
        alert(res.data?.message || 'Failed to delete comment.');
      }
    } catch {
      alert('Network error while deleting comment.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const minutesLeft = Math.floor(sessionSeconds / 60);
  const secondsLeft = sessionSeconds % 60;

  const filteredLogs = auditLogs.filter((l) => {
    if (!filterQuery) return true;
    const q = filterQuery.toLowerCase();
    return (
      (l.action && l.action.toLowerCase().includes(q)) ||
      (l.user && l.user.toLowerCase().includes(q)) ||
      (l.ip && l.ip.toLowerCase().includes(q)) ||
      (l.details && l.details.toLowerCase().includes(q))
    );
  });

  const filteredComments = comments.filter((c) => {
    if (!filterQuery) return true;
    const q = filterQuery.toLowerCase();
    return (
      (c.name && c.name.toLowerCase().includes(q)) ||
      (c.content && c.content.toLowerCase().includes(q)) ||
      (c.date && c.date.toLowerCase().includes(q))
    );
  });

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label="Admin Security Console"
    >
      {/* Backdrop */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      {/* Main Container */}
      <div className="relative w-full max-w-4xl bg-[#F7F0EB] dark:bg-[#1A1624] text-[#2E3433] dark:text-[#FDF9F3] rounded-3xl border border-[#D5BFAE] dark:border-[#3D3550] shadow-2xl p-6 sm:p-8 z-10 max-h-[92vh] overflow-y-auto transition-colors">
        {/* Close Button */}
        <button
          onClick={onClose}
          type="button"
          className="absolute top-5 right-5 p-2 rounded-full bg-white/70 dark:bg-[#252033] hover:bg-white dark:hover:bg-[#2e273f] text-[#2E3433] dark:text-white border border-[#D5BFAE]/60 dark:border-[#3D3550] shadow-sm transition-all cursor-pointer z-20"
          title="Close (Esc)"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {!isAuthenticated ? (
          /* Login Form View */
          <div className="max-w-md mx-auto py-6 space-y-6">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-[#A96A75]/15 dark:bg-[#FF8C42]/15 text-[#A96A75] dark:text-[#FF8C42] flex items-center justify-center mx-auto border border-[#A96A75]/30">
                <Lock className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-black text-[#2E3433] dark:text-white">
                Admin Security Portal
              </h2>
              <p className="text-xs text-[#5F6650] dark:text-[#D4AFB9]">
                Authorized administrative access only. Session protected with rate limiting.
              </p>
            </div>

            {errorMessage && (
              <div className="p-3.5 rounded-2xl flex items-center gap-2.5 text-xs font-bold border bg-red-500/10 border-red-500 text-red-600 dark:text-red-400">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {remainingAttempts !== null && remainingAttempts < 5 && (
              <div className="text-[11px] text-amber-600 dark:text-amber-400 text-center font-bold">
                Remaining login attempts: {remainingAttempts} / 5
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#5F6650] dark:text-[#D4AFB9] flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" />
                  <span>Username</span>
                </label>
                <input
                  type="text"
                  required
                  disabled={isLocked || loading}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#D5BFAE] dark:border-[#3D3550] bg-white dark:bg-[#252033] text-xs text-[#2E3433] dark:text-white outline-none focus:border-[#A96A75] dark:focus:border-[#FF8C42]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#5F6650] dark:text-[#D4AFB9] flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Password</span>
                </label>
                <input
                  type="password"
                  required
                  disabled={isLocked || loading}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#D5BFAE] dark:border-[#3D3550] bg-white dark:bg-[#252033] text-xs text-[#2E3433] dark:text-white outline-none focus:border-[#A96A75] dark:focus:border-[#FF8C42]"
                />
              </div>

              <button
                type="submit"
                disabled={loading || isLocked}
                className="w-full py-3 rounded-xl bg-[#A96A75] hover:bg-[#955863] dark:bg-[#FF8C42] dark:hover:bg-[#E87A30] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer disabled:opacity-60"
              >
                <span>{loading ? 'Authenticating...' : 'Sign In Securely'}</span>
              </button>

              <div className="p-3 rounded-xl bg-[#F7F0EB] dark:bg-[#121018] text-[11px] text-[#5F6650] dark:text-[#D4AFB9] text-center font-mono">
                Default: <span className="font-bold text-[#2E3433] dark:text-white">roche_admin</span> / <span className="font-bold text-[#2E3433] dark:text-white">RocheAdmin2026!</span>
              </div>
            </form>
          </div>
        ) : (
          /* Authenticated Dashboard View */
          <div className="space-y-6 pt-2">
            {/* Header with Session Countdown */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#D5BFAE]/60 dark:border-[#3D3550]">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-[#6E8B7A] dark:text-[#4E6E5D]" />
                  <h2 className="text-lg sm:text-xl font-black text-[#2E3433] dark:text-white">
                    Security &amp; Audit Dashboard
                  </h2>
                </div>
                <p className="text-xs text-[#5F6650] dark:text-[#D4AFB9]">
                  Logged in as <strong className="text-[#2E3433] dark:text-white">roche_admin</strong>
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 text-xs font-mono font-bold">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Session: {minutesLeft}:{secondsLeft < 10 ? '0' : ''}{secondsLeft}</span>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 border border-red-500/20 text-xs font-bold transition-all cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Log Out</span>
                </button>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex flex-wrap items-center gap-2 bg-[#F7F0EB] dark:bg-[#121018] p-1.5 rounded-2xl border border-[#D5BFAE]/60 dark:border-[#3D3550]">
                <button
                  type="button"
                  onClick={() => setActiveTab('audit')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'audit'
                      ? 'bg-[#A96A75] dark:bg-[#FF8C42] text-white shadow-sm'
                      : 'text-[#5F6650] dark:text-[#D4AFB9] hover:text-[#2E3433] dark:hover:text-white'
                  }`}
                >
                  <Activity className="w-3.5 h-3.5" />
                  <span>Audit Trail ({auditLogs.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('messages')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'messages'
                      ? 'bg-[#A96A75] dark:bg-[#FF8C42] text-white shadow-sm'
                      : 'text-[#5F6650] dark:text-[#D4AFB9] hover:text-[#2E3433] dark:hover:text-white'
                  }`}
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Inquiries ({messages.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('comments')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'comments'
                      ? 'bg-[#A96A75] dark:bg-[#FF8C42] text-white shadow-sm'
                      : 'text-[#5F6650] dark:text-[#D4AFB9] hover:text-[#2E3433] dark:hover:text-white'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Comments ({comments.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('hobbies')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'hobbies'
                      ? 'bg-[#A96A75] dark:bg-[#FF8C42] text-white shadow-sm'
                      : 'text-[#5F6650] dark:text-[#D4AFB9] hover:text-[#2E3433] dark:hover:text-white'
                  }`}
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Hobbies ({hobbyPhotos.length})</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#5F6650] dark:text-[#D4AFB9]" />
                  <input
                    type="text"
                    value={filterQuery}
                    onChange={(e) => setFilterQuery(e.target.value)}
                    placeholder="Search logs/user..."
                    className="pl-8 pr-3 py-1.5 text-xs rounded-xl border border-[#D5BFAE] dark:border-[#3D3550] bg-[#F7F0EB]/60 dark:bg-[#121018] text-[#2E3433] dark:text-white outline-none w-36 sm:w-48"
                  />
                </div>
                <button
                  type="button"
                  onClick={fetchAdminData}
                  className="p-2 rounded-xl border border-[#D5BFAE] dark:border-[#3D3550] bg-[#F7F0EB] dark:bg-[#121018] hover:bg-black/5 text-[#2E3433] dark:text-white cursor-pointer"
                  title="Refresh data"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>

            {/* Tab 1: Audit Trail */}
            {activeTab === 'audit' && (
              <div className="space-y-2">
                <div className="max-h-[50vh] overflow-y-auto rounded-2xl border border-[#D5BFAE]/60 dark:border-[#3D3550] bg-[#F7F0EB]/30 dark:bg-[#121018]/40">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-[#D5BFAE]/60 dark:border-[#3D3550] bg-black/5 dark:bg-white/5 text-[#5F6650] dark:text-[#D4AFB9]">
                        <th className="p-3 font-bold">Time</th>
                        <th className="p-3 font-bold">User</th>
                        <th className="p-3 font-bold">Action</th>
                        <th className="p-3 font-bold">IP</th>
                        <th className="p-3 font-bold">Status</th>
                        <th className="p-3 font-bold">Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D5BFAE]/30 dark:divide-[#3D3550]/40 font-mono text-[11px]">
                      {filteredLogs.length > 0 ? (
                        filteredLogs.map((log) => (
                          <tr key={log.id} className="hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                            <td className="p-3 whitespace-nowrap text-[#5F6650] dark:text-[#D4AFB9]">
                              {log.timestamp}
                            </td>
                            <td className="p-3 font-bold text-[#2E3433] dark:text-white">
                              {log.user || 'Anonymous'}
                            </td>
                            <td className="p-3 font-semibold text-[#A96A75] dark:text-[#FF8C42]">
                              {log.action}
                            </td>
                            <td className="p-3 text-[#5F6650] dark:text-[#D4AFB9]">
                              {log.ip}
                            </td>
                            <td className="p-3">
                              <span
                                className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                  log.status === 'SUCCESS'
                                    ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                                    : log.status === 'BLOCKED' || log.status === 'SECURITY_ALERT'
                                    ? 'bg-red-500/15 text-red-600 dark:text-red-400'
                                    : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                                }`}
                              >
                                {log.status}
                              </span>
                            </td>
                            <td className="p-3 text-[#2E3433] dark:text-[#FDF9F3] max-w-xs truncate" title={log.details}>
                              {log.details || '—'}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={6} className="p-6 text-center text-[#5F6650] dark:text-[#D4AFB9]">
                            No audit trail logs found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Tab 2: Received Inquiries */}
            {activeTab === 'messages' && (
              <div className="space-y-3 max-h-[50vh] overflow-y-auto">
                {messages.length > 0 ? (
                  messages.map((m) => (
                    <div
                      key={m.id}
                      className="p-4 rounded-2xl bg-white dark:bg-[#121018] border border-[#D5BFAE]/60 dark:border-[#3D3550] shadow-sm space-y-2"
                    >
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="font-bold text-xs sm:text-sm text-[#2E3433] dark:text-white">
                          {m.name} <span className="text-[#5F6650] dark:text-[#D4AFB9] font-normal">({m.email})</span>
                        </div>
                        <span className="text-[10px] text-[#5F6650] dark:text-[#D4AFB9] font-mono">
                          {m.timestamp}
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-[#A96A75] dark:text-[#FF8C42]">
                        Subject: {m.subject}
                      </div>
                      <p className="text-xs text-[#2E3433] dark:text-[#FDF9F3] bg-[#F7F0EB]/60 dark:bg-[#1E1A29] p-3 rounded-xl border border-[#D5BFAE]/40 dark:border-[#3D3550]/60 whitespace-pre-wrap">
                        {m.message}
                      </p>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-xs text-[#5F6650] dark:text-[#D4AFB9] border border-dashed border-[#D5BFAE] dark:border-[#3D3550] rounded-2xl">
                    No received messages yet.
                  </div>
                )}
              </div>
            )}

            {/* Tab 3: Comments & Testimonials Management */}
            {activeTab === 'comments' && (
              <div className="space-y-3 max-h-[50vh] overflow-y-auto">
                {filteredComments.length > 0 ? (
                  filteredComments.map((c) => (
                    <div
                      key={c.id}
                      className="p-4 rounded-2xl bg-white dark:bg-[#121018] border border-[#D5BFAE]/60 dark:border-[#3D3550] shadow-sm space-y-3"
                    >
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div>
                          <div className="font-bold text-xs sm:text-sm text-[#2E3433] dark:text-white">
                            {c.name}
                          </div>
                          <span className="text-[10px] text-[#5F6650] dark:text-[#D4AFB9] font-mono">
                            {c.date || 'Recent'} • IP: {c.ip || '—'}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-0.5 text-amber-400">
                            {Array.from({ length: c.rating || 5 }).map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 fill-current" />
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteComment(c.id, c.name)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 text-xs font-bold transition-all cursor-pointer"
                            title="Permanently remove this comment"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>

                      <p className="text-xs text-[#2E3433] dark:text-[#FDF9F3] bg-[#F7F0EB]/60 dark:bg-[#1E1A29] p-3 rounded-xl border border-[#D5BFAE]/40 dark:border-[#3D3550]/60 whitespace-pre-wrap break-words">
                        "{c.content}"
                      </p>

                      {c.attachment && (
                        <div className="pt-1">
                          {c.attachment.type && c.attachment.type.startsWith('image/') ? (
                            <img
                              src={c.attachment.url}
                              alt="Attachment"
                              className="max-h-28 rounded-lg object-contain border border-[#D5BFAE]/40 dark:border-[#3D3550]"
                            />
                          ) : (
                            <a
                              href={c.attachment.url}
                              download={c.attachment.name}
                              className="inline-flex items-center gap-1.5 text-xs text-[#A96A75] dark:text-[#FF8C42] hover:underline"
                            >
                              <FileText className="w-3.5 h-3.5" />
                              <span>{c.attachment.name}</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-xs text-[#5F6650] dark:text-[#D4AFB9] border border-dashed border-[#D5BFAE] dark:border-[#3D3550] rounded-2xl">
                    No comments found matching your filter.
                  </div>
                )}
              </div>
            )}

            {/* Tab 4: Hobbies Photo Gallery Management */}
            {activeTab === 'hobbies' && (
              <div className="space-y-5 max-h-[56vh] overflow-y-auto pr-1">
                <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#121018] border border-[#D5BFAE]/60 dark:border-[#3D3550] shadow-sm space-y-3">
                  <div className="font-bold text-xs sm:text-sm text-[#2E3433] dark:text-white">
                    Add New Hobby Activity Photo
                  </div>
                  <HobbyAddForm
                    onSuccess={(updatedList) => {
                      setHobbyPhotos(updatedList);
                    }}
                  />
                </div>

                {hobbyPhotos.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {hobbyPhotos.map((item) => (
                      <div
                        key={item.id}
                        className="p-3 rounded-2xl bg-white dark:bg-[#121018] border border-[#D5BFAE]/60 dark:border-[#3D3550] shadow-sm flex flex-col justify-between gap-2 min-w-0"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#A96A75]/15 text-[#A96A75] dark:bg-[#FF8C42]/20 dark:text-[#FF8C42]">
                              {item.category}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleDeleteHobby(item.id, item.title)}
                              className="p-1 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 cursor-pointer shrink-0"
                              title="Delete photo"
                              aria-label={`Delete ${item.title}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <div className="font-bold text-xs text-[#2E3433] dark:text-white truncate">
                            {item.title}
                          </div>
                          <div className="text-[10px] text-[#5F6650] dark:text-[#D4AFB9] font-mono truncate">
                            {item.date}
                          </div>
                        </div>
                        <div className="rounded-xl overflow-hidden aspect-[4/3] bg-[#F7F0EB] dark:bg-[#1E1A29]">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 text-center text-xs text-[#5F6650] dark:text-[#D4AFB9] border border-dashed border-[#D5BFAE] dark:border-[#3D3550] rounded-2xl">
                    No hobby photos uploaded yet. Use the form above to add one.
                  </div>
                )}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
