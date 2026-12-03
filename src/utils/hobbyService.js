import { safeFetch } from './apiClient';

export const HOBBY_CATEGORIES = ['Cooking', 'Traveling', 'Gym', 'Hiking'];

/**
 * Extracts a clean place name or coordinate string from user input or a pasted Google Maps URL.
 */
export function normalizeMapQuery(rawLocation) {
  const value = String(rawLocation || '').trim();
  if (!value) return '';

  const atMatch = value.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
  if (atMatch) {
    return `${atMatch[1]}, ${atMatch[2]}`;
  }

  if (/^https?:\/\//i.test(value)) {
    try {
      const parsed = new URL(value);
      const q = parsed.searchParams.get('q') || parsed.searchParams.get('query');
      if (q) return q.trim();
    } catch {
      // Fall through to raw string
    }
  }

  return value;
}

export function buildLiveMapEmbedUrl(location) {
  const q = normalizeMapQuery(location);
  if (!q) return '';
  return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=13&output=embed`;
}

export function buildLiveMapExternalUrl(location) {
  const q = normalizeMapQuery(location);
  if (!q) return '';
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

/**
 * Formats the current local date and time as "Dec 1, 2026 • 7:45 PM".
 */
export function formatNowDateTime(dateObj = new Date()) {
  const datePart = dateObj.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  const timePart = dateObj.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  return `${datePart} • ${timePart}`;
}

/**
 * Compresses an uploaded image File into a retina-sized WebP/JPEG data URL
 * so mobile camera photos upload quickly without server payload issues.
 */
export function compressHobbyImage(file, maxDimension = 1000, quality = 0.84) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('Please select a valid image file (JPG, PNG, or WEBP).'));
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      reject(new Error('Image file is too large (max 15MB).'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read the image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Could not decode the selected image.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);

        let output = canvas.toDataURL('image/webp', quality);
        if (!output.startsWith('data:image/webp')) {
          output = canvas.toDataURL('image/jpeg', quality);
        }
        resolve(output);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export async function fetchHobbiesGallery() {
  const res = await safeFetch('./api/hobbies.php');
  if (res.ok && res.data?.ok) {
    return {
      ok: true,
      data: Array.isArray(res.data.data) ? res.data.data : [],
      isAdmin: Boolean(res.data.is_admin),
    };
  }
  return { ok: false, data: [], isAdmin: false, message: res.message };
}

export async function addHobbyPost(payload) {
  const res = await safeFetch('./api/hobbies.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'add',
      ...payload,
    }),
  });

  if (res.ok && res.data?.ok) {
    window.dispatchEvent(new Event('hobbies-updated'));
    return { ok: true, data: res.data.data || [] };
  }
  return { ok: false, message: res.data?.message || res.message || 'Failed to add hobby photo.' };
}

export async function deleteHobbyPost(id) {
  const res = await safeFetch('./api/hobbies.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'delete',
      id,
    }),
  });

  if (res.ok && res.data?.ok) {
    window.dispatchEvent(new Event('hobbies-updated'));
    return { ok: true, data: res.data.data || [] };
  }
  return { ok: false, message: res.data?.message || res.message || 'Failed to delete hobby photo.' };
}
