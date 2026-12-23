import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePersonalization } from '../context/PersonalizationContext';
import { AudioProvider } from '../context/AudioContext';
import { APP_ROUTES } from '../contracts/routes';
import { STAGE_SEQUENCE } from '../contracts/stagesConfig';
import { BrandHeader } from '../components/common/BrandHeader';
import { EditorialButton } from '../components/common/EditorialButton';
import { DelicateHeartIllustration } from '../components/common/BotanicalAccent';
import { BirthdayExperienceLayout } from '../components/experience/BirthdayExperienceLayout';
import { WelcomeStage } from '../components/experience/WelcomeStage';
import { BalloonChallengeStage } from '../components/experience/BalloonChallengeStage';
import { FlowerSurpriseStage } from '../components/experience/FlowerSurpriseStage';
import { BirthdayLetterStage } from '../components/experience/BirthdayLetterStage';
import { FinalGiftStage } from '../components/experience/FinalGiftStage';
import './BirthdayExperiencePage.css';

function BirthdayExperienceRunner() {
  const navigate = useNavigate();
  const { draft, hasValidPhoto, isNameValid } = usePersonalization();

  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [highestUnlockedIndex, setHighestUnlockedIndex] = useState(0);
  const [replayEpoch, setReplayEpoch] = useState(0);

  const isDraftComplete = hasValidPhoto && isNameValid;

  if (!isDraftComplete) {
    return (
      <div className="lm-app-shell">
        <BrandHeader chapterLabel="Birthday Experience Preview" />
        <main className="lm-container lm-exp-missing-wrap">
          <section className="lm-missing-draft" aria-labelledby="exp-missing-heading">
            <DelicateHeartIllustration size={26} />
            <h1 id="exp-missing-heading" className="lm-heading-display lm-missing-draft__title">
              Personalize their story first
            </h1>
            <p className="lm-missing-draft__copy">
              Please upload a recipient photograph and enter their name before previewing
              the five-stage birthday experience.
            </p>
            <EditorialButton
              variant="primary"
              size="lg"
              onClick={() => navigate(APP_ROUTES.PERSONALIZE.path)}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Go to Personalization</span>
            </EditorialButton>
          </section>
        </main>
      </div>
    );
  }

  const advanceToStage = (nextIndex) => {
    const bounded = Math.min(STAGE_SEQUENCE.length - 1, Math.max(0, nextIndex));
    setCurrentStageIndex(bounded);
    setHighestUnlockedIndex((prev) => Math.max(prev, bounded));
  };

  const handleReplay = () => {
    setReplayEpoch((prev) => prev + 1);
    setCurrentStageIndex(0);
    setHighestUnlockedIndex(0);
  };

  const commonProps = {
    recipientName: draft.recipientName,
    photoUrl: draft.photo.previewUrl,
    animatedSurprises: Boolean(draft.preferences.animatedSurprises),
  };

  const renderStage = () => {
    switch (currentStageIndex) {
      case 0:
        return (
          <WelcomeStage
            key={`welcome-${replayEpoch}`}
            {...commonProps}
            onContinue={() => advanceToStage(1)}
          />
        );
      case 1:
        return (
          <BalloonChallengeStage
            key={`balloons-${replayEpoch}`}
            {...commonProps}
            onContinue={() => advanceToStage(2)}
          />
        );
      case 2:
        return (
          <FlowerSurpriseStage
            key={`flowers-${replayEpoch}`}
            {...commonProps}
            onContinue={() => advanceToStage(3)}
          />
        );
      case 3:
        return (
          <BirthdayLetterStage
            key={`letter-${replayEpoch}`}
            recipientName={draft.recipientName}
            animatedSurprises={Boolean(draft.preferences.animatedSurprises)}
            photoMemories={
              draft.preferences.optionalPhotoMemories ? draft.photoMemories : []
            }
            onContinue={() => advanceToStage(4)}
          />
        );
      case 4:
        return (
          <FinalGiftStage
            key={`gift-${replayEpoch}`}
            recipientName={draft.recipientName}
            animatedSurprises={Boolean(draft.preferences.animatedSurprises)}
            onReplay={handleReplay}
          />
        );
      default:
        return null;
    }
  };

  return (
    <BirthdayExperienceLayout
      currentStageIndex={currentStageIndex}
      highestUnlockedIndex={highestUnlockedIndex}
      onSelectStage={(index) => setCurrentStageIndex(index)}
      onPreviousStage={() => setCurrentStageIndex((prev) => Math.max(0, prev - 1))}
      onExitToPreview={() => navigate(APP_ROUTES.CREATOR_PREVIEW.path)}
      onGoHome={() => navigate(APP_ROUTES.PERSONALIZE.path)}
    >
      {renderStage()}
    </BirthdayExperienceLayout>
  );
}

export function BirthdayExperiencePage() {
  return (
    <AudioProvider>
      <BirthdayExperienceRunner />
    </AudioProvider>
  );
}
