// Tiny WebAudio synth: every sound is made in code, so the game loads no audio
// file. The context is created on the first click, never before, and M mutes it.
export function createAudio() {
  let context = null;
  let muted = false;

  function ensure() {
    if (context) return context;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return null;
      context = new AudioContext();
    } catch {
      return null;
    }
    return context;
  }

  function tone(frequency, seconds, type, gainValue, when = 0) {
    if (muted) return;
    const ctx = ensure();
    if (!ctx) return;
    try {
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      oscillator.type = type;
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0, ctx.currentTime + when);
      gain.gain.linearRampToValueAtTime(gainValue, ctx.currentTime + when + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + when + seconds);
      oscillator.connect(gain);
      gain.connect(ctx.destination);
      oscillator.start(ctx.currentTime + when);
      oscillator.stop(ctx.currentTime + when + seconds + 0.05);
    } catch {
      // Sound is garnish: a failed note never breaks the game.
    }
  }

  function blip() { tone(660, 0.08, 'sine', 0.08); }
  function step() { tone(220, 0.05, 'triangle', 0.04); }
  function chime() { tone(523, 0.12, 'sine', 0.1); tone(784, 0.16, 'sine', 0.1, 0.09); }
  function unlock() { tone(180, 0.1, 'square', 0.06); tone(320, 0.14, 'square', 0.06, 0.1); }
  function pour() { tone(440, 0.3, 'sine', 0.05); tone(330, 0.3, 'sine', 0.05, 0.12); }
  function fanfare() {
    [523, 659, 784, 1047].forEach((frequency, index) => tone(frequency, 0.28, 'triangle', 0.12, index * 0.13));
  }
  function sad() {
    [392, 330, 262].forEach((frequency, index) => tone(frequency, 0.3, 'sine', 0.09, index * 0.16));
  }

  function playEvent(event) {
    if (event === 'oil') chime();
    else if (event === 'unlock') unlock();
    else if (event === 'lit') { pour(); fanfare(); }
    else if (event === 'won') fanfare();
    else if (event === 'lost') sad();
    else if (event === 'talk') blip();
    else if (event === 'wrong') tone(140, 0.12, 'square', 0.05);
  }

  function toggleMute() { muted = !muted; return muted; }

  return { blip, step, chime, unlock, pour, fanfare, sad, playEvent, toggleMute };
}
