/* ──────────────────────────────────────────────────────────────────────
   AMBIENT SYNTH
   No audio files — everything is generated with Web Audio oscillators.
   Called on first user gesture (the ENTER button).

   Layers:
     1. Two detuned saw oscillators at A1, plus a sine fifth at E2,
        sent through a slowly modulating lowpass — gives a slow drone pad.
     2. A loose square-wave arpeggio in A minor that plays sparsely
        from a scheduled interval.
   ────────────────────────────────────────────────────────────────────── */

let audioCtx = null;

export function startAudio() {
  if (audioCtx) return;
  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  } catch (e) {
    return; // Browser doesn't support it — silently skip.
  }

  const master = audioCtx.createGain();
  master.gain.value = 0.06;
  master.connect(audioCtx.destination);

  // Lowpass filter on the pad
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 400;
  filter.Q.value = 1;
  filter.connect(master);

  // Pad oscillators
  const osc1 = audioCtx.createOscillator();
  osc1.type = 'sawtooth';
  osc1.frequency.value = 55;          // A1
  const osc2 = audioCtx.createOscillator();
  osc2.type = 'sawtooth';
  osc2.frequency.value = 55 * 1.003;  // detune
  const osc3 = audioCtx.createOscillator();
  osc3.type = 'sine';
  osc3.frequency.value = 82.4;        // E2 fifth

  const oscGain = audioCtx.createGain();
  oscGain.gain.value = 0.4;
  osc1.connect(oscGain);
  osc2.connect(oscGain);
  osc3.connect(oscGain);
  oscGain.connect(filter);

  osc1.start(); osc2.start(); osc3.start();

  // Slow LFO on filter cutoff for "breathing" pad
  const lfo = audioCtx.createOscillator();
  lfo.frequency.value = 0.05;
  const lfoGain = audioCtx.createGain();
  lfoGain.gain.value = 250;
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  lfo.start();

  // Arpeggio scheduler
  const scale = [220, 261.63, 293.66, 329.63, 392, 440, 523.25, 587.33];

  function playNote(freq, time, len) {
    const o = audioCtx.createOscillator();
    o.type = 'square';
    o.frequency.value = freq;

    const g = audioCtx.createGain();
    g.gain.value = 0;
    g.gain.linearRampToValueAtTime(0.018, time + 0.02);
    g.gain.linearRampToValueAtTime(0, time + len);

    const f = audioCtx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 1800;

    o.connect(f); f.connect(g); g.connect(master);
    o.start(time); o.stop(time + len + 0.1);
  }

  let nextTime = audioCtx.currentTime + 1;
  setInterval(() => {
    if (audioCtx.state !== 'running') return;
    const now = audioCtx.currentTime;
    if (nextTime < now) nextTime = now + 0.1;
    if (Math.random() < 0.7) {
      const note = scale[Math.floor(Math.random() * scale.length)];
      const octaveBoost = Math.random() < 0.3 ? 2 : 1;
      playNote(note * octaveBoost, nextTime, 0.6);
    }
    nextTime += 0.5 + Math.random() * 0.6;
  }, 500);
}
