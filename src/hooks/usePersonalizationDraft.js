import { useCallback, useEffect, useRef, useState } from 'react';
import {
  MAX_MEMORY_CAPTION_LENGTH,
  MAX_PHOTO_MEMORIES,
  PERSISTENCE_STATUS,
  buildFutureSubmissionContract,
  createEmptyPersonalizationDraft,
} from '../contracts/personalizationModel';
import {
  normalizeRecipientName,
  validatePhotoFile,
  validateRecipientName,
} from '../utils/validation';
import {
  createPhotoObjectUrl,
  revokePhotoObjectUrl,
} from '../utils/objectUrl';
import {
  clearSessionDraft,
  createRefreshSafePreviewDataUrl,
  loadSessionDraft,
  saveSessionDraft,
} from '../utils/sessionDraft';

function buildInitialState() {
  const base = createEmptyPersonalizationDraft();
  const saved = loadSessionDraft();

  if (!saved) {
    return {
      draft: base,
      rawName: '',
      sessionPreviewDataUrl: null,
      sessionNotice: null,
    };
  }

  const restoredName = normalizeRecipientName(saved.recipientName || '');
  const hasSavedImage = Boolean(saved.photoDataUrl);
  const hadImageSkipped = Boolean(saved.imageCacheSkippedDueToQuota);

  return {
    draft: {
      ...base,
      recipientName: restoredName,
      photo: hasSavedImage
        ? {
            file: null,
            previewUrl: saved.photoDataUrl,
            originalFilename: saved.originalFilename || 'Restored photograph',
            mimeType: saved.mimeType || '',
            sizeBytes: saved.sizeBytes || 0,
            sourceKind: 'session_data_url',
          }
        : base.photo,
      preferences: {
        ...base.preferences,
        ...(saved.preferences || {}),
      },
      photoMemories: [],
      draftCreatedAt: saved.draftCreatedAt || null,
      persistenceStatus:
        saved.persistenceStatus === PERSISTENCE_STATUS.READY_FOR_PHASE_2 &&
        hasSavedImage &&
        restoredName
          ? PERSISTENCE_STATUS.READY_FOR_PHASE_2
          : PERSISTENCE_STATUS.LOCAL_DRAFT_ONLY,
    },
    rawName: restoredName,
    sessionPreviewDataUrl: saved.photoDataUrl || null,
    sessionNotice: hadImageSkipped
      ? 'Your previous photo exceeded browser session storage limits, so please re-select it after refreshing.'
      : null,
  };
}

let memoryIdCounter = 0;

export function usePersonalizationDraft() {
  const initialRef = useRef(null);
  if (!initialRef.current) {
    initialRef.current = buildInitialState();
  }

  const [draft, setDraft] = useState(initialRef.current.draft);
  const [rawName, setRawName] = useState(initialRef.current.rawName);
  const [sessionPreviewDataUrl, setSessionPreviewDataUrl] = useState(
    initialRef.current.sessionPreviewDataUrl
  );
  const [photoError, setPhotoError] = useState(null);
  const [nameError, setNameError] = useState(null);
  const [memoriesError, setMemoriesError] = useState(null);
  const [nameTouched, setNameTouched] = useState(false);
  const [sessionNotice, setSessionNotice] = useState(
    initialRef.current.sessionNotice
  );
  const [storageStatus, setStorageStatus] = useState({
    saved: false,
    imageCached: Boolean(initialRef.current.sessionPreviewDataUrl),
  });

  const activeBlobUrlRef = useRef(null);
  const memoryBlobUrlsRef = useRef(new Set());
  const photoUploadSeqRef = useRef(0);

  // Sync blob refs and revoke all active object URLs on unmount
  useEffect(() => {
    activeBlobUrlRef.current =
      draft.photo.sourceKind === 'object_url' ? draft.photo.previewUrl : null;
  }, [draft.photo.previewUrl, draft.photo.sourceKind]);

  useEffect(() => {
    return () => {
      revokePhotoObjectUrl(activeBlobUrlRef.current);
      memoryBlobUrlsRef.current.forEach((url) => revokePhotoObjectUrl(url));
      memoryBlobUrlsRef.current.clear();
    };
  }, []);

  // Persist refresh-safe draft into sessionStorage (without storing memory gallery binaries)
  useEffect(() => {
    const hasAnyContent =
      Boolean(draft.recipientName) ||
      Boolean(draft.photo.previewUrl) ||
      Boolean(draft.draftCreatedAt);

    if (!hasAnyContent) {
      clearSessionDraft();
      setStorageStatus({ saved: false, imageCached: false });
      return;
    }

    const result = saveSessionDraft({
      recipientName: draft.recipientName,
      originalFilename: draft.photo.originalFilename,
      mimeType: draft.photo.mimeType,
      sizeBytes: draft.photo.sizeBytes,
      photoDataUrl: sessionPreviewDataUrl,
      preferences: draft.preferences,
      draftCreatedAt: draft.draftCreatedAt,
      persistenceStatus: draft.persistenceStatus,
    });
    setStorageStatus(result);
  }, [draft, sessionPreviewDataUrl]);

  const selectPhoto = useCallback((file) => {
    const validation = validatePhotoFile(file);
    if (!validation.valid) {
      setPhotoError(validation.error);
      return { ok: false, error: validation.error };
    }

    const currentSeq = ++photoUploadSeqRef.current;
    revokePhotoObjectUrl(activeBlobUrlRef.current);

    const nextObjectUrl = createPhotoObjectUrl(file);
    activeBlobUrlRef.current = nextObjectUrl;

    setPhotoError(null);
    setSessionNotice(null);
    setSessionPreviewDataUrl(null);

    setDraft((prev) => ({
      ...prev,
      photo: {
        file,
        previewUrl: nextObjectUrl,
        originalFilename: file.name || 'recipient-photo',
        mimeType: file.type || '',
        sizeBytes: file.size || 0,
        sourceKind: 'object_url',
      },
      draftCreatedAt: prev.draftCreatedAt || new Date().toISOString(),
      persistenceStatus: PERSISTENCE_STATUS.LOCAL_DRAFT_ONLY,
    }));

    createRefreshSafePreviewDataUrl(file).then((dataUrl) => {
      if (photoUploadSeqRef.current !== currentSeq) return;
      if (dataUrl) {
        setSessionPreviewDataUrl(dataUrl);
      }
    });

    return { ok: true, error: null };
  }, []);

  const removePhoto = useCallback(() => {
    photoUploadSeqRef.current += 1;
    revokePhotoObjectUrl(activeBlobUrlRef.current);
    activeBlobUrlRef.current = null;

    setPhotoError(null);
    setSessionNotice(null);
    setSessionPreviewDataUrl(null);

    setDraft((prev) => ({
      ...prev,
      photo: createEmptyPersonalizationDraft().photo,
      persistenceStatus: PERSISTENCE_STATUS.LOCAL_DRAFT_ONLY,
    }));
  }, []);

  const updateRecipientName = useCallback(
    (nextRawValue) => {
      setRawName(nextRawValue);
      const trimmed = normalizeRecipientName(nextRawValue);

      if (nameTouched || trimmed.length > 0) {
        const validation = validateRecipientName(nextRawValue);
        setNameError(validation.valid ? null : validation.error);
      } else {
        setNameError(null);
      }

      setDraft((prev) => ({
        ...prev,
        recipientName: trimmed,
        draftCreatedAt:
          trimmed || prev.photo.previewUrl
            ? prev.draftCreatedAt || new Date().toISOString()
            : null,
        persistenceStatus: PERSISTENCE_STATUS.LOCAL_DRAFT_ONLY,
      }));
    },
    [nameTouched]
  );

  const blurRecipientName = useCallback(() => {
    setNameTouched(true);
    const validation = validateRecipientName(rawName);
    setRawName(validation.trimmed);
    setNameError(validation.valid ? null : validation.error);
  }, [rawName]);

  const togglePreference = useCallback((preferenceKey) => {
    setDraft((prev) => {
      if (!(preferenceKey in prev.preferences)) return prev;
      return {
        ...prev,
        preferences: {
          ...prev.preferences,
          [preferenceKey]: !prev.preferences[preferenceKey],
        },
        persistenceStatus: PERSISTENCE_STATUS.LOCAL_DRAFT_ONLY,
      };
    });
  }, []);

  // Optional Photo Memories Gallery handlers
  const addPhotoMemories = useCallback((fileList) => {
    const files = Array.from(fileList || []);
    if (files.length === 0) return { ok: false, error: null };

    let nextError = null;
    const validItems = [];

    for (const file of files) {
      const check = validatePhotoFile(file);
      if (!check.valid) {
        nextError = check.error;
        continue;
      }
      const url = createPhotoObjectUrl(file);
      if (url) {
        memoryBlobUrlsRef.current.add(url);
      }
      memoryIdCounter += 1;
      validItems.push({
        id: `mem-${memoryIdCounter}`,
        file,
        url,
        originalFilename: file.name || `memory-${memoryIdCounter}`,
        mimeType: file.type || '',
        sizeBytes: file.size || 0,
        caption: '',
        sourceKind: 'object_url',
      });
    }

    setDraft((prev) => {
      const remainingSlots = Math.max(
        0,
        MAX_PHOTO_MEMORIES - prev.photoMemories.length
      );
      const accepted = validItems.slice(0, remainingSlots);
      const overflow = validItems.slice(remainingSlots);

      overflow.forEach((item) => {
        revokePhotoObjectUrl(item.url);
        memoryBlobUrlsRef.current.delete(item.url);
      });

      if (overflow.length > 0 && !nextError) {
        nextError = `You can include up to ${MAX_PHOTO_MEMORIES} memory photographs.`;
      }

      if (accepted.length === 0) {
        return prev;
      }

      return {
        ...prev,
        photoMemories: [...prev.photoMemories, ...accepted],
        preferences: {
          ...prev.preferences,
          optionalPhotoMemories: true,
        },
        draftCreatedAt: prev.draftCreatedAt || new Date().toISOString(),
        persistenceStatus: PERSISTENCE_STATUS.LOCAL_DRAFT_ONLY,
      };
    });

    setMemoriesError(nextError);
    return { ok: validItems.length > 0 && !nextError, error: nextError };
  }, []);

  const removePhotoMemory = useCallback((memoryId) => {
    setMemoriesError(null);
    setDraft((prev) => {
      const target = prev.photoMemories.find((item) => item.id === memoryId);
      if (target) {
        revokePhotoObjectUrl(target.url);
        memoryBlobUrlsRef.current.delete(target.url);
      }
      return {
        ...prev,
        photoMemories: prev.photoMemories.filter((item) => item.id !== memoryId),
        persistenceStatus: PERSISTENCE_STATUS.LOCAL_DRAFT_ONLY,
      };
    });
  }, []);

  const movePhotoMemory = useCallback((memoryId, direction) => {
    setDraft((prev) => {
      const index = prev.photoMemories.findIndex((item) => item.id === memoryId);
      if (index < 0) return prev;
      const targetIndex = index + direction;
      if (targetIndex < 0 || targetIndex >= prev.photoMemories.length) return prev;

      const copy = [...prev.photoMemories];
      const [moved] = copy.splice(index, 1);
      copy.splice(targetIndex, 0, moved);

      return {
        ...prev,
        photoMemories: copy,
        persistenceStatus: PERSISTENCE_STATUS.LOCAL_DRAFT_ONLY,
      };
    });
  }, []);

  const updatePhotoMemoryCaption = useCallback((memoryId, caption) => {
    const bounded = String(caption ?? '').slice(0, MAX_MEMORY_CAPTION_LENGTH);
    setDraft((prev) => ({
      ...prev,
      photoMemories: prev.photoMemories.map((item) =>
        item.id === memoryId ? { ...item, caption: bounded } : item
      ),
      persistenceStatus: PERSISTENCE_STATUS.LOCAL_DRAFT_ONLY,
    }));
  }, []);

  const nameValidation = validateRecipientName(rawName);
  const hasValidPhoto = Boolean(draft.photo.previewUrl);
  const isReadyToCreate = hasValidPhoto && nameValidation.valid;

  const commitLocalDraft = useCallback(() => {
    setNameTouched(true);
    const currentNameCheck = validateRecipientName(rawName);
    setNameError(currentNameCheck.valid ? null : currentNameCheck.error);

    if (!draft.photo.previewUrl) {
      setPhotoError(
        'Please choose a photograph in JPG, JPEG, PNG, or WEBP format before continuing.'
      );
    }

    if (!draft.photo.previewUrl || !currentNameCheck.valid) {
      return { ok: false, draft, futureContract: null };
    }

    const finalizedDraft = {
      ...draft,
      recipientName: currentNameCheck.trimmed,
      draftCreatedAt: draft.draftCreatedAt || new Date().toISOString(),
      persistenceStatus: PERSISTENCE_STATUS.READY_FOR_PHASE_2,
    };

    setRawName(currentNameCheck.trimmed);
    setDraft(finalizedDraft);

    return {
      ok: true,
      draft: finalizedDraft,
      futureContract: buildFutureSubmissionContract(finalizedDraft),
    };
  }, [draft, rawName]);

  const resetToEditing = useCallback(() => {
    setDraft((prev) => ({
      ...prev,
      persistenceStatus: PERSISTENCE_STATUS.LOCAL_DRAFT_ONLY,
    }));
  }, []);

  return {
    draft,
    rawName,
    photoError,
    nameError,
    memoriesError,
    nameTouched,
    sessionNotice,
    storageStatus,
    hasValidPhoto,
    isNameValid: nameValidation.valid,
    isReadyToCreate,
    selectPhoto,
    removePhoto,
    updateRecipientName,
    blurRecipientName,
    togglePreference,
    addPhotoMemories,
    removePhotoMemory,
    movePhotoMemory,
    updatePhotoMemoryCaption,
    commitLocalDraft,
    resetToEditing,
  };
}
