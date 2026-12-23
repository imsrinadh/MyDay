import { STAGE_SEQUENCE } from '../../contracts/stagesConfig';
import './StageProgress.css';

export function StageProgress({
  currentStageIndex,
  highestUnlockedIndex,
  onSelectStage,
}) {
  return (
    <nav className="lm-stage-progress" aria-label="Birthday story chapters">
      <ol className="lm-stage-progress__list">
        {STAGE_SEQUENCE.map((stage, index) => {
          const isCurrent = index === currentStageIndex;
          const isCompleted = index < currentStageIndex;
          const isReachable = index <= highestUnlockedIndex;

          return (
            <li key={stage.key} className="lm-stage-progress__item">
              <button
                type="button"
                disabled={!isReachable}
                onClick={() => isReachable && onSelectStage(index)}
                aria-current={isCurrent ? 'step' : undefined}
                className={`lm-stage-progress__btn ${
                  isCurrent ? 'lm-stage-progress__btn--current' : ''
                } ${isCompleted ? 'lm-stage-progress__btn--done' : ''}`.trim()}
              >
                <span className="lm-stage-progress__num">{stage.order}</span>
                <span className="lm-stage-progress__title">{stage.title}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
