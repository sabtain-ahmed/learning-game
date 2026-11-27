let ctx: AudioContext | null = null;

function tone(
  freq: number,
  start: number,
  dur: number,
  type: OscillatorType = "sine",
  vol = 0.15
) {
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === "suspended") ctx.resume();

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const t = ctx.currentTime + start;

  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(vol, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + dur);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + dur);
}

export const playCorrect = () => {
  tone(660, 0, 0.12);
  tone(880, 0.12, 0.2);
};

export const playWrong = () => {
  tone(200, 0, 0.35, "sawtooth", 0.12);
};

export const playWin = () => {
  tone(523, 0, 0.15);
  tone(659, 0.15, 0.15);
  tone(784, 0.3, 0.15);
  tone(1047, 0.45, 0.35);
};

export const playLose = () => {
  tone(400, 0, 0.25, "triangle");
  tone(300, 0.25, 0.25, "triangle");
  tone(200, 0.5, 0.45, "triangle");
};