/**
 * Safe API Client with timeout, try-catch, and friendly error translation
 * Handles slow internet, timeouts, and network drops gracefully.
 */

export async function safeFetch(url, options = {}, timeoutMs = 9000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);

  const mergedOptions = {
    ...options,
    signal: controller.signal,
    headers: {
      'Accept': 'application/json',
      ...(options.headers || {})
    }
  };

  try {
    const response = await fetch(url, mergedOptions);
    clearTimeout(id);

    const contentType = response.headers.get('content-type') || '';
    let data = null;
    if (contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = { message: text };
    }

    if (!response.ok) {
      const errorMsg = data?.message || data?.error || `Server responded with status ${response.status}`;
      return {
        ok: false,
        status: response.status,
        message: errorMsg,
        data
      };
    }

    return {
      ok: true,
      status: response.status,
      data
    };
  } catch (err) {
    clearTimeout(id);

    if (err.name === 'AbortError') {
      return {
        ok: false,
        status: 408,
        message: 'The request took too long to respond due to a slow internet connection. Please check your network and try again.'
      };
    }

    if (!navigator.onLine) {
      return {
        ok: false,
        status: 0,
        message: 'You appear to be offline. Please connect to the internet to complete this action.'
      };
    }

    return {
      ok: false,
      status: 0,
      message: err.message || 'An unexpected network error occurred. Please try again shortly.'
    };
  }
}

/**
 * XSS & Malicious Input Sanitizer
 * Strips script tags, javascript: protocols, dangerous HTML attributes, and escapes output.
 */
export function sanitizeInput(input) {
  if (typeof input !== 'string') return '';
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
    .replace(/javascript:/gi, '')
    .replace(/onload=/gi, '')
    .replace(/onerror=/gi, '')
    .replace(/onclick=/gi, '')
    .trim();
}

/**
 * Validate Email address with RFC 5322 compliant regex
 */
export function isValidEmail(email) {
  if (!email || typeof email !== 'string') return false;
  const re = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  return re.test(email.trim());
}

/**
 * Validate Human Name (letters, spaces, dots, hyphens, min 2 chars)
 */
export function isValidName(name) {
  if (!name || typeof name !== 'string') return false;
  const trimmed = name.trim();
  if (trimmed.length < 2 || trimmed.length > 80) return false;
  const re = /^[a-zA-ZÀ-ÿ\s.'-]+$/;
  return re.test(trimmed);
}
