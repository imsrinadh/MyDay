/**
 * LITTLE MOMENTS — INPUT & FILE VALIDATION
 *
 * Pure validation utilities shared by UI components, hooks, and tests.
 */

export const ALLOWED_IMAGE_MIME_TYPES = Object.freeze([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

export const ALLOWED_IMAGE_EXTENSIONS = Object.freeze([
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
]);

export const PHOTO_ACCEPT_ATTRIBUTE = '.jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp';

export const MAX_PHOTO_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
export const MAX_PHOTO_SIZE_LABEL = '10 MB';
export const MAX_RECIPIENT_NAME_LENGTH = 48;

/**
 * Validates an uploaded recipient photograph file.
 * Supports JPG, JPEG, PNG, and WEBP up to 10 MB.
 *
 * @param {File | null | undefined} file
 * @returns {{ valid: boolean, error: string | null }}
 */
export function validatePhotoFile(file) {
  if (!file) {
    return {
      valid: false,
      error: 'Please choose a photograph in JPG, JPEG, PNG, or WEBP format.',
    };
  }

  const fileName = typeof file.name === 'string' ? file.name.toLowerCase() : '';
  const mimeType = typeof file.type === 'string' ? file.type.toLowerCase() : '';

  const hasAllowedExtension = ALLOWED_IMAGE_EXTENSIONS.some((ext) =>
    fileName.endsWith(ext)
  );
  const hasAllowedMime = ALLOWED_IMAGE_MIME_TYPES.includes(mimeType);

  // Reject if MIME is present and disallowed, or if neither MIME nor extension matches.
  if ((mimeType && !hasAllowedMime) || (!mimeType && !hasAllowedExtension)) {
    return {
      valid: false,
      error:
        'That file format is not supported. Please choose a JPG, JPEG, PNG, or WEBP photograph.',
    };
  }

  if (!hasAllowedExtension && !hasAllowedMime) {
    return {
      valid: false,
      error:
        'Please select an image file ending in .jpg, .jpeg, .png, or .webp.',
    };
  }

  if (typeof file.size !== 'number' || file.size <= 0) {
    return {
      valid: false,
      error: 'This image file appears to be empty. Please choose another photograph.',
    };
  }

  if (file.size > MAX_PHOTO_SIZE_BYTES) {
    return {
      valid: false,
      error: `Please choose a photograph smaller than ${MAX_PHOTO_SIZE_LABEL}.`,
    };
  }

  return { valid: true, error: null };
}

/**
 * Trims leading and trailing whitespace while collapsing nothing internal.
 *
 * @param {string} rawName
 * @returns {string}
 */
export function normalizeRecipientName(rawName) {
  return typeof rawName === 'string' ? rawName.trim() : '';
}

/**
 * Validates the recipient's name or nickname.
 * Rejects empty or whitespace-only values.
 *
 * @param {string} rawName
 * @returns {{ valid: boolean, trimmed: string, error: string | null }}
 */
export function validateRecipientName(rawName) {
  const trimmed = normalizeRecipientName(rawName);

  if (!trimmed) {
    return {
      valid: false,
      trimmed: '',
      error: 'Please enter their name or nickname so we can personalize their story.',
    };
  }

  if (trimmed.length > MAX_RECIPIENT_NAME_LENGTH) {
    return {
      valid: false,
      trimmed,
      error: `Please keep the name within ${MAX_RECIPIENT_NAME_LENGTH} characters.`,
    };
  }

  return { valid: true, trimmed, error: null };
}

/**
 * Formats byte sizes into a calm, readable string for photo metadata.
 *
 * @param {number} bytes
 * @returns {string}
 */
export function formatFileSize(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
