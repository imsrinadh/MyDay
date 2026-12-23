import { describe, expect, it } from 'vitest';
import {
  MAX_PHOTO_SIZE_BYTES,
  normalizeRecipientName,
  validatePhotoFile,
  validateRecipientName,
} from '../utils/validation';

describe('validatePhotoFile', () => {
  it('accepts JPG, JPEG, PNG, and WEBP files within size limit', () => {
    const validFiles = [
      new File(['abc'], 'portrait.jpg', { type: 'image/jpeg' }),
      new File(['abc'], 'portrait.jpeg', { type: 'image/jpeg' }),
      new File(['abc'], 'portrait.png', { type: 'image/png' }),
      new File(['abc'], 'portrait.webp', { type: 'image/webp' }),
    ];

    for (const file of validFiles) {
      expect(validatePhotoFile(file)).toEqual({ valid: true, error: null });
    }
  });

  it('rejects unsupported file formats such as GIF, SVG, or PDF', () => {
    const gif = new File(['abc'], 'anim.gif', { type: 'image/gif' });
    const pdf = new File(['abc'], 'doc.pdf', { type: 'application/pdf' });
    const svg = new File(['<svg/>'], 'icon.svg', { type: 'image/svg+xml' });

    expect(validatePhotoFile(gif).valid).toBe(false);
    expect(validatePhotoFile(pdf).valid).toBe(false);
    expect(validatePhotoFile(svg).valid).toBe(false);
  });

  it('rejects files larger than 10 MB', () => {
    const bigFile = new File(['x'], 'huge.jpg', { type: 'image/jpeg' });
    Object.defineProperty(bigFile, 'size', { value: MAX_PHOTO_SIZE_BYTES + 1 });

    const result = validatePhotoFile(bigFile);
    expect(result.valid).toBe(false);
    expect(result.error).toMatch(/10 MB/i);
  });

  it('rejects empty 0-byte files', () => {
    const emptyFile = new File([], 'empty.png', { type: 'image/png' });
    expect(validatePhotoFile(emptyFile).valid).toBe(false);
  });
});

describe('validateRecipientName', () => {
  it('rejects empty and whitespace-only values', () => {
    expect(validateRecipientName('').valid).toBe(false);
    expect(validateRecipientName('   \t\n  ').valid).toBe(false);
  });

  it('trims leading and trailing whitespace while preserving valid names', () => {
    expect(normalizeRecipientName('  Ananya  ')).toBe('Ananya');
    expect(validateRecipientName('  Little Sunshine  ')).toEqual({
      valid: true,
      trimmed: 'Little Sunshine',
      error: null,
    });
  });

  it('rejects names exceeding 48 characters', () => {
    const longName = 'A'.repeat(49);
    expect(validateRecipientName(longName).valid).toBe(false);
  });
});
