// Always-on procedural Web Audio micro-sound engine (mobile + desktop reliable, zero external files)
export interface SoundController {
  unlock: () => void;
  playTap: () => void;
  playTug: () => void;
  playDoorOpen: () => void;
  playSwitch: () => void;
}

let ctx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let unlockListenersBound = false;

function configureAudioSession() {
  try {
    const nav = navigator as Navigator & { audioSession?: { type: string } };
    if (nav.audioSession && nav.audioSession.type !== "playback") {
      nav.audioSession.type = "playback";
    }
  } catch (_) {}
}

function ensureCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  configureAudioSession();
  if (!ctx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      ctx = new AudioCtx();
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-12, ctx.currentTime);
      compressor.ratio.setValueAtTime(6, ctx.currentTime);
      masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(1.0, ctx.currentTime);
      masterGain.connect(compressor);
      compressor.connect(ctx.destination);
    } catch (_) {
      ctx = null;
      masterGain = null;
      return null;
    }
  }
  return ctx;
}

function unlockNow() {
  const c = ensureCtx();
  if (!c) return;
  if (c.state === "suspended" || (c.state as string) === "interrupted") {
    c.resume().catch(() => {});
  }
  // 1-sample silent buffer wakes up iOS Safari & Android WebView audio pipelines
  try {
    const buf = c.createBuffer(1, 1, 22050);
    const src = c.createBufferSource();
    src.buffer = buf;
    src.connect(c.destination);
    src.start(0);
  } catch (_) {}
}

function bindUnlockListeners() {
  if (unlockListenersBound || typeof document === "undefined") return;
  unlockListenersBound = true;

  const onGesture = () => {
    unlockNow();
  };

  const events: Array<keyof DocumentEventMap> = ["touchstart", "touchend", "pointerdown", "click", "keydown"];
  events.forEach((evt) => {
    document.addEventListener(evt, onGesture, { capture: true, passive: true });
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
  });
}

function withRunningCtx(fn: (c: AudioContext, dest: AudioNode) => void) {
  const c = ensureCtx();
  if (!c || !masterGain) return;
  const dest = masterGain;

  if (c.state === "running") {
    fn(c, dest);
    return;
  }

  c.resume()
    .then(() => {
      if (c.state === "running") fn(c, dest);
    })
    .catch(() => {});
}

function scheduleTone(
  c: AudioContext,
  dest: AudioNode,
  freq: number,
  dur: number,
  vol: number,
  type: OscillatorType = "sine",
  freqEnd?: number,
  offsetSec = 0
) {
  const start = c.currentTime + offsetSec;
  const osc = c.createOscillator();
  const gain = c.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (freqEnd && freqEnd > 0) {
    osc.frequency.exponentialRampToValueAtTime(freqEnd, start + dur);
  }

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(vol, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);

  osc.connect(gain);
  gain.connect(dest);
  osc.start(start);
  osc.stop(start + dur + 0.025);
}

export const soundEngine: SoundController = {
  unlock() {
    bindUnlockListeners();
    unlockNow();
  },
  playTap() {
    withRunningCtx((c, dest) => {
      scheduleTone(c, dest, 620, 0.07, 0.14, "triangle", 320);
      scheduleTone(c, dest, 1240, 0.038, 0.05, "sine", 820);
    });
  },
  playSwitch() {
    withRunningCtx((c, dest) => {
      scheduleTone(c, dest, 520, 0.095, 0.13, "sine", 780);
      scheduleTone(c, dest, 1040, 0.07, 0.045, "sine", 1560, 0.01);
    });
  },
  playTug() {
    withRunningCtx((c, dest) => {
      scheduleTone(c, dest, 310, 0.19, 0.18, "triangle", 170);
      scheduleTone(c, dest, 620, 0.11, 0.07, "sine", 340);
    });
  },
  playDoorOpen() {
    // Warm resonant terracotta D-major chord scheduled on Web Audio clock (no setTimeout drift)
    withRunningCtx((c, dest) => {
      scheduleTone(c, dest, 146.83, 0.95, 0.11, "sine", 143, 0);
      scheduleTone(c, dest, 293.66, 0.95, 0.14, "sine", 290, 0);
      scheduleTone(c, dest, 440.0, 0.85, 0.11, "sine", undefined, 0.07);
      scheduleTone(c, dest, 739.99, 0.78, 0.075, "triangle", undefined, 0.14);
    });
  }
};
