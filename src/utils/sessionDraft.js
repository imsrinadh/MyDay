/**
 * LITTLE MOMENTS — REFRESH-SAFE SESSION DRAFT STORAGE
 *
 * Architecture & Limitations (§6):
 * - Uses `sessionStorage` (never `localStorage`) for temporary draft persistence
 *   within the current browser tab session.
 * - Never sends images to external services.
 * - Stores a bounded, downscaled thumbnail data URL (max 900px, <= 1.2 MB) when
 *   possible so a page refresh preserves the live preview safely.
 * - If the browser enforces a tighter storage quota or canvas is unavailable,
 *   falls back cleanly to metadata-only persistence and reports the limitation
 *   without throwing or losing text fields/preferences.
 */

const SESSION_DRAFT_KEY = 'little_moments_phase1_draft_v1';
const MAX_SESSION_IMAGE_CHARS = 1_200_000; // ~1.2 MB text budget inside sessionStorage
const MAX_PREVIEW_DIMENSION = 900;

/**
 * Generates a bounded data URL thumbnail suitable for sessionStorage refresh recovery.
 * Returns null if the environment cannot process images (e.g., non-browser tests)
 * or if the encoded image exceeds the safe quota budget.
 *
 * @param {File} file
 * @returns {Promise<string | null>}
 */
export function createRefreshSafePreviewDataUrl(file) {
  return new Promise((resolve) => {
    if (
      !file ||
      typeof window === 'undefined' ||
      typeof FileReader === 'undefined'
    ) {
      resolve(null);
      return;
    }

    const reader = new FileReader();

    reader.onerror = () => resolve(null);
    reader.onload = () => {
      const rawResult = typeof reader.result === 'string' ? reader.result : null;
      if (!rawResult) {
        resolve(null);
        return;
      }

      // If already small enough, store directly without canvas re-encoding.
      if (rawResult.length <= MAX_SESSION_IMAGE_CHARS) {
        resolve(rawResult);
        return;
      }

      // Otherwise attempt gentle downscaling so refresh recovery stays within quota.
      if (typeof Image === 'undefined' || typeof document === 'undefined') {
        resolve(null);
        return;
      }

      const img = new Image();
      img.onerror = () => resolve(null);
      img.onload = () => {
        try {
          const scale = Math.min(
            1,
            MAX_PREVIEW_DIMENSION / Math.max(img.width || 1, img.height || 1)
          );
          const width = Math.max(1, Math.round(img.width * scale));
          const height = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(null);
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL('image/jpeg', 0.82);
          resolve(compressed.length <= MAX_SESSION_IMAGE_CHARS ? compressed : null);
        } catch {
          resolve(null);
        }
      };
      img.src = rawResult;
    };

    reader.readAsDataURL(file);
  });
}

/**
 * Persists the current draft safely to sessionStorage.
 *
 * @param {object} payload
 * @returns {{ saved: boolean, imageCached: boolean, reason?: string }}
 */
export function saveSessionDraft(payload) {
  if (typeof window === 'undefined' || !window.sessionStorage) {
    return { saved: false, imageCached: false, reason: 'unavailable' };
  }

  try {
    const serialized = JSON.stringify(payload);
    window.sessionStorage.setItem(SESSION_DRAFT_KEY, serialized);
    return {
      saved: true,
      imageCached: Boolean(payload.photoDataUrl),
    };
  } catch {
    // Quota exceeded or privacy mode: retry without the inline preview data URL.
    try {
      const metadataOnly = {
        ...payload,
        photoDataUrl: null,
        imageCacheSkippedDueToQuota: Boolean(payload.originalFilename),
      };
      window.sessionStorage.setItem(SESSION_DRAFT_KEY, JSON.stringify(metadataOnly));
      return { saved: true, imageCached: false, reason: 'quota_exceeded' };
    } catch {
      return { saved: false, imageCached: false, reason: 'storage_blocked' };
    }
  }
}

/**
 * Loads any previously saved session draft.
 */
export function loadSessionDraft() {
  if (typeof window === 'undefined' || !window.sessionStorage) {
    return null;
  }

  try {
    const raw = window.sessionStorage.getItem(SESSION_DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearSessionDraft() {
  if (typeof window === 'undefined' || !window.sessionStorage) {
    return;
  }
  try {
    window.sessionStorage.removeItem(SESSION_DRAFT_KEY);
  } catch {
    // Ignore storage removal errors
  }
}
