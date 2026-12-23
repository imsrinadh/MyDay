import { Bell, BellOff } from 'lucide-react';
import { useAudio } from '../../context/AudioContext';
import './SoundController.css';

export function SoundController() {
  const {
    soundPreferenceEnabled,
    effectiveSoundEnabled,
    soundVolume,
    isMuted,
    toggleSoundEffects,
    setSoundVolume,
  } = useAudio();

  if (!soundPreferenceEnabled) {
    return (
      <span
        className="lm-sound-pill lm-sound-pill--off"
        title="Sound effects turned off in creator preferences"
      >
        <BellOff size={13} aria-hidden="true" />
        <span>SFX off</span>
      </span>
    );
  }

  return (
    <div className="lm-sound-ctrl" role="region" aria-label="Sound effects controls">
      <button
        type="button"
        onClick={toggleSoundEffects}
        className={`lm-sound-pill ${effectiveSoundEnabled ? 'lm-sound-pill--on' : 'lm-sound-pill--off'}`}
        aria-pressed={effectiveSoundEnabled}
        aria-label={effectiveSoundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
      >
        {effectiveSoundEnabled ? (
          <Bell size={13} aria-hidden="true" />
        ) : (
          <BellOff size={13} aria-hidden="true" />
        )}
        <span>{effectiveSoundEnabled ? 'SFX on' : 'SFX muted'}</span>
      </button>

      <label className="lm-sound-ctrl__volume">
        <span className="sr-only">Sound effects volume</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={isMuted || !effectiveSoundEnabled ? 0 : soundVolume}
          onChange={(event) => setSoundVolume(event.target.value)}
          aria-label="Sound effects volume"
        />
      </label>
    </div>
  );
}
