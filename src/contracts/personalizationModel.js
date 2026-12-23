/**
 * LITTLE MOMENTS — PERSONALIZATION DATA MODEL & API CONTRACT
 *
 * Canonical state structure for Phase 1 local draft and future FastAPI + PostgreSQL integration.
 */

export const PERSISTENCE_STATUS = Object.freeze({
  LOCAL_DRAFT_ONLY: 'local_draft_only',
  READY_FOR_PHASE_2: 'ready_for_phase_2_handoff',
});

export const DEFAULT_EXPERIENCE_PREFERENCES = Object.freeze({
  backgroundMusic: true,
  soundEffects: true,
  animatedSurprises: true,
  optionalPhotoMemories: false,
});

/**
 * Descriptor metadata for Section E (Experience Preferences).
 * Used to keep UI labels, future backend flags, and accessibility descriptions aligned.
 */
export const EXPERIENCE_PREFERENCE_ITEMS = Object.freeze([
  {
    key: 'backgroundMusic',
    label: 'Background music',
    description: 'Gentle birthday waltz instrumental throughout the five-stage journey.',
    futureNote: 'Includes play, pause, mute, and volume controls.',
  },
  {
    key: 'soundEffects',
    label: 'Sound effects',
    description: 'Soft chimes and tactile pops for balloons, envelope, and gift reveal.',
    futureNote: 'Tied to recipient interaction controls.',
  },
  {
    key: 'animatedSurprises',
    label: 'Animated surprises',
    description: 'Delicate petals, floating accents, and storybook transitions.',
    futureNote: 'Respects recipient reduced-motion settings.',
  },
  {
    key: 'optionalPhotoMemories',
    label: 'Optional photo memories',
    description: 'Include extra keepsake snapshots alongside your birthday letter.',
    futureNote: 'Displayed only when memory photos are added.',
  },
]);

export const MAX_PHOTO_MEMORIES = 6;
export const MAX_MEMORY_CAPTION_LENGTH = 80;

/**
 * Creates a fresh local personalization draft object.
 */
export function createEmptyPersonalizationDraft() {
  return {
    recipientName: '',
    photo: {
      file: null,
      previewUrl: null,
      originalFilename: '',
      mimeType: '',
      sizeBytes: 0,
      sourceKind: null, // 'object_url' | 'session_data_url' | null
    },
    preferences: { ...DEFAULT_EXPERIENCE_PREFERENCES },
    photoMemories: [],
    draftCreatedAt: null,
    persistenceStatus: PERSISTENCE_STATUS.LOCAL_DRAFT_ONLY,
  };
}

/**
 * Future FastAPI integration payload contract (multipart metadata shape).
 * Does NOT submit to any network endpoint yet.
 *
 * @param {ReturnType<typeof createEmptyPersonalizationDraft>} draft
 */
export function buildFutureSubmissionContract(draft) {
  return {
    recipient_name: draft.recipientName.trim(),
    original_filename: draft.photo.originalFilename || null,
    mime_type: draft.photo.mimeType || null,
    size_bytes: draft.photo.sizeBytes || 0,
    preferences: {
      background_music: Boolean(draft.preferences.backgroundMusic),
      sound_effects: Boolean(draft.preferences.soundEffects),
      animated_surprises: Boolean(draft.preferences.animatedSurprises),
      optional_photo_memories: Boolean(draft.preferences.optionalPhotoMemories),
    },
    photo_memories: Array.isArray(draft.photoMemories)
      ? draft.photoMemories.map((item, index) => ({
          order: index + 1,
          original_filename: item.originalFilename || null,
          mime_type: item.mimeType || null,
          size_bytes: item.sizeBytes || 0,
          caption: item.caption || '',
        }))
      : [],
    client_draft_created_at: draft.draftCreatedAt,
    persistence_mode: draft.persistenceStatus,
  };
}
