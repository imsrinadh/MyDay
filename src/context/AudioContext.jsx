import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import backgroundMusicUrl from '../assets/audio/little-moments-piano.wav';
import { usePersonalization } from './PersonalizationContext';
import { soundEngine } from '../utils/soundEngine';

const AudioContext = createContext(null);

/**
 * Centralized audio state shared across all five recipient stages.
 *
 * Music asset:
 * - Uses bundled background track `little-moments-background.mp3` by default.
 * - Balances music bed volume against SFX with smooth fade-in and subtle ducking.
 * - Maintains independent musicVolume, soundVolume, mute state, and playback state
 *   across stage transitions without restarting playback.
 * - Starts music only on user interaction (respecting browser autoplay policies)
 *   and cleans up audio elements, fade timers, and Web Audio contexts on unmount.
 */
export function AudioProvider({ children, musicSrc = backgroundMusicUrl }) {
  const { draft } = usePersonalization();
  const musicPreferenceEnabled = Boolean(draft.preferences.backgroundMusic);
  const soundPreferenceEnabled = Boolean(draft.preferences.soundEffects);

  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [hasAudioError, setHasAudioError] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [musicVolume, setMusicVolumeState] = useState(0.18);
  const [soundVolume, setSoundVolumeState] = useState(0.85);
  const [soundOverrideEnabled, setSoundOverrideEnabled] = useState(true);

  const audioElementRef = useRef(null);
  const fadeTimerRef = useRef(null);
  const duckTimerRef = useRef(null);
  const duckMultiplierRef = useRef(1);
  const userPausedRef = useRef(false);
  const isPlayingRef = useRef(false);
  const musicAssetAvailable = Boolean(musicSrc) && !hasAudioError;

  const clearFadeTimer = useCallback(() => {
    if (fadeTimerRef.current) {
      clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  const clearDuckTimer = useCallback(() => {
    if (duckTimerRef.current) {
      clearTimeout(duckTimerRef.current);
      duckTimerRef.current = null;
    }
  }, []);

  const getTargetVolume = useCallback(
    () => (isMuted ? 0 : Math.min(1, Math.max(0, musicVolume * duckMultiplierRef.current))),
    [isMuted, musicVolume]
  );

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
      clearFadeTimer();
      clearDuckTimer();
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
      audio.src = '';
      audioElementRef.current = null;
      setIsMusicPlaying(false);
    };
  }, [clearDuckTimer, clearFadeTimer, musicSrc]);

  useEffect(() => {
    if (audioElementRef.current) {
      audioElementRef.current.volume = getTargetVolume();
    }
  }, [getTargetVolume]);

  // Stop playback automatically if creator preference disables music
  useEffect(() => {
    if (!musicPreferenceEnabled && audioElementRef.current) {
      clearFadeTimer();
      clearDuckTimer();
      duckMultiplierRef.current = 1;
      isPlayingRef.current = false;
      audioElementRef.current.pause();
      setIsMusicPlaying(false);
    }
  }, [clearDuckTimer, clearFadeTimer, musicPreferenceEnabled]);

  useEffect(() => {
    return () => {
      soundEngine.cleanup();
    };
  }, []);

  const fadeInMusic = useCallback(
    (audio) => {
      clearFadeTimer();
      const target = getTargetVolume();
      if (target <= 0) {
        audio.volume = 0;
        return;
      }
      const steps = 12;
      let step = 0;
      audio.volume = Math.min(target, target * 0.15);
      fadeTimerRef.current = setInterval(() => {
        step += 1;
        const nextTarget = getTargetVolume();
        const ratio = Math.min(1, step / steps);
        audio.volume = nextTarget * ratio;
        if (step >= steps) {
          clearFadeTimer();
        }
      }, 50);
    },
    [clearFadeTimer, getTargetVolume]
  );

  const attemptStartMusic = useCallback(() => {
    if (!musicPreferenceEnabled || !musicAssetAvailable || userPausedRef.current) {
      return;
    }

    const audio = audioElementRef.current;
    if (!audio || isPlayingRef.current) return;

    try {
      const playResult = audio.play();
      if (playResult && typeof playResult.then === 'function') {
        playResult
          .then(() => {
            if (!userPausedRef.current) {
              isPlayingRef.current = true;
              setIsMusicPlaying(true);
              fadeInMusic(audio);
            }
          })
          .catch(() => {
            isPlayingRef.current = false;
            setIsMusicPlaying(false);
          });
      } else {
        isPlayingRef.current = true;
        setIsMusicPlaying(true);
        fadeInMusic(audio);
      }
    } catch {
      isPlayingRef.current = false;
      setIsMusicPlaying(false);
    }
  }, [fadeInMusic, musicAssetAvailable, musicPreferenceEnabled]);

  // Auto-start background music when entering the experience, with a one-time
  // gesture unlock fallback if the browser blocks autoplay on initial mount.
  useEffect(() => {
    if (!musicPreferenceEnabled || !musicAssetAvailable) return undefined;

    attemptStartMusic();

    const handleFirstGesture = () => {
      if (!isPlayingRef.current && !userPausedRef.current) {
        attemptStartMusic();
      }
    };

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, [attemptStartMusic, musicAssetAvailable, musicPreferenceEnabled]);

  // Stop playback when the user leaves the tab, minimizes, or navigates away
  useEffect(() => {
    const pauseOnLeave = () => {
      clearFadeTimer();
      clearDuckTimer();
      duckMultiplierRef.current = 1;
      isPlayingRef.current = false;
      setIsMusicPlaying(false);
      if (audioElementRef.current) {
        audioElementRef.current.pause();
      }
    };

    const handleVisibilityChange = () => {
      if (typeof document !== 'undefined' && document.hidden) {
        pauseOnLeave();
      }
    };

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', handleVisibilityChange);
    }
    window.addEventListener('pagehide', pauseOnLeave);
    window.addEventListener('beforeunload', pauseOnLeave);

    return () => {
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibilityChange);
      }
      window.removeEventListener('pagehide', pauseOnLeave);
      window.removeEventListener('beforeunload', pauseOnLeave);
    };
  }, [clearDuckTimer, clearFadeTimer]);

  const toggleMusic = useCallback(() => {
    if (!musicPreferenceEnabled || !musicAssetAvailable) return;

    const audio = audioElementRef.current;
    if (!audio) return;

    if (isMusicPlaying) {
      userPausedRef.current = true;
      isPlayingRef.current = false;
      clearFadeTimer();
      clearDuckTimer();
      duckMultiplierRef.current = 1;
      audio.pause();
      setIsMusicPlaying(false);
    } else {
      userPausedRef.current = false;
      attemptStartMusic();
    }
  }, [
    attemptStartMusic,
    clearDuckTimer,
    clearFadeTimer,
    isMusicPlaying,
    musicAssetAvailable,
    musicPreferenceEnabled,
  ]);

  const stopMusic = useCallback(() => {
    clearFadeTimer();
    clearDuckTimer();
    duckMultiplierRef.current = 1;
    userPausedRef.current = false;
    isPlayingRef.current = false;
    setIsMusicPlaying(false);
    if (audioElementRef.current) {
      audioElementRef.current.pause();
      audioElementRef.current.currentTime = 0;
    }
  }, [clearDuckTimer, clearFadeTimer]);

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
      const played = soundEngine.play(soundKey, {
        enabled: effectiveSoundEnabled,
        muted: isMuted,
        volume: soundVolume,
      });

      if (played && isMusicPlaying && !isMuted && audioElementRef.current) {
        clearDuckTimer();
        duckMultiplierRef.current = 0.65;
        audioElementRef.current.volume = Math.min(1, Math.max(0, musicVolume * 0.65));
        duckTimerRef.current = setTimeout(() => {
          duckMultiplierRef.current = 1;
          if (audioElementRef.current && !isMuted) {
            audioElementRef.current.volume = musicVolume;
          }
          duckTimerRef.current = null;
        }, 550);
      }

      return played;
    },
    [clearDuckTimer, effectiveSoundEnabled, isMusicPlaying, isMuted, musicVolume, soundVolume]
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
