import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Eye, Lock, Sparkles } from 'lucide-react';
import { EXPERIENCE_PREFERENCE_ITEMS } from '../../contracts/personalizationModel';
import { EditorialButton } from '../common/EditorialButton';
import { BotanicalDivider, FloralSprigIllustration } from '../common/BotanicalAccent';
import './ExperienceConfirmation.css';

export function ExperienceConfirmation({
  draft,
  onPreviewExperience,
  onBackToPreview,
  onBackToEdit,
}) {
  const shouldReduceMotion = useReducedMotion();

  const activePreferences = EXPERIENCE_PREFERENCE_ITEMS.filter(
    (item) => Boolean(draft.preferences[item.key])
  );
  const memoryCount =
    draft.preferences.optionalPhotoMemories && Array.isArray(draft.photoMemories)
      ? draft.photoMemories.length
      : 0;

  return (
    <motion.section
      className="lm-confirm"
      aria-labelledby="confirm-heading"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="lm-confirm__card">
        <div className="lm-confirm__top-ornament" aria-hidden="true">
          <FloralSprigIllustration size={42} />
        </div>

        <p className="lm-eyebrow lm-confirm__eyebrow">
          <Sparkles size={14} aria-hidden="true" />
          <span>Local Draft Confirmed</span>
        </p>

        <h1 id="confirm-heading" className="lm-heading-display lm-confirm__title">
          Something special is almost ready!
        </h1>

        <p className="lm-confirm__subtitle">
          {draft.recipientName}&rsquo;s personalized keepsake has been prepared in your
          browser session. Permanent experience creation, private photograph storage,
          and unique shareable recipient links will become available once backend
          integration is connected.
        </p>

        <BotanicalDivider className="lm-confirm__divider" />

        <div className="lm-confirm__summary">
          <div className="lm-confirm__row">
            <span className="lm-confirm__label">Recipient</span>
            <span className="lm-confirm__value">{draft.recipientName}</span>
          </div>
          <div className="lm-confirm__row">
            <span className="lm-confirm__label">Portrait file</span>
            <span className="lm-confirm__value">
              {draft.photo.originalFilename || 'Selected local portrait'}
            </span>
          </div>
          <div className="lm-confirm__row">
            <span className="lm-confirm__label">Selected touches</span>
            <span className="lm-confirm__value">
              {activePreferences.length > 0
                ? activePreferences.map((p) => p.label).join(' · ')
                : 'Quiet minimal mode'}
            </span>
          </div>
          {memoryCount > 0 && (
            <div className="lm-confirm__row">
              <span className="lm-confirm__label">Memory photographs</span>
              <span className="lm-confirm__value">
                {memoryCount} {memoryCount === 1 ? 'photograph' : 'photographs'} attached
              </span>
            </div>
          )}
          <div className="lm-confirm__row">
            <span className="lm-confirm__label">Sharing status</span>
            <span className="lm-confirm__value lm-confirm__value--pending">
              <Lock size={13} aria-hidden="true" />
              <span>Awaiting server persistence (no link generated yet)</span>
            </span>
          </div>
        </div>

        <div className="lm-confirm__actions">
          <EditorialButton
            variant="primary"
            size="lg"
            onClick={onPreviewExperience}
          >
            <Eye size={16} aria-hidden="true" />
            <span>Preview Birthday Experience</span>
          </EditorialButton>

          <EditorialButton variant="secondary" onClick={onBackToPreview}>
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Preview</span>
          </EditorialButton>

          <EditorialButton variant="ghost" onClick={onBackToEdit}>
            <span>Return to Edit</span>
          </EditorialButton>
        </div>
      </div>
    </motion.section>
  );
}
