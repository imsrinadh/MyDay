import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useAudio } from '../../context/AudioContext';
import './MusicController.css';

export function MusicController() {
  const {
    musicAssetAvailable,
    musicPreferenceEnabled,
    isMusicPlaying,
    isMuted,
    musicVolume,
    toggleMusic,
    toggleMute,
    setMusicVolume,
  } = useAudio();

  if (!musicPreferenceEnabled) {
    return (
      <div className="lm-audio-pill lm-audio-pill--inactive" aria-label="Background music disabled">
        <Music size={14} aria-hidden="true" />
        <span>Music off by creator</span>
      </div>
    );
  }

  const isActivelyAudible = isMusicPlaying && !isMuted && musicVolume > 0;

  return (
    <div
      className={`lm-music-ctrl ${isActivelyAudible ? 'lm-music-ctrl--playing' : ''}`}
      role="region"
      aria-label="Background music controls"
    >
      <button
        type="button"
        onClick={toggleMusic}
        disabled={!musicAssetAvailable}
        className="lm-music-ctrl__btn"
        aria-label={isMusicPlaying ? 'Pause background music' : 'Play background music'}
        aria-pressed={isMusicPlaying}
        title={
          musicAssetAvailable
            ? isMusicPlaying
              ? 'Pause background music'
              : 'Play background music'
            : 'Background music file unavailable'
        }
      >
        {isMusicPlaying ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
        <span className="lm-music-ctrl__label">
          {!musicAssetAvailable
            ? 'Music unavailable'
            : isMusicPlaying
              ? 'Pause music'
              : 'Play music'}
        </span>
        {isActivelyAudible && (
          <span className="lm-music-ctrl__bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        )}
      </button>

      <button
        type="button"
        onClick={toggleMute}
        className="lm-music-ctrl__icon-btn"
        aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
        aria-pressed={isMuted}
      >
        {isMuted || musicVolume === 0 ? (
          <VolumeX size={15} aria-hidden="true" />
        ) : (
          <Volume2 size={15} aria-hidden="true" />
        )}
      </button>

      <label className="lm-music-ctrl__volume">
        <span className="sr-only">Background music volume</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={isMuted ? 0 : musicVolume}
          onChange={(event) => setMusicVolume(event.target.value)}
          aria-label="Music volume"
        />
      </label>
    </div>
  );
}
