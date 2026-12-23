import { useId, useRef } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Images,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  MAX_MEMORY_CAPTION_LENGTH,
  MAX_PHOTO_MEMORIES,
} from '../../contracts/personalizationModel';
import {
  MAX_PHOTO_SIZE_LABEL,
  PHOTO_ACCEPT_ATTRIBUTE,
} from '../../utils/validation';
import { EditorialButton } from '../common/EditorialButton';
import './PhotoMemoriesEditor.css';

export function PhotoMemoriesEditor({
  memories,
  memoriesEnabled,
  error,
  onAddMemories,
  onRemoveMemory,
  onMoveMemory,
  onUpdateCaption,
  onEnableMemories,
}) {
  const inputId = useId();
  const fileInputRef = useRef(null);
  const count = memories.length;
  const canAddMore = count < MAX_PHOTO_MEMORIES;

  const openPicker = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  };

  const handleFilesSelected = (event) => {
    if (event.target.files?.length) {
      onAddMemories(event.target.files);
    }
  };

  return (
    <section
      className="lm-step-card"
      aria-labelledby="photo-memories-heading"
    >
      <div className="lm-step-card__header">
        <span className="lm-step-card__numeral">04</span>
        <div className="lm-memories-editor__head">
          <div className="lm-memories-editor__title-row">
            <h2 id="photo-memories-heading" className="lm-heading-section">
              Optional photo memories
            </h2>
            <span className="lm-memories-editor__counter">
              {count}/{MAX_PHOTO_MEMORIES} photos
            </span>
          </div>
          <p className="lm-step-card__hint">
            Add extra keepsake photographs to be revealed inside the Birthday Letter chapter. Only shown when at least one photo is added.
          </p>
        </div>
      </div>

      <input
        ref={fileInputRef}
        id={inputId}
        type="file"
        multiple
        accept={PHOTO_ACCEPT_ATTRIBUTE}
        onChange={handleFilesSelected}
        className="sr-only"
      />

      {!memoriesEnabled && count > 0 && (
        <div className="lm-inline-alert lm-inline-alert--notice" role="status">
          <AlertCircle size={16} aria-hidden="true" />
          <div className="lm-memories-editor__hidden-note">
            <span>
              Optional photo memories are currently turned off in Atmosphere &amp; future touches.
            </span>
            <button
              type="button"
              onClick={onEnableMemories}
              className="lm-memories-editor__enable-link"
            >
              Show in birthday story
            </button>
          </div>
        </div>
      )}

      {count > 0 && (
        <div className="lm-memories-editor__list" aria-label="Selected memory photographs">
          {memories.map((item, index) => (
            <div key={item.id} className="lm-memory-edit-card">
              <div className="lm-memory-edit-card__thumb">
                <img
                  src={item.url}
                  alt={item.caption || `Memory photograph ${index + 1}`}
                />
              </div>

              <div className="lm-memory-edit-card__body">
                <p className="lm-memory-edit-card__name" title={item.originalFilename}>
                  {item.originalFilename}
                </p>

                <label className="sr-only" htmlFor={`caption-${item.id}`}>
                  Caption for memory {index + 1}
                </label>
                <input
                  id={`caption-${item.id}`}
                  type="text"
                  maxLength={MAX_MEMORY_CAPTION_LENGTH}
                  value={item.caption}
                  onChange={(e) => onUpdateCaption(item.id, e.target.value)}
                  placeholder="Optional caption..."
                  className="lm-memory-edit-card__caption"
                />

                <div className="lm-memory-edit-card__controls">
                  <EditorialButton
                    variant="secondary"
                    disabled={index === 0}
                    onClick={() => onMoveMemory(item.id, -1)}
                    aria-label={`Move memory ${index + 1} earlier`}
                    className="lm-memory-edit-card__icon-btn"
                  >
                    <ArrowLeft size={15} aria-hidden="true" />
                  </EditorialButton>

                  <EditorialButton
                    variant="secondary"
                    disabled={index === count - 1}
                    onClick={() => onMoveMemory(item.id, 1)}
                    aria-label={`Move memory ${index + 1} later`}
                    className="lm-memory-edit-card__icon-btn"
                  >
                    <ArrowRight size={15} aria-hidden="true" />
                  </EditorialButton>

                  <EditorialButton
                    variant="ghost"
                    onClick={() => onRemoveMemory(item.id)}
                    aria-label={`Remove memory ${item.originalFilename}`}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                    <span>Remove</span>
                  </EditorialButton>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {canAddMore && (
        <div className="lm-memories-editor__add-row">
          <EditorialButton variant="secondary" onClick={openPicker}>
            {count === 0 ? (
              <Images size={16} aria-hidden="true" />
            ) : (
              <Plus size={16} aria-hidden="true" />
            )}
            <span>
              {count === 0 ? 'Add memory photos' : 'Add another memory photo'}
            </span>
          </EditorialButton>
          <span className="lm-memories-editor__specs">
            JPG, JPEG, PNG, or WEBP · Up to {MAX_PHOTO_SIZE_LABEL} each
          </span>
        </div>
      )}

      {error && (
        <div className="lm-inline-alert lm-inline-alert--error" role="alert">
          <AlertCircle size={16} aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {count > 0 && (
        <div className="lm-memories-editor__preview-strip">
          <p className="lm-memories-editor__preview-label">
            Gallery preview ({count} {count === 1 ? 'photo' : 'photos'})
          </p>
          <div className="lm-memories-editor__preview-grid">
            {memories.map((item, idx) => (
              <figure key={item.id} className="lm-memories-editor__preview-tile">
                <img
                  src={item.url}
                  alt={item.caption || `Gallery preview ${idx + 1}`}
                />
                {item.caption && <figcaption>{item.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
