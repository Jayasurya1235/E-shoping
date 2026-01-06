let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

// Play a short, realistic click composed of a noise transient and a pitched "snap"
export default function playClickSound() {
  try {
    const ctx = getAudioContext();
    if (ctx.state === "suspended") ctx.resume();

    const now = ctx.currentTime;

    // Noise burst (high-frequency transient)
    const bufferSize = Math.floor(ctx.sampleRate * 0.02); // 20ms
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      // small random values, decay envelope applied later
      data[i] = (Math.random() * 2 - 1) * 0.6;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.0001, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.4, now + 0.001);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);

    // High-pitched snap (short oscillator)
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(1800, now);
    osc.frequency.exponentialRampToValueAtTime(600, now + 0.03);
    oscGain.gain.setValueAtTime(0.0001, now);
    oscGain.gain.exponentialRampToValueAtTime(0.18, now + 0.002);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

    // Optional tiny low thump for body
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = "sine";
    sub.frequency.setValueAtTime(120, now);
    subGain.gain.setValueAtTime(0.0001, now);
    subGain.gain.exponentialRampToValueAtTime(0.04, now + 0.004);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);

    // Mix
    noise.connect(noiseGain);
    noiseGain.connect(ctx.destination);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);

    sub.connect(subGain);
    subGain.connect(ctx.destination);

    // Start/stop
    noise.start(now);
    noise.stop(now + 0.04);

    osc.start(now);
    osc.stop(now + 0.05);

    sub.start(now);
    sub.stop(now + 0.06);
  } catch (err) {
    // Fail silently
    // console.warn('playClickSound error', err);
  }
}
