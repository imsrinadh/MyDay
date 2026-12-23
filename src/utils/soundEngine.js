/**
 * LITTLE MOMENTS — AUDIO & WEB AUDIO SOUND EFFECTS ENGINE
 *
 * Uses the bundled user pop audio (`pop-sound.mp3`) for balloon burst and
 * gift box opening interactions, and gentle Web Audio tones for stationery
 * and celebration sparkles. Includes per-effect cooldown protection and cleanup.
 */
import popSoundUrl from '../assets/audio/pop-sound.mp3';

let sharedAudioContext = null;
const lastPlayedAt = new Map();
const activeClips = new Set();
const SOUND_COOLDOWN_MS = 90;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioContext) {
    sharedAudioContext = new AudioCtx();
  }
  if (sharedAudioContext.state === 'suspended') {
    sharedAudioContext.resume().catch(() => {});
  }
  return sharedAudioContext;
}

function playTone(
  ctx,
  { freq, endFreq = freq, duration = 0.18, type = 'sine', gain = 0.12, delay = 0 }
) {
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== freq) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
  }

  amp.gain.setValueAtTime(0.0001, now);
  amp.gain.linearRampToValueAtTime(gain, now + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(amp);
  amp.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function playSynthPopFallback(volume) {
  const ctx = getAudioContext();
  if (!ctx) return false;
  const masterGain = Math.min(0.26, Math.max(0.02, volume * 0.2));
  playTone(ctx, {
    freq: 430,
    endFreq: 110,
    duration: 0.09,
    type: 'triangle',
    gain: masterGain,
  });
  return true;
}

function playBundledPopClip(volume) {
  if (typeof Audio === 'undefined' || !popSoundUrl) {
    return playSynthPopFallback(volume);
  }

  try {
    const clip = new Audio(popSoundUrl);
    clip.preload = 'auto';
    clip.volume = Math.min(1, Math.max(0, Number(volume)));
    activeClips.add(clip);

    const releaseClip = () => {
      clip.removeEventListener('ended', releaseClip);
      clip.removeEventListener('error', releaseClip);
      activeClips.delete(clip);
    };

    clip.addEventListener('ended', releaseClip);
    clip.addEventListener('error', releaseClip);

    const playPromise = clip.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        releaseClip();
        playSynthPopFallback(volume);
      });
    }
    return true;
  } catch {
    return playSynthPopFallback(volume);
  }
}

export const soundEngine = {
  play(soundKey, { enabled = true, muted = false, volume = 0.75 } = {}) {
    if (!enabled || muted || volume <= 0) return false;

    const nowMs = Date.now();
    const prevMs = lastPlayedAt.get(soundKey) || 0;
    if (nowMs - prevMs < SOUND_COOLDOWN_MS) {
      return false;
    }

    lastPlayedAt.set(soundKey, nowMs);

    try {
      if (soundKey === 'balloonPop' || soundKey === 'giftOpen') {
        return playBundledPopClip(volume);
      }

      const ctx = getAudioContext();
      if (!ctx) return false;

      const masterGain = Math.min(0.26, Math.max(0.02, volume * 0.2));

      switch (soundKey) {
        case 'envelopeOpen':
          playTone(ctx, { freq: 392, duration: 0.16, type: 'sine', gain: masterGain * 0.7 });
          playTone(ctx, {
            freq: 523.25,
            duration: 0.24,
            type: 'sine',
            gain: masterGain * 0.8,
            delay: 0.09,
          });
          return true;

        case 'celebration':
          playTone(ctx, {
            freq: 523.25,
            duration: 0.16,
            type: 'triangle',
            gain: masterGain * 0.55,
            delay: 0.18,
          });
          playTone(ctx, {
            freq: 659.25,
            duration: 0.18,
            type: 'triangle',
            gain: masterGain * 0.55,
            delay: 0.27,
          });
          playTone(ctx, {
            freq: 783.99,
            duration: 0.2,
            type: 'triangle',
            gain: masterGain * 0.6,
            delay: 0.36,
          });
          playTone(ctx, {
            freq: 1046.5,
            duration: 0.38,
            type: 'sine',
            gain: masterGain * 0.7,
            delay: 0.45,
          });
          return true;

        default:
          return false;
      }
    } catch {
      return false;
    }
  },

  cleanup() {
    lastPlayedAt.clear();
    activeClips.forEach((clip) => {
      try {
        clip.pause();
        clip.src = '';
      } catch {
        // Ignore cleanup errors on detached media elements
      }
    });
    activeClips.clear();

    if (sharedAudioContext && typeof sharedAudioContext.close === 'function') {
      sharedAudioContext.close().catch(() => {});
      sharedAudioContext = null;
    }
  },
};
