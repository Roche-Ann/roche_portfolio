import React, { useState } from 'react';
import { Send, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';
import { safeFetch, sanitizeInput, isValidEmail, isValidName } from '../../utils/apiClient';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  // Field validation function
  const validate = () => {
    const errs = {};

    const cleanName = sanitizeInput(name);
    if (!cleanName) {
      errs.name = 'Full name is required.';
    } else if (!isValidName(cleanName)) {
      errs.name = 'Please enter a valid name (letters and spaces only, min 2 characters).';
    }

    const cleanEmail = email.trim();
    if (!cleanEmail) {
      errs.email = 'Email address is required.';
    } else if (!isValidEmail(cleanEmail)) {
      errs.email = 'Please provide a valid email format (e.g., name@example.com).';
    }

    const cleanSubject = sanitizeInput(subject);
    if (!cleanSubject) {
      errs.subject = 'Subject is required.';
    } else if (cleanSubject.length < 3) {
      errs.subject = 'Subject must be at least 3 characters.';
    } else if (cleanSubject.length > 120) {
      errs.subject = 'Subject must not exceed 120 characters.';
    }

    const cleanMsg = sanitizeInput(message);
    if (!cleanMsg) {
      errs.message = 'Message content is required.';
    } else if (cleanMsg.length < 10) {
      errs.message = 'Please provide a more descriptive message (at least 10 characters).';
    } else if (cleanMsg.length > 2500) {
      errs.message = 'Message cannot exceed 2500 characters.';
    }

    return errs;
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const currentErrors = validate();
    setErrors(currentErrors);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Mark all as touched to trigger any validation messages
    setTouched({ name: true, email: true, subject: true, message: true });
    const currentErrors = validate();
    setErrors(currentErrors);

    if (Object.keys(currentErrors).length > 0) {
      setStatusMessage({
        type: 'error',
        text: 'Please correct the highlighted fields before submitting.'
      });
      return;
    }

    setIsSubmitting(true);
    setStatusMessage(null);

    // Sanitize values against XSS before submission
    const sanitizedData = {
      name: sanitizeInput(name),
      email: email.trim().toLowerCase(),
      subject: sanitizeInput(subject),
      message: sanitizeInput(message)
    };

    try {
      // 1. Submit to local PHP backend with SQL/XSS prevention & audit logging
      const localForm = new FormData();
      localForm.append('name', sanitizedData.name);
      localForm.append('email', sanitizedData.email);
      localForm.append('subject', sanitizedData.subject);
      localForm.append('message', sanitizedData.message);

      const localRes = await safeFetch('./send_message.php', {
        method: 'POST',
        body: localForm
      }, 7000);

      // 2. Also submit to Formspree for inbox notification
      const formspreeRes = await safeFetch('https://formspree.io/f/xqpqgvag', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sanitizedData)
      }, 8000);

      if (localRes.ok || formspreeRes.ok) {
        setStatusMessage({
          type: 'success',
          text: `Mabuhay! Thank you, ${sanitizedData.name}. Your message was securely delivered to Roche-Ann.`
        });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        setTouched({});
        setErrors({});
      } else {
        setStatusMessage({
          type: 'error',
          text: localRes.message || formspreeRes.message || 'Unable to send message right now. Please email directly to roche.mapait@gmail.com'
        });
      }
    } catch (err) {
      console.error('Contact submission error:', err);
      setStatusMessage({
        type: 'error',
        text: 'A connection issue occurred. Please email directly to roche.mapait@gmail.com'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white dark:bg-[#1E1A29] p-6 sm:p-8 rounded-3xl border border-[#D5BFAE] dark:border-[#3D3550] shadow-xl">
      <div className="mb-6 space-y-1">
        <div className="flex items-center justify-between">
          <h3 className="text-xl sm:text-2xl font-black text-[#2E3433] dark:text-white">
            send a message
          </h3>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Secure &amp; Validated</span>
          </span>
        </div>
        <p className="text-xs sm:text-sm text-[#5F6650] dark:text-[#D4AFB9]">
          Fill in the details below and your inquiry will be delivered to Roche-Ann's inbox.
        </p>
      </div>

      {statusMessage && (
        <div
          className={`mb-6 p-4 rounded-2xl flex items-center gap-3 text-xs font-bold border transition-all ${
            statusMessage.type === 'success'
              ? 'bg-[#6E8B7A]/15 border-[#6E8B7A] text-[#2E3433] dark:text-white'
              : 'bg-red-500/10 border-red-500 text-red-600 dark:text-red-400'
          }`}
        >
          {statusMessage.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-[#6E8B7A] shrink-0" />
          ) : (
            <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Full Name */}
        <div>
          <label className="block text-xs font-bold text-[#2E3433] dark:text-[#FDF9F3] mb-1">
            Your Full Name *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (touched.name) setErrors(validate());
            }}
            onBlur={() => handleBlur('name')}
            placeholder="e.g. Maria Santos"
            className={`w-full px-4 py-3 rounded-xl border ${
              touched.name && errors.name
                ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500/30'
                : 'border-[#D5BFAE] dark:border-[#3D3550] focus:border-[#A96A75] dark:focus:border-[#FF8C42]'
            } bg-[#F7F0EB]/60 dark:bg-[#121018] text-[#2E3433] dark:text-white text-xs outline-none transition-colors`}
          />
          {touched.name && errors.name && (
            <p className="mt-1 text-[11px] font-semibold text-red-500">{errors.name}</p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label className="block text-xs font-bold text-[#2E3433] dark:text-[#FDF9F3] mb-1">
            Email Address *
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (touched.email) setErrors(validate());
            }}
            onBlur={() => handleBlur('email')}
            placeholder="maria.santos@company.com"
            className={`w-full px-4 py-3 rounded-xl border ${
              touched.email && errors.email
                ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500/30'
                : 'border-[#D5BFAE] dark:border-[#3D3550] focus:border-[#A96A75] dark:focus:border-[#FF8C42]'
            } bg-[#F7F0EB]/60 dark:bg-[#121018] text-[#2E3433] dark:text-white text-xs outline-none transition-colors`}
          />
          {touched.email && errors.email && (
            <p className="mt-1 text-[11px] font-semibold text-red-500">{errors.email}</p>
          )}
        </div>

        {/* Subject */}
        <div>
          <label className="block text-xs font-bold text-[#2E3433] dark:text-[#FDF9F3] mb-1">
            Subject *
          </label>
          <input
            type="text"
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              if (touched.subject) setErrors(validate());
            }}
            onBlur={() => handleBlur('subject')}
            placeholder="e.g. Full-Stack Developer Opportunity / Project Inquiry"
            className={`w-full px-4 py-3 rounded-xl border ${
              touched.subject && errors.subject
                ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500/30'
                : 'border-[#D5BFAE] dark:border-[#3D3550] focus:border-[#A96A75] dark:focus:border-[#FF8C42]'
            } bg-[#F7F0EB]/60 dark:bg-[#121018] text-[#2E3433] dark:text-white text-xs outline-none transition-colors`}
          />
          {touched.subject && errors.subject && (
            <p className="mt-1 text-[11px] font-semibold text-red-500">{errors.subject}</p>
          )}
        </div>

        {/* Message */}
        <div>
          <label className="block text-xs font-bold text-[#2E3433] dark:text-[#FDF9F3] mb-1">
            Message *
          </label>
          <textarea
            rows={4}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (touched.message) setErrors(validate());
            }}
            onBlur={() => handleBlur('message')}
            placeholder="Describe your project, team requirements, or position..."
            className={`w-full px-4 py-3 rounded-xl border ${
              touched.message && errors.message
                ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500/30'
                : 'border-[#D5BFAE] dark:border-[#3D3550] focus:border-[#A96A75] dark:focus:border-[#FF8C42]'
            } bg-[#F7F0EB]/60 dark:bg-[#121018] text-[#2E3433] dark:text-white text-xs outline-none transition-colors`}
          ></textarea>
          {touched.message && errors.message && (
            <p className="mt-1 text-[11px] font-semibold text-red-500">{errors.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 min-h-[44px] rounded-xl bg-[#A96A75] hover:bg-[#955863] dark:bg-[#FF8C42] dark:hover:bg-[#E87A30] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer disabled:opacity-60 touch-manipulation"
        >
          <span>{isSubmitting ? 'Verifying & Sending...' : 'Send Message to Roche-Ann'}</span>
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
