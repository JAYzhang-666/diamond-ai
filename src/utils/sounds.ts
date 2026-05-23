let audioCtx: AudioContext | null = null;
const cooldowns = new Map<string, number>();
const COOLDOWN_MS = 30000; // 30s between same sound type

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
  volume: number = 0.03,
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

function canPlay(key: string): boolean {
  const last = cooldowns.get(key) ?? 0;
  if (Date.now() - last < COOLDOWN_MS) return false;
  cooldowns.set(key, Date.now());
  return true;
}

/** Tab/UI click — subtle tick */
export function playClick() {
  playTone(1000, 0.04, 'sine', 0.025);
}

/** Tab switch — gentle two-tone */
export function playTabSwitch() {
  playTone(800, 0.06, 'sine', 0.03);
  setTimeout(() => playTone(1000, 0.05, 'sine', 0.025), 35);
}

/** Alert / warning toast — soft bell-like, cooldown 30s */
export function playAlert() {
  if (!canPlay('alert')) return;
  playTone(660, 0.1, 'sine', 0.035);
  setTimeout(() => playTone(880, 0.12, 'sine', 0.03), 80);
}

/** Critical / error — muted pulse, cooldown 30s */
export function playCritical() {
  if (!canPlay('critical')) return;
  playTone(330, 0.15, 'sine', 0.04);
  setTimeout(() => playTone(440, 0.18, 'sine', 0.04), 120);
}

/** AI typing tick — barely audible */
export function playTypingTick() {
  playTone(1200, 0.015, 'sine', 0.012, false);
}

/** Upload success — soft ascending chime */
export function playUploadSuccess() {
  playTone(523, 0.08, 'sine', 0.035);
  setTimeout(() => playTone(659, 0.08, 'sine', 0.035), 70);
  setTimeout(() => playTone(784, 0.12, 'sine', 0.04), 140);
}

/** Message sent — gentle whoosh */
export function playMessageSent() {
  playTone(400, 0.07, 'sine', 0.02);
  setTimeout(() => playTone(600, 0.06, 'sine', 0.025), 40);
  setTimeout(() => playTone(800, 0.05, 'sine', 0.02), 80);
}

/** Search result — soft confirm */
export function playSearchResult() {
  playTone(500, 0.05, 'sine', 0.02);
  setTimeout(() => playTone(700, 0.05, 'sine', 0.02), 40);
  setTimeout(() => playTone(900, 0.06, 'sine', 0.025), 80);
}

/** Notification ping — subtle */
export function playNotification() {
  playTone(880, 0.06, 'sine', 0.03);
  setTimeout(() => playTone(1100, 0.07, 'sine', 0.035), 50);
}

/** Hover subtle */
export function playHover() {
  playTone(1400, 0.02, 'sine', 0.015, false);
}

/** Error buzz — softer */
export function playError() {
  playTone(150, 0.2, 'sine', 0.035);
}
