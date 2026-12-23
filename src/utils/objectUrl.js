/**
 * LITTLE MOMENTS — LOCAL OBJECT URL LIFECYCLE HELPERS
 *
 * Ensures uploaded recipient photos use local browser object URLs only,
 * and revokes blob URLs promptly on replacement, removal, or unmount.
 */

export function isBlobObjectUrl(url) {
  return typeof url === 'string' && url.startsWith('blob:');
}

export function createPhotoObjectUrl(file) {
  if (!file || typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') {
    return null;
  }
  return URL.createObjectURL(file);
}

export function revokePhotoObjectUrl(url) {
  if (isBlobObjectUrl(url) && typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
    URL.revokeObjectURL(url);
  }
}
