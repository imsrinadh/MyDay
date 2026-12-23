import { useNavigate } from 'react-router-dom';
import { usePersonalization } from '../context/PersonalizationContext';
import { APP_ROUTES } from '../contracts/routes';
import { BrandHeader } from '../components/common/BrandHeader';
import { FooterNote } from '../components/common/FooterNote';
import { HeroIntroduction } from '../components/personalization/HeroIntroduction';
import { PhotoUploader } from '../components/personalization/PhotoUploader';
import { RecipientNameInput } from '../components/personalization/RecipientNameInput';
import { ExperiencePreferences } from '../components/personalization/ExperiencePreferences';
import { PhotoMemoriesEditor } from '../components/personalization/PhotoMemoriesEditor';
import { CreateExperienceButton } from '../components/personalization/CreateExperienceButton';
import { LivePreview } from '../components/personalization/LivePreview';
import './PersonalizationPage.css';

export function PersonalizationPage({ onDraftReady }) {
  const navigate = useNavigate();
  const {
    draft,
    rawName,
    photoError,
    nameError,
    memoriesError,
    sessionNotice,
    hasValidPhoto,
    isNameValid,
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
  } = usePersonalization();

  const handleCreate = () => {
    const result = commitLocalDraft();
    if (result.ok && typeof onDraftReady === 'function') {
      onDraftReady(result);
    }
  };

  const handleDirectReveal = () => {
    const result = commitLocalDraft();
    if (result.ok) {
      if (typeof onDraftReady === 'function') {
        onDraftReady(result);
      }
      navigate(APP_ROUTES.EXPERIENCE_PREVIEW.path);
    }
  };

  return (
    <div className="lm-app-shell">
      <a href="#main-content" className="lm-skip-link">
        Skip to personalization form
      </a>

      <BrandHeader />

      <main id="main-content" className="lm-container lm-personalize-main">
        <HeroIntroduction />

        <div className="lm-personalize-workspace">
          <div className="lm-personalize-workspace__form">
            <PhotoUploader
              photo={draft.photo}
              recipientName={draft.recipientName}
              error={photoError}
              sessionNotice={sessionNotice}
              onSelectPhoto={selectPhoto}
              onRemovePhoto={removePhoto}
            />

            <RecipientNameInput
              value={rawName}
              trimmedValue={draft.recipientName}
              error={nameError}
              onChange={updateRecipientName}
              onBlur={blurRecipientName}
            />

            <ExperiencePreferences
              preferences={draft.preferences}
              onToggle={togglePreference}
            />

            <PhotoMemoriesEditor
              memories={draft.photoMemories}
              memoriesEnabled={Boolean(draft.preferences.optionalPhotoMemories)}
              error={memoriesError}
              onAddMemories={addPhotoMemories}
              onRemoveMemory={removePhotoMemory}
              onMoveMemory={movePhotoMemory}
              onUpdateCaption={updatePhotoMemoryCaption}
              onEnableMemories={() => {
                if (!draft.preferences.optionalPhotoMemories) {
                  togglePreference('optionalPhotoMemories');
                }
              }}
            />

            <CreateExperienceButton
              isReadyToCreate={isReadyToCreate}
              hasValidPhoto={hasValidPhoto}
              isNameValid={isNameValid}
              draft={draft}
              onCreate={handleCreate}
              onDirectReveal={handleDirectReveal}
            />
          </div>

          <div className="lm-personalize-workspace__preview">
            <LivePreview
              photo={draft.photo}
              recipientName={draft.recipientName}
              preferences={draft.preferences}
            />
          </div>
        </div>
      </main>

      <FooterNote />
    </div>
  );
}
