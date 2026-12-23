import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

// Ensure deterministic object URL mocks for JSDOM
let blobCounter = 0;

if (!URL.createObjectURL) {
  URL.createObjectURL = vi.fn();
}
if (!URL.revokeObjectURL) {
  URL.revokeObjectURL = vi.fn();
}
if (typeof window !== 'undefined' && window.HTMLMediaElement) {
  window.HTMLMediaElement.prototype.play = vi.fn(() => Promise.resolve());
  window.HTMLMediaElement.prototype.pause = vi.fn();
}

beforeEach(() => {
  blobCounter = 0;
  vi.spyOn(URL, 'createObjectURL').mockImplementation(() => {
    blobCounter += 1;
    return `blob:http://localhost/mock-photo-${blobCounter}`;
  });
  vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});
  window.sessionStorage.clear();
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
