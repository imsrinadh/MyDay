import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Check, Eye, Sparkles } from 'lucide-react';
import { usePersonalization } from '../context/PersonalizationContext';
import { APP_ROUTES } from '../contracts/routes';
import { EXPERIENCE_PREFERENCE_ITEMS } from '../contracts/personalizationModel';
import { STAGE_SEQUENCE } from '../contracts/stagesConfig';
import { BrandHeader } from '../components/common/BrandHeader';
import { FooterNote } from '../components/common/FooterNote';
import { EditorialButton } from '../components/common/EditorialButton';
import {
  BotanicalDivider,
  DelicateHeartIllustration,
} from '../components/common/BotanicalAccent';
import {
  BotanicalCornerGarland,
  FlutteringButterfly,
} from '../components/illustrations/StorybookScenery';
import { ExperienceConfirmation } from '../components/creator/ExperienceConfirmation';
import './CreatorPreviewPage.css';

export function CreatorPreviewPage() {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const { draft, hasValidPhoto, isNameValid, commitLocalDraft, resetToEditing } = usePersonalization();
  const [showConfirmation, setShowConfirmation] = useState(false);

  const isDraftComplete = hasValidPhoto && isNameValid;
  const memoryCount =
    draft.preferences.optionalPhotoMemories && Array.isArray(draft.photoMemories)
      ? draft.photoMemories.length
      : 0;

  const handleBackToEdit = () => {
    resetToEditing();
    navigate(APP_ROUTES.PERSONALIZE.path);
  };

  const handlePreviewExperience = () => {
    navigate(APP_ROUTES.EXPERIENCE_PREVIEW.path);
  };

  const handleCreateExperience = () => {
    const result = commitLocalDraft();
    if (result.ok) {
      setShowConfirmation(true);
    }
  };

  return (
    <div className="lm-app-shell">
      <a href="#creator-preview-main" className="lm-skip-link">
        Skip to creator preview
      </a>

      <BrandHeader chapterLabel="Chapter II · Creator Preview" />

      <main id="creator-preview-main" className="lm-container lm-creator-preview-main">
        {!isDraftComplete ? (
          <section className="lm-missing-draft" aria-labelledby="missing-draft-heading">
            <DelicateHeartIllustration size={26} />
            <h1 id="missing-draft-heading" className="lm-heading-display lm-missing-draft__title">
              Add their photo and name first
            </h1>
            <p className="lm-missing-draft__copy">
              Your local personalization draft needs both a recipient photograph and a name
              before previewing the birthday experience.
            </p>
            <EditorialButton variant="primary" size="lg" onClick={handleBackToEdit}>
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Return to Personalization</span>
            </EditorialButton>
          </section>
        ) : showConfirmation ? (
          <ExperienceConfirmation
            draft={draft}
            onPreviewExperience={handlePreviewExperience}
            onBackToPreview={() => setShowConfirmation(false)}
            onBackToEdit={handleBackToEdit}
          />
        ) : (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lm-creator-preview"
          >
            <header className="lm-creator-preview__hero">
              <p className="lm-eyebrow lm-creator-preview__eyebrow">
                <DelicateHeartIllustration size={14} />
                <span>Creator Review · Local Draft</span>
              </p>
              <h1 className="lm-heading-display lm-creator-preview__title">
                Your Little Moment Is Taking Shape
              </h1>
              <p className="lm-creator-preview__subtitle">
                Here&rsquo;s a glimpse of the birthday surprise you&rsquo;ve prepared.
              </p>
            </header>

            <div className="lm-creator-preview__grid">
              {/* Left Keepsake Portrait & Greeting Card */}
              <section
                className="lm-creator-keepsake"
                aria-labelledby="keepsake-card-heading"
              >
                <div className="lm-creator-keepsake__butterfly" aria-hidden="true">
                  <FlutteringButterfly size={32} animate={!shouldReduceMotion} />
                </div>
                <div className="lm-creator-keepsake__garland" aria-hidden="true">
                  <BotanicalCornerGarland side="left" />
                </div>
                <h2 id="keepsake-card-heading" className="sr-only">
                  Personalized keepsake summary
                </h2>

                <div className="lm-creator-keepsake__mat">
                  <img
                    src={draft.photo.previewUrl}
                    alt={`Birthday portrait of ${draft.recipientName}`}
                    className="lm-creator-keepsake__img"
                  />
                </div>

                <p className="lm-handwritten lm-creator-keepsake__greeting">
                  Happy Birthday, {draft.recipientName}!
                </p>
                <p className="lm-creator-keepsake__caption">
                  Prepared for <strong>{draft.recipientName}</strong> ·{' '}
                  {draft.photo.originalFilename || 'Portrait ready'}
                </p>

                <BotanicalDivider className="lm-creator-keepsake__divider" />

                <div className="lm-creator-keepsake__prefs">
                  <p className="lm-creator-keepsake__prefs-title">
                    Selected experience preferences
                  </p>
                  <ul className="lm-creator-keepsake__prefs-list">
                    {EXPERIENCE_PREFERENCE_ITEMS.map((item) => {
                      const enabled = Boolean(draft.preferences[item.key]);
                      return (
                        <li
                          key={item.key}
                          className={`lm-creator-pref-chip ${
                            enabled ? 'lm-creator-pref-chip--on' : 'lm-creator-pref-chip--off'
                          }`}
                        >
                          {enabled && <Check size={13} aria-hidden="true" />}
                          <span>
                            {item.label}: {enabled ? 'Enabled' : 'Off'}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {memoryCount > 0 && (
                  <p className="lm-creator-keepsake__memory-count">
                    Selected memory photographs: <strong>{memoryCount}</strong>{' '}
                    ({memoryCount === 1 ? 'photo' : 'photos'} sealed until Chapter 4)
                  </p>
                )}

                <p className="lm-creator-keepsake__sealed-note">
                  The prewritten birthday letter and any optional memories remain sealed surprises until Chapter 4.
                </p>
              </section>

              {/* Right Five-Stage Roadmap & Creator Actions */}
              <section
                className="lm-creator-stages-card"
                aria-labelledby="creator-stages-heading"
              >
                <div className="lm-creator-stages-card__head">
                  <p className="lm-eyebrow">The Recipient Journey</p>
                  <h2 id="creator-stages-heading" className="lm-heading-section">
                    Five interactive chapters for {draft.recipientName}
                  </h2>
                  <p className="lm-creator-stages-card__desc">
                    Walk through the full experience yourself before finalizing your local draft.
                  </p>
                </div>

                <ol className="lm-creator-stages-list">
                  {STAGE_SEQUENCE.map((stage) => (
                    <li key={stage.key} className="lm-creator-stages-item">
                      <span className="lm-creator-stages-item__num">
                        0{stage.order}
                      </span>
                      <div>
                        <p className="lm-creator-stages-item__title">{stage.title}</p>
                        <p className="lm-creator-stages-item__sub">{stage.subtitle}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="lm-creator-actions">
                  <EditorialButton
                    variant="primary"
                    size="lg"
                    onClick={handlePreviewExperience}
                    className="lm-creator-actions__primary"
                  >
                    <Eye size={17} aria-hidden="true" />
                    <span>Preview Birthday Experience</span>
                  </EditorialButton>

                  <div className="lm-creator-actions__secondary-row">
                    <EditorialButton
                      variant="secondary"
                      onClick={handleCreateExperience}
                    >
                      <Sparkles size={15} aria-hidden="true" />
                      <span>Create Experience</span>
                    </EditorialButton>

                    <EditorialButton
                      variant="ghost"
                      onClick={handleBackToEdit}
                    >
                      <ArrowLeft size={15} aria-hidden="true" />
                      <span>Back to Edit</span>
                    </EditorialButton>
                  </div>

                  <p className="lm-creator-actions__note">
                    Returning to edit keeps your photograph, name, and preferences intact.
                  </p>
                </div>
              </section>
            </div>
          </motion.div>
        )}
      </main>

      <FooterNote />
    </div>
  );
}
