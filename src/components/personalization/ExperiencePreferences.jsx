import { Images, Music, Sparkles, Volume2 } from 'lucide-react';
import { EXPERIENCE_PREFERENCE_ITEMS } from '../../contracts/personalizationModel';
import './ExperiencePreferences.css';

const ICON_BY_KEY = {
  backgroundMusic: Music,
  soundEffects: Volume2,
  animatedSurprises: Sparkles,
  optionalPhotoMemories: Images,
};

export function ExperiencePreferences({ preferences, onToggle }) {
  return (
    <section
      className="lm-step-card"
      aria-labelledby="preferences-heading"
    >
      <div className="lm-step-card__header">
        <span className="lm-step-card__numeral">03</span>
        <div>
          <h2 id="preferences-heading" className="lm-heading-section">
            Atmosphere & future touches
          </h2>
          <p className="lm-step-card__hint">
            Set your preferences for the upcoming five-stage celebration. These choices are stored in your local draft only; audio playback and extra uploads arrive in later phases.
          </p>
        </div>
      </div>

      <div className="lm-prefs-grid">
        {EXPERIENCE_PREFERENCE_ITEMS.map((item) => {
          const Icon = ICON_BY_KEY[item.key] || Sparkles;
          const isEnabled = Boolean(preferences[item.key]);

          return (
            <button
              key={item.key}
              type="button"
              role="switch"
              aria-checked={isEnabled}
              onClick={() => onToggle(item.key)}
              className={`lm-pref-item ${isEnabled ? 'lm-pref-item--on' : ''}`}
            >
              <span className="lm-pref-item__icon" aria-hidden="true">
                <Icon size={18} strokeWidth={1.6} />
              </span>

              <span className="lm-pref-item__body">
                <span className="lm-pref-item__title">{item.label}</span>
                <span className="lm-pref-item__desc">{item.description}</span>
              </span>

              <span
                className={`lm-pref-switch ${isEnabled ? 'lm-pref-switch--on' : ''}`}
                aria-hidden="true"
              >
                <span className="lm-pref-switch__thumb" />
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
