// Tiny synthesized sound effects — no audio files needed.
let ctx: AudioContext | null = null;

// Browsers only allow audio after a user gesture; call this from a tap/key handler.
export const initAudio = () => {
  ctx ??= new AudioContext();
  if (ctx.state === 'suspended') void ctx.resume();
};

const tone = (
  from: number,
  to: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.2,
  delay = 0
) => {
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, start);
  osc.frequency.exponentialRampToValueAtTime(to, start + duration);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration);
};

export const sfx = {
  jump: () => tone(280, 620, 0.16, 'square', 0.06),
  pop: () => {
    tone(700, 1500, 0.08, 'sine', 0.25);
    tone(1500, 2200, 0.06, 'sine', 0.1, 0.05);
  },
  hit: () => tone(220, 55, 0.35, 'sawtooth', 0.15),
  land: () => tone(120, 60, 0.06, 'triangle', 0.08),
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, f * 1.01, 0.22, 'triangle', 0.2, i * 0.13)),
  lose: () => [392, 330, 262].forEach((f, i) => tone(f, f * 0.98, 0.28, 'triangle', 0.18, i * 0.2))
};
