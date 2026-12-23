import { useId, useRef, useState } from 'react';
import { AlertCircle, ImagePlus, RefreshCw, Trash2, Upload } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  MAX_PHOTO_SIZE_LABEL,
  PHOTO_ACCEPT_ATTRIBUTE,
  formatFileSize,
} from '../../utils/validation';
import { EditorialButton } from '../common/EditorialButton';
import './PhotoUploader.css';

export function PhotoUploader({
  photo,
  recipientName,
  error,
  sessionNotice,
  onSelectPhoto,
  onRemovePhoto,
}) {
  const inputId = useId();
  const errorId = useId();
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const hasPhoto = Boolean(photo.previewUrl);

  const openFilePicker = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      onSelectPhoto(file);
    }
  };

  const handleDragEnter = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(true);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (!isDragging) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (event.currentTarget.contains(event.relatedTarget)) return;
    setIsDragging(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);

    const droppedFile = event.dataTransfer?.files?.[0];
    if (droppedFile) {
      onSelectPhoto(droppedFile);
    }
  };

  const handleDropzoneKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openFilePicker();
    }
  };

  const previewAlt = recipientName
    ? `Uploaded portrait of ${recipientName}`
    : 'Uploaded recipient photograph preview';

  return (
    <section
      className="lm-step-card"
      aria-labelledby="photo-uploader-heading"
    >
      <div className="lm-step-card__header">
        <span className="lm-step-card__numeral">01</span>
        <div>
          <h2 id="photo-uploader-heading" className="lm-heading-section">
            First, choose their picture
          </h2>
          <p className="lm-step-card__hint">
            Select a favourite photograph to anchor their birthday keepsake. Your photo stays locally in this browser.
          </p>
        </div>
      </div>

      <input
        ref={fileInputRef}
        id={inputId}
        type="file"
        accept={PHOTO_ACCEPT_ATTRIBUTE}
        onChange={handleFileChange}
        className="sr-only"
        aria-describedby={error ? errorId : undefined}
      />

      {!hasPhoto ? (
        <motion.div
          key="empty-upload"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.18 }}
        >
          <div
            role="button"
            tabIndex={0}
            aria-label="Upload recipient photograph. Supports JPG, JPEG, PNG, and WEBP up to 10 MB."
            className={`lm-dropzone ${isDragging ? 'lm-dropzone--active' : ''} ${
              error ? 'lm-dropzone--error' : ''
            }`.trim()}
            onClick={openFilePicker}
            onKeyDown={handleDropzoneKeyDown}
            onDragEnter={handleDragEnter}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="lm-dropzone__icon" aria-hidden="true">
              <ImagePlus size={24} strokeWidth={1.6} />
            </div>

            <div className="lm-dropzone__copy">
              <p className="lm-dropzone__title">
                {isDragging
                  ? 'Release to frame their photograph'
                  : 'Choose a photograph or drag it here'}
              </p>
              <p className="lm-dropzone__specs">
                JPG, JPEG, PNG, or WEBP · Up to {MAX_PHOTO_SIZE_LABEL}
              </p>
            </div>

            <span className="lm-dropzone__cta">
              <Upload size={15} aria-hidden="true" />
              <span>Browse photo</span>
            </span>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="photo-selected"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className={`lm-photo-preview-box ${isDragging ? 'lm-dropzone--active' : ''}`}
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="lm-photo-preview-box__media">
            <img
              src={photo.previewUrl}
              alt={previewAlt}
              className="lm-photo-preview-box__img"
            />
          </div>

          <div className="lm-photo-preview-box__details">
            <p className="lm-photo-preview-box__label">Selected portrait</p>
            <p className="lm-photo-preview-box__filename" title={photo.originalFilename}>
              {photo.originalFilename || 'Recipient photograph'}
            </p>
            {photo.sizeBytes > 0 && (
              <p className="lm-photo-preview-box__meta">
                {formatFileSize(photo.sizeBytes)} · Local preview ready
              </p>
            )}

            <div className="lm-photo-preview-box__actions">
              <EditorialButton
                variant="secondary"
                onClick={openFilePicker}
                aria-label="Change uploaded photograph"
              >
                <RefreshCw size={15} aria-hidden="true" />
                <span>Change photo</span>
              </EditorialButton>

              <EditorialButton
                variant="ghost"
                onClick={onRemovePhoto}
                aria-label="Remove uploaded photograph"
              >
                <Trash2 size={15} aria-hidden="true" />
                <span>Remove photo</span>
              </EditorialButton>
            </div>
          </div>
        </motion.div>
      )}

      {error && (
        <div id={errorId} className="lm-inline-alert lm-inline-alert--error" role="alert">
          <AlertCircle size={16} aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {!error && sessionNotice && (
        <div className="lm-inline-alert lm-inline-alert--notice" role="status">
          <AlertCircle size={16} aria-hidden="true" />
          <span>{sessionNotice}</span>
        </div>
      )}
    </section>
  );
}
