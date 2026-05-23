let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume: number = 0.08,
  rampDown: boolean = true
) {
  try {
    const ctx = getCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    if (rampDown) {
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    }
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Silently fail if audio not available
  }
}

/** Tab/UI click */
export function playClick() {
  playTone(800, 0.06, 'sine', 0.04);
}

/** Tab switch */
export function playTabSwitch() {
  playTone(600, 0.08, 'sine', 0.05);
  setTimeout(() => playTone(900, 0.06, 'sine', 0.04), 40);
}

/** Alert / warning toast */
export function playAlert() {
  playTone(440, 0.12, 'square', 0.06);
  setTimeout(() => playTone(660, 0.15, 'square', 0.06), 100);
}

/** Critical / error */
export function playCritical() {
  playTone(200, 0.2, 'sawtooth', 0.07);
  setTimeout(() => playTone(150, 0.25, 'sawtooth', 0.07), 150);
}

/** AI typing tick */
export function playTypingTick() {
  playTone(1000, 0.02, 'sine', 0.02, false);
}

/** Upload success chime */
export function playUploadSuccess() {
  playTone(523, 0.1, 'sine', 0.06);
  setTimeout(() => playTone(659, 0.1, 'sine', 0.06), 80);
  setTimeout(() => playTone(784, 0.15, 'sine', 0.07), 160);
}

/** Message sent whoosh */
export function playMessageSent() {
  playTone(300, 0.1, 'sine', 0.03);
  setTimeout(() => playTone(500, 0.08, 'sine', 0.04), 50);
  setTimeout(() => playTone(700, 0.06, 'sine', 0.03), 100);
}

/** Search result found */
export function playSearchResult() {
  playTone(400, 0.06, 'sine', 0.03);
  setTimeout(() => playTone(600, 0.06, 'sine', 0.03), 50);
  setTimeout(() => playTone(800, 0.08, 'sine', 0.04), 100);
}

/** Notification ping */
export function playNotification() {
  playTone(880, 0.08, 'sine', 0.05);
  setTimeout(() => playTone(1100, 0.1, 'sine', 0.06), 70);
}

/** Hover subtle */
export function playHover() {
  playTone(1200, 0.03, 'sine', 0.02, false);
}

/** Error buzz */
export function playError() {
  playTone(100, 0.25, 'square', 0.05);
}
