import { Image as ImageIcon } from 'lucide-react';
import { JOURNEY_STAGES } from '../../contracts/routes';
import {
  BotanicalDivider,
  DelicateHeartIllustration,
  FloralSprigIllustration,
} from '../common/BotanicalAccent';
import './LivePreview.css';

export function LivePreview({ photo, recipientName, preferences }) {
  const hasPhoto = Boolean(photo.previewUrl);
  const hasName = Boolean(recipientName);

  const portraitAlt = hasName
    ? `Keepsake portrait preview for ${recipientName}`
    : 'Keepsake portrait preview';

  return (
    <aside
      className="lm-preview"
      aria-labelledby="live-preview-heading"
      aria-live="polite"
    >
      <div className="lm-preview__card">
        <div className="lm-preview__header">
          <div>
            <p className="lm-eyebrow">Live Keepsake Preview</p>
            <h2 id="live-preview-heading" className="lm-preview__subheading">
              Their birthday story cover
            </h2>
          </div>
          <DelicateHeartIllustration size={20} />
        </div>

        <div className="lm-preview__cover">
          <div className="lm-preview__sprig" aria-hidden="true">
            <FloralSprigIllustration size={32} />
          </div>

          <div className="lm-preview__mat">
            {hasPhoto ? (
              <img
                src={photo.previewUrl}
                alt={portraitAlt}
                className="lm-preview__photo"
              />
            ) : (
              <div className="lm-preview__placeholder">
                <ImageIcon size={26} strokeWidth={1.5} aria-hidden="true" />
                <span>Their portrait will rest here</span>
              </div>
            )}
          </div>

          <div className="lm-preview__dedication">
            <p className="lm-handwritten lm-preview__greeting">
              {hasName
                ? `Happy Birthday, ${recipientName}`
                : 'A birthday surprise waiting for a name'}
            </p>

            <p className="lm-preview__recipient-line">
              {hasName ? (
                <>
                  Prepared especially for{' '}
                  <strong className="lm-preview__recipient-name">
                    {recipientName}
                  </strong>
                </>
              ) : (
                <span className="lm-preview__empty-name">
                  Enter their name or nickname to personalize this dedication
                </span>
              )}
            </p>
          </div>

          <BotanicalDivider className="lm-preview__divider" />

          <div className="lm-preview__stages">
            <p className="lm-preview__stages-title">
              Five chapters awaiting them
            </p>
            <ol className="lm-preview__stages-list">
              {JOURNEY_STAGES.map((stage) => (
                <li key={stage.key} className="lm-preview__stage-item">
                  <span className="lm-preview__stage-num">0{stage.order}</span>
                  <div className="lm-preview__stage-text">
                    <span className="lm-preview__stage-name">{stage.title}</span>
                    <span className="lm-preview__stage-desc">
                      {stage.subtitle}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lm-preview__tokens-row" aria-label="Selected atmosphere preferences">
            <span className="lm-preview__token">
              Music: {preferences.backgroundMusic ? 'On' : 'Off'}
            </span>
            <span className="lm-preview__token">
              Sound: {preferences.soundEffects ? 'On' : 'Off'}
            </span>
            <span className="lm-preview__token">
              Animations: {preferences.animatedSurprises ? 'On' : 'Subtle'}
            </span>
            <span className="lm-preview__token">
              Memories: {preferences.optionalPhotoMemories ? 'On' : 'Off'}
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
