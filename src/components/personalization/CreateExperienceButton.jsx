import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PERSISTENCE_STATUS } from '../../contracts/personalizationModel';
import { EditorialButton } from '../common/EditorialButton';
import './CreateExperienceButton.css';

export function CreateExperienceButton({
  isReadyToCreate,
  hasValidPhoto,
  isNameValid,
  draft,
  onCreate,
  onDirectReveal,
}) {
  const isDraftCommitted =
    draft.persistenceStatus === PERSISTENCE_STATUS.READY_FOR_PHASE_2;

  const getReadinessMessage = () => {
    if (!hasValidPhoto && !isNameValid) {
      return 'Add their photograph and enter their name above to unlock this step.';
    }
    if (!hasValidPhoto) {
      return 'Choose their photograph above to unlock this step.';
    }
    if (!isNameValid) {
      return 'Enter their name or nickname above to unlock this step.';
    }
    return 'Ready to save your local draft and reveal their birthday surprise.';
  };

  return (
    <section className="lm-create-section" aria-labelledby="create-action-heading">
      <h2 id="create-action-heading" className="sr-only">
        Create personalized draft
      </h2>

      {!isDraftCommitted ? (
        <div className="lm-create-panel">
          <div className="lm-create-panel__copy">
            <p className="lm-create-panel__title">Begin their birthday story</p>
            <p className="lm-create-panel__hint">{getReadinessMessage()}</p>
          </div>

          <div className="lm-create-panel__actions">
            <EditorialButton
              variant="primary"
              size="lg"
              disabled={!isReadyToCreate}
              onClick={onCreate}
              className="lm-create-panel__cta"
            >
              <span>Create Their Little Moment</span>
              <ArrowRight size={17} aria-hidden="true" />
            </EditorialButton>
          </div>
        </div>
      ) : (
        <div
          className="lm-draft-handoff"
          role="status"
          aria-live="polite"
        >
          <div className="lm-draft-handoff__header">
            <CheckCircle2 size={20} className="lm-draft-handoff__icon" aria-hidden="true" />
            <div>
              <p className="lm-draft-handoff__badge">
                Local draft prepared · Not yet saved to server
              </p>
              <h3 className="lm-draft-handoff__title">
                Ready for {draft.recipientName}&rsquo;s keepsake surprise
              </h3>
            </div>
          </div>

          <p className="lm-draft-handoff__body">
            Your personalization draft ({draft.photo.originalFilename || 'photograph'} and recipient name{' '}
            <strong>{draft.recipientName}</strong>) is ready in this browser session.
          </p>

          <div className="lm-draft-handoff__actions">
            <EditorialButton variant="rose" size="lg" onClick={onDirectReveal}>
              <span>Click here to reveal</span>
            </EditorialButton>
          </div>
        </div>
      )}
    </section>
  );
}
