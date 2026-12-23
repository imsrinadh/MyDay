import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import birthdayWaltzUrl from '../assets/audio/little-moments-birthday-waltz.wav';
import { usePersonalization } from './PersonalizationContext';
import { soundEngine } from '../utils/soundEngine';

const AudioContext = createContext(null);

/**
 * Centralized audio state shared across all five recipient stages.
 *
 * Music asset:
 * - Uses bundled original instrumental `little-moments-birthday-waltz.wav` by default.
 * - Maintains independent musicVolume, soundVolume, mute state, and playback state
 *   across stage transitions without restarting playback.
 * - Starts music only on user interaction (respecting browser autoplay policies)
 *   and cleans up audio elements and Web Audio contexts on unmount.
 */
export function AudioProvider({ children, musicSrc = birthdayWaltzUrl }) {
  const { draft } = usePersonalization();
  const musicPreferenceEnabled = Boolean(draft.preferences.backgroundMusic);
  const soundPreferenceEnabled = Boolean(draft.preferences.soundEffects);

  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [hasAudioError, setHasAudioError] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [musicVolume, setMusicVolumeState] = useState(0.55);
  const [soundVolume, setSoundVolumeState] = useState(0.75);
  const [soundOverrideEnabled, setSoundOverrideEnabled] = useState(true);

  const audioElementRef = useRef(null);
  const musicAssetAvailable = Boolean(musicSrc) && !hasAudioError;

  useEffect(() => {
    setHasAudioError(false);

    if (!musicSrc || typeof Audio === 'undefined') {
      audioElementRef.current = null;
      setIsMusicPlaying(false);
      return undefined;
    }

    const audio = new Audio(musicSrc);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = isMuted ? 0 : musicVolume;

    const handleError = () => {
      setHasAudioError(true);
      setIsMusicPlaying(false);
    };

    const handleEnded = () => {
      if (!audio.loop) {
        setIsMusicPlaying(false);
      }
    };

    audio.addEventListener('error', handleError);
    audio.addEventListener('ended', handleEnded);
    audioElementRef.current = audio;

    return () => {
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
      audio.src = '';
      audioElementRef.current = null;
      setIsMusicPlaying(false);
    };
  }, [musicSrc]);

  useEffect(() => {
    if (audioElementRef.current) {
      audioElementRef.current.volume = isMuted ? 0 : musicVolume;
    }
  }, [musicVolume, isMuted]);

  // Stop playback automatically if creator preference disables music
  useEffect(() => {
    if (!musicPreferenceEnabled && audioElementRef.current) {
      audioElementRef.current.pause();
      setIsMusicPlaying(false);
    }
  }, [musicPreferenceEnabled]);

  useEffect(() => {
    return () => {
      soundEngine.cleanup();
    };
  }, []);

  const toggleMusic = useCallback(() => {
    if (!musicPreferenceEnabled || !musicAssetAvailable) return;

    const audio = audioElementRef.current;
    if (!audio) return;

    if (isMusicPlaying) {
      audio.pause();
      setIsMusicPlaying(false);
    } else {
      try {
        const playResult = audio.play();
        if (playResult && typeof playResult.then === 'function') {
          playResult
            .then(() => {
              setIsMusicPlaying(true);
            })
            .catch(() => {
              setIsMusicPlaying(false);
            });
        } else {
          setIsMusicPlaying(true);
        }
      } catch {
        setIsMusicPlaying(false);
      }
    }
  }, [isMusicPlaying, musicAssetAvailable, musicPreferenceEnabled]);

  const stopMusic = useCallback(() => {
    setIsMusicPlaying(false);
    if (audioElementRef.current) {
      audioElementRef.current.pause();
      audioElementRef.current.currentTime = 0;
    }
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const setMusicVolume = useCallback(
    (nextVolume) => {
      const clamped = Math.min(1, Math.max(0, Number(nextVolume)));
      setMusicVolumeState(clamped);
      if (clamped > 0 && isMuted) {
        setIsMuted(false);
      }
    },
    [isMuted]
  );

  const setSoundVolume = useCallback(
    (nextVolume) => {
      const clamped = Math.min(1, Math.max(0, Number(nextVolume)));
      setSoundVolumeState(clamped);
      if (clamped > 0 && isMuted) {
        setIsMuted(false);
      }
    },
    [isMuted]
  );

  const toggleSoundEffects = useCallback(() => {
    setSoundOverrideEnabled((prev) => !prev);
  }, []);

  const effectiveSoundEnabled = soundPreferenceEnabled && soundOverrideEnabled && !isMuted;

  const playSound = useCallback(
    (soundKey) => {
      return soundEngine.play(soundKey, {
        enabled: effectiveSoundEnabled,
        muted: isMuted,
        volume: soundVolume,
      });
    },
    [effectiveSoundEnabled, isMuted, soundVolume]
  );

  return (
    <AudioContext.Provider
      value={{
        musicAssetAvailable,
        hasAudioError,
        musicPreferenceEnabled,
        isMusicPlaying,
        isMuted,
        musicVolume,
        soundVolume,
        soundPreferenceEnabled,
        effectiveSoundEnabled,
        toggleMusic,
        stopMusic,
        toggleMute,
        setMusicVolume,
        setSoundVolume,
        toggleSoundEffects,
        playSound,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const ctx = useContext(AudioContext);
  if (!ctx) {
    throw new Error('useAudio must be used within AudioProvider');
  }
  return ctx;
}
