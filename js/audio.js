// Efectes de so sintetitzats amb Web Audio API (sense dependències externes)
const SoundFX = (() => {
  let ctx = null;
  let enabled = true;

  function getContext() {
    if (!ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        ctx = new AudioCtx();
      }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type = 'sine', volume = 0.12, delay = 0) {
    if (!enabled) return;
    const audio = getContext();
    if (!audio) return;

    const osc = audio.createOscillator();
    const gain = audio.createGain();
    const startTime = audio.currentTime + delay;

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(audio.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  return {
    isEnabled() {
      return enabled;
    },
    toggle() {
      enabled = !enabled;
      return enabled;
    },
    playSuccess() {
      playTone(523.25, 0.14, 'triangle', 0.14, 0);
      playTone(659.25, 0.14, 'triangle', 0.14, 0.1);
      playTone(783.99, 0.25, 'triangle', 0.15, 0.2);
    },
    playError() {
      playTone(220, 0.18, 'sawtooth', 0.09, 0);
      playTone(185, 0.22, 'sawtooth', 0.09, 0.14);
    },
    playHint() {
      playTone(587.33, 0.15, 'sine', 0.1, 0);
    },
    playVictory() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        playTone(n, 0.26, 'triangle', 0.16, idx * 0.12);
      });
    }
  };
})();
