// 音樂 / 音效 / 手機震動集中區
// - AirHockeyAudio：WebAudio 音效。
// - AirHockeyHaptics：navigator.vibrate 手機震動與冷卻設定。

(() => {
  let audio;
  let sfxBus;
  let ultimateBus;
  let compressor;
  let sharedNoiseBuffer;

  function soundEnabled() {
    const { soundToggle } = window.AirHockeyDOM;
    return Boolean(soundToggle?.checked);
  }

  function ensureAudio() {
    if (!audio) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audio = new AudioContextClass();

      // v79: generated SFX uses regular and ultimate buses before one safety compressor.
      // This keeps combo / scatter / ultimate layers punchy without hard clipping.
      sfxBus = audio.createGain();
      ultimateBus = audio.createGain();
      compressor = audio.createDynamicsCompressor();
      // v79: regular SFX gets a small lift; ultimate layers use a separate boosted bus.
      // The compressor remains the safety net, not a blanket volume reducer.
      sfxBus.gain.value = 0.84;
      ultimateBus.gain.value = 1.18;
      compressor.threshold.value = -14;
      compressor.knee.value = 16;
      compressor.ratio.value = 4.5;
      compressor.attack.value = 0.0025;
      compressor.release.value = 0.2;
      sfxBus.connect(compressor);
      ultimateBus.connect(compressor);
      compressor.connect(audio.destination);
    }
    if (audio.state === "suspended") audio.resume().catch?.(() => {});
    return audio;
  }

  function clampPan(value = 0) {
    const pan = Number(value);
    return Number.isFinite(pan) ? Math.max(-1, Math.min(1, pan)) : 0;
  }

  function routeAudioNode(ctx, node, pan = 0, outputBus = null) {
    const destination = outputBus || sfxBus;
    const safePan = clampPan(pan);
    if (typeof ctx.createStereoPanner === "function") {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(safePan, ctx.currentTime);
      node.connect(panner);
      panner.connect(destination);
      return panner;
    }
    node.connect(destination);
    return null;
  }

  function applyEnvelope(param, start, duration, gain, attack = 0.004) {
    const end = start + Math.max(0.012, duration);
    const peakAt = Math.min(end - 0.004, start + Math.max(0.001, attack));
    param.cancelScheduledValues(start);
    param.setValueAtTime(0.0001, start);
    param.linearRampToValueAtTime(Math.max(0.0001, gain), peakAt);
    param.exponentialRampToValueAtTime(0.001, end);
  }

  function toneSweep(startFreq, endFreq, duration, type = "sine", gain = 0.05, delay = 0, pan = 0, outputBus = null) {
    if (!soundEnabled()) return;
    const ctx = ensureAudio();

    const start = ctx.currentTime + Math.max(0, delay);
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    const from = Math.max(20, Number(startFreq) || 20);
    const to = Math.max(20, Number(endFreq) || from);

    osc.type = type;
    osc.frequency.setValueAtTime(from, start);
    if (Math.abs(to - from) > 0.01) {
      osc.frequency.exponentialRampToValueAtTime(to, start + Math.max(0.012, duration));
    }

    applyEnvelope(amp.gain, start, duration, gain);

    osc.connect(amp);
    routeAudioNode(ctx, amp, pan, outputBus);

    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  function tone(freq, duration, type = "sine", gain = 0.05, delay = 0, pan = 0, outputBus = null) {
    toneSweep(freq, freq, duration, type, gain, delay, pan, outputBus);
  }

  function getNoiseBuffer() {
    const ctx = ensureAudio();
    if (sharedNoiseBuffer && sharedNoiseBuffer.sampleRate === ctx.sampleRate) return sharedNoiseBuffer;
    const length = Math.max(1, Math.floor(ctx.sampleRate * 1.5));
    sharedNoiseBuffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = sharedNoiseBuffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
    return sharedNoiseBuffer;
  }

  function noiseSweep(duration = 0.06, gain = 0.035, startFrequency = 1600, endFrequency = startFrequency, filterType = "bandpass", delay = 0, q = 5, pan = 0, outputBus = null) {
    if (!soundEnabled()) return;
    const ctx = ensureAudio();
    const start = ctx.currentTime + Math.max(0, delay);
    const safeDuration = Math.max(0.012, duration);
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const amp = ctx.createGain();

    source.buffer = getNoiseBuffer();
    filter.type = filterType;
    filter.frequency.setValueAtTime(Math.max(40, startFrequency), start);
    filter.frequency.exponentialRampToValueAtTime(Math.max(40, endFrequency), start + safeDuration);
    filter.Q.setValueAtTime(Math.max(0.1, q), start);
    applyEnvelope(amp.gain, start, safeDuration, gain, 0.002);

    source.connect(filter);
    filter.connect(amp);
    routeAudioNode(ctx, amp, pan, outputBus);
    const maxOffset = Math.max(0, source.buffer.duration - safeDuration - 0.01);
    source.start(start, Math.random() * maxOffset, safeDuration);
    source.stop(start + safeDuration + 0.02);
  }

  function noiseBurst(duration = 0.06, gain = 0.035, frequency = 1600, delay = 0, pan = 0, outputBus = null) {
    noiseSweep(duration, gain, frequency, frequency, "bandpass", delay, 5, pan, outputBus);
  }

  function playNotes(notes, {
    duration = 0.075,
    gap = 0.052,
    type = "sine",
    gain = 0.028,
    delay = 0,
    pan = 0,
    pans = null,
    outputBus = null,
  } = {}) {
    notes.forEach((freq, index) => {
      const notePan = Array.isArray(pans) ? (pans[index] ?? pan) : pan;
      tone(freq, duration, type, gain, delay + index * gap, notePan, outputBus);
    });
  }

  function pitchJitter(amount = 0.035) {
    return 1 + (Math.random() * 2 - 1) * amount;
  }

  function wallSound(power = 1, pan = 0) {
    railHitSound(power, pan);
  }

  function railHitSound(power = 1, pan = 0) {
    const p = Math.max(0.65, Math.min(1.7, power));
    const jitter = pitchJitter(0.045);
    toneSweep((620 + p * 170) * jitter, (390 + p * 80) * jitter, 0.045, "triangle", 0.018 + p * 0.009, 0, pan);
    tone((1280 + p * 260) * jitter, 0.022, "sine", 0.008 + p * 0.004, 0.004, pan);
    noiseSweep(0.032, 0.007 + p * 0.005, 4200, 1900, "bandpass", 0, 6, pan);
  }

  function gatePressureSound(power = 1, defenderSide = "player", pan = 0) {
    const p = Math.max(0.65, Math.min(1.7, power));
    const scale = defenderSide === "ai" ? 0.82 : 1;
    toneSweep(150 * scale, 72 * scale, 0.14, "sine", 0.038 + p * 0.012, 0, pan);
    toneSweep(420 * scale, 210 * scale, 0.085, "triangle", 0.018 + p * 0.006, 0.012, pan);
    noiseSweep(0.09, 0.012 + p * 0.006, 1100, 260, "lowpass", 0.008, 1.3, pan);
  }

  function brickBreakSound(power = 1, variant = "normal", pan = 0) {
    const p = Math.max(0.65, Math.min(1.8, power));
    const jitter = pitchJitter(0.04);
    toneSweep(760 * jitter, 260 * jitter, 0.055, "triangle", 0.017 + p * 0.008, 0, pan);
    noiseSweep(0.065, 0.014 + p * 0.008, 5200, 1450, "bandpass", 0, 3.4, pan);

    if (variant === "power") {
      playNotes([920, 1280], { duration: 0.055, gap: 0.045, type: "sine", gain: 0.016, pan });
    } else if (variant === "gold") {
      playNotes([660, 990, 1320], { duration: 0.12, gap: 0.035, type: "sine", gain: 0.022, pan });
    } else if (variant === "virus") {
      playNotes([880, 240, 620], { duration: 0.042, gap: 0.026, type: "square", gain: 0.014, pan });
      noiseSweep(0.075, 0.012, 3100, 420, "bandpass", 0.012, 7, pan);
    }
  }

  function shieldBlockSound(side = "player", pan = 0) {
    const scale = side === "ai" ? 0.78 : 1;
    toneSweep(240 * scale, 820 * scale, 0.16, "sine", 0.035, 0, pan);
    toneSweep(980 * scale, 510 * scale, 0.11, "triangle", 0.022, 0.018, pan);
    noiseSweep(0.12, 0.013, 5600, 1200, "highpass", 0, 1.2, pan);
  }

  function paddleSound(isAI = false, power = 1, pan = 0) {
    const base = isAI ? 240 : 460;
    tone(base, 0.055, "square", 0.026 + power * 0.018, 0, pan);
    tone(base * 1.52, 0.05, "triangle", 0.018 + power * 0.012, 0.012, pan);
    tone(base * 0.5, 0.075, "sine", 0.02 + power * 0.008, 0, pan);
    noiseBurst(0.04, 0.01 + power * 0.014, isAI ? 1300 : 2200, 0, pan);
  }

  function goalSound(isPlayer = true) {
    const base = isPlayer ? 620 : 150;
    tone(base, 0.12, "sawtooth", 0.055);
    tone(base * 1.25, 0.14, "square", 0.036, 0.09);
    tone(isPlayer ? 920 : 95, 0.18, "triangle", 0.034, 0.18);
    noiseBurst(0.18, 0.028, isPlayer ? 2600 : 900, 0.02);
  }

  function pauseSound() {
    tone(260, 0.06, "triangle", 0.025);
    tone(180, 0.07, "sine", 0.018, 0.045);
  }

  function comboTierSound(tierAt) {
    if (tierAt === 3) {
      playNotes([520, 780], { duration: 0.075, gap: 0.058, type: "triangle", gain: 0.026 });
    } else if (tierAt === 5) {
      playNotes([520, 720, 980], { duration: 0.082, gap: 0.052, type: "triangle", gain: 0.028 });
    } else if (tierAt === 8) {
      toneSweep(180, 82, 0.18, "sine", 0.045);
      playNotes([620, 880, 1180], { duration: 0.095, gap: 0.046, type: "sawtooth", gain: 0.021, delay: 0.025 });
      noiseSweep(0.11, 0.014, 1800, 5200, "bandpass", 0.02, 3);
    } else if (tierAt >= 12) {
      toneSweep(125, 54, 0.28, "sine", 0.06);
      playNotes([440, 660, 880, 1320], { duration: 0.14, gap: 0.048, type: "triangle", gain: 0.03, delay: 0.018 });
      noiseSweep(0.18, 0.022, 900, 6200, "bandpass", 0.02, 2.4);
    }
  }

  function criticalWarningSound(side = "player") {
    const scale = side === "ai" ? 0.82 : 1;
    toneSweep(190 * scale, 105 * scale, 0.18, "sawtooth", 0.036);
    tone(155 * scale, 0.12, "square", 0.025, 0.22);
    tone(125 * scale, 0.15, "square", 0.028, 0.43);
    noiseSweep(0.12, 0.009, 720, 220, "lowpass", 0, 1.1);
  }

  function rageReadySound(side = "player", characterId = "fire") {
    const rootMap = { fire: 220, swap: 294, matrix: 330, clone: 392, virus: 185, sniper: 147 };
    const sideScale = side === "ai" ? 0.78 : 1;
    const root = (rootMap[characterId] || 220) * sideScale;
    toneSweep(root * 0.5, root, 0.18, "sine", 0.038);
    playNotes([root, root * 1.5, root * 2], { duration: 0.11, gap: 0.052, type: characterId === "virus" ? "square" : "triangle", gain: 0.026, delay: 0.06 });
    noiseSweep(0.12, 0.011, 1100, 4200, "bandpass", 0.045, 3.2);
  }

  function powerupSound(type, side = "player", pan = 0) {
    const s = side === "ai" ? 0.82 : 1;
    switch (type) {
      case "shield":
        toneSweep(180 * s, 620 * s, 0.22, "sine", 0.035, 0, pan);
        tone(920 * s, 0.12, "triangle", 0.02, 0.08, pan);
        break;
      case "restore":
        playNotes([392, 523, 659, 784].map((n) => n * s), { duration: 0.11, gap: 0.052, type: "sine", gain: 0.026, pan });
        break;
      case "bigPaddle":
        toneSweep(220 * s, 82 * s, 0.24, "sawtooth", 0.036, 0, pan);
        noiseSweep(0.16, 0.012, 780, 180, "lowpass", 0, 1.2, pan);
        break;
      case "shrinkOpponent":
        toneSweep(980 * s, 170 * s, 0.24, "square", 0.026, 0, pan);
        toneSweep(620 * s, 120 * s, 0.2, "sine", 0.022, 0.025, pan);
        break;
      case "speedBall":
        toneSweep(260 * s, 1680 * s, 0.2, "sawtooth", 0.03, 0, pan);
        noiseSweep(0.16, 0.012, 900, 6200, "highpass", 0.015, 1.4, pan);
        break;
      case "slowBall":
        toneSweep(920 * s, 210 * s, 0.3, "sine", 0.03, 0, pan);
        noiseSweep(0.2, 0.01, 5200, 900, "bandpass", 0, 5.5, pan);
        break;
      case "scatterShot":
        [0, 0.045, 0.09].forEach((delay, i) => {
          toneSweep((720 + i * 180) * s, (260 + i * 70) * s, 0.065, "sawtooth", 0.018, delay, pan);
          noiseSweep(0.05, 0.012, 3600, 1200, "bandpass", delay, 3, pan);
        });
        break;
      case "saw":
        playNotes([190, 260, 175, 285, 205].map((n) => n * s), { duration: 0.045, gap: 0.032, type: "square", gain: 0.021, pan });
        noiseSweep(0.2, 0.014, 2100, 520, "bandpass", 0, 7, pan);
        break;
      default:
        playNotes([720 * s, 1040 * s], { duration: 0.07, gap: 0.045, type: "triangle", gain: 0.026, pan });
    }
  }


  function cloneHitSound(index = 0, pan = 0, power = 1) {
    const step = Math.max(0, Math.min(4, Number(index) || 0));
    const p = Math.max(0.75, Math.min(1.4, Number(power) || 1));
    const root = [720, 810, 910, 1020, 1140][step] || 860;
    toneSweep(root * 1.32, root * 0.78, 0.055, "triangle", 0.024 * p, 0, pan);
    tone(root * 1.9, 0.032, "sine", 0.014 * p, 0.012, pan);
    noiseSweep(0.055, 0.012 * p, 6200, 2100, "highpass", 0, 1.1, pan);
  }

  function virusChainSound(fromPan = 0, toPan = 0, chainIndex = 0) {
    const step = Math.max(0, Math.min(5, Number(chainIndex) || 0));
    const root = 310 + step * 42;
    toneSweep(root * 2.8, root * 0.72, 0.095, "square", 0.024, 0, fromPan);
    noiseSweep(0.085, 0.013, 3600, 420, "bandpass", 0.012, 8, fromPan);
    toneSweep(root * 0.9, root * 2.25, 0.07, "square", 0.027, 0.055, toPan);
    tone(root * 3.1, 0.045, "triangle", 0.016, 0.072, toPan);
    noiseSweep(0.07, 0.014, 900, 5200, "highpass", 0.055, 1.3, toPan);
  }

  function matrixRepairArpeggio(pans = [], side = "player", restoredCount = 0, goldCount = 0) {
    const positions = Array.isArray(pans) && pans.length ? pans : [0, -0.45, 0.45, 0];
    const ascending = side === "player";
    const scale = ascending ? [392, 494, 587, 659, 784, 988, 1175] : [330, 392, 494, 587, 659, 784, 988];
    const notes = positions.slice(0, 9).map((_, index) => scale[index % scale.length]);
    playNotes(notes, {
      duration: 0.115,
      gap: 0.048,
      type: "sine",
      gain: 0.025,
      pans: positions,
    });
    if (restoredCount > 0) {
      toneSweep(220, 440, 0.24, "sine", 0.033, 0.02, 0);
    }
    if (goldCount > 0) {
      const delay = Math.max(0.18, notes.length * 0.048);
      playNotes([880, 1109, 1320], { duration: 0.16, gap: 0.035, type: "triangle", gain: 0.024, delay, pan: 0 });
    }
  }

  function roundWinSound(isPlayer = true) {
    if (isPlayer) {
      playNotes([523, 659, 784], { duration: 0.13, gap: 0.075, type: "triangle", gain: 0.038 });
      toneSweep(150, 82, 0.18, "sine", 0.042);
      noiseSweep(0.13, 0.018, 1200, 4200, "bandpass", 0.015, 2.2);
    } else {
      playNotes([330, 247, 185], { duration: 0.15, gap: 0.085, type: "sawtooth", gain: 0.034 });
      toneSweep(118, 55, 0.25, "sine", 0.05);
      noiseSweep(0.16, 0.016, 1200, 260, "lowpass", 0.015, 1.2);
    }
  }

  function matchWinSound(isPlayer = true) {
    if (!soundEnabled()) return;
    const bus = ensureAudio() && (ultimateBus || sfxBus);
    if (isPlayer) {
      toneSweep(92, 46, 0.36, "sine", 0.078, 0, 0, bus);
      playNotes([392, 523, 659, 784, 1047], { duration: 0.2, gap: 0.085, type: "triangle", gain: 0.044, delay: 0.015, outputBus: bus });
      playNotes([784, 988, 1319], { duration: 0.28, gap: 0.055, type: "sine", gain: 0.034, delay: 0.38, outputBus: bus });
      noiseSweep(0.34, 0.03, 720, 6800, "bandpass", 0.02, 1.7, 0, bus);
    } else {
      toneSweep(112, 38, 0.48, "sine", 0.085, 0, 0, bus);
      playNotes([392, 311, 233, 175], { duration: 0.24, gap: 0.11, type: "sawtooth", gain: 0.041, delay: 0.02, outputBus: bus });
      noiseSweep(0.42, 0.031, 1800, 120, "lowpass", 0.015, 1.1, 0, bus);
    }
  }

  function vsClashSound() {
    if (!soundEnabled()) return;
    const bus = ensureAudio() && (ultimateBus || sfxBus);
    // Layered synthesized stone impact: sub-body, rock crack, grit and delayed rubble.
    toneSweep(92, 38, 0.34, "sine", 0.09, 0, 0, bus);
    toneSweep(310, 96, 0.12, "triangle", 0.044, 0.003, 0, bus);
    noiseSweep(0.18, 0.045, 920, 125, "lowpass", 0, 0.8, 0, bus);
    noiseSweep(0.09, 0.03, 4200, 680, "bandpass", 0.006, 2.1, 0, bus);
    noiseSweep(0.16, 0.021, 760, 180, "lowpass", 0.085, 0.9, -0.18, bus);
    noiseSweep(0.2, 0.018, 620, 110, "lowpass", 0.15, 0.8, 0.22, bus);
    tone(54, 0.27, "sine", 0.052, 0.09, 0, bus);
  }

  function ultimateSound(characterId = "fire", stage = "cast", side = "player") {
    if (!soundEnabled()) return;
    ensureAudio();
    const outputBus = ultimateBus || sfxBus;
    const s = side === "ai" ? 0.94 : 1;
    const f = (value) => value * s;
    const uTone = (freq, duration, type = "sine", gain = 0.05, delay = 0, pan = 0) => tone(freq, duration, type, gain, delay, pan, outputBus);
    const uToneSweep = (startFreq, endFreq, duration, type = "sine", gain = 0.05, delay = 0, pan = 0) => toneSweep(startFreq, endFreq, duration, type, gain, delay, pan, outputBus);
    const uNoiseSweep = (duration, gain, startFrequency, endFrequency, filterType = "bandpass", delay = 0, q = 5, pan = 0) => noiseSweep(duration, gain, startFrequency, endFrequency, filterType, delay, q, pan, outputBus);
    const uPlayNotes = (notes, options = {}) => playNotes(notes, { ...options, outputBus });

    switch (characterId) {
      case "swap":
        if (stage === "cast") uPlayNotes([f(420), f(680), f(420)], { duration: 0.08, gap: 0.055, type: "sine", gain: 0.026 });
        else if (stage === "telegraph") { uToneSweep(f(360), f(980), 0.23, "sine", 0.031); uToneSweep(f(980), f(360), 0.23, "triangle", 0.022, 0.12); }
        else if (stage === "charge") uPlayNotes([f(520), f(760)], { duration: 0.07, gap: 0.075, type: "sine", gain: 0.024 });
        else { uToneSweep(f(1180), f(180), 0.22, "sawtooth", 0.035); uToneSweep(f(150), f(64), 0.24, "sine", 0.05); uNoiseSweep(0.16, 0.018, 5200, 620, "bandpass", 0, 3); }
        break;
      case "matrix":
        if (stage === "cast") uPlayNotes([f(330), f(495), f(660)], { duration: 0.12, gap: 0.025, type: "sine", gain: 0.024 });
        else if (stage === "telegraph") uPlayNotes([f(392), f(523), f(659), f(880)], { duration: 0.1, gap: 0.065, type: "sine", gain: 0.024 });
        else if (stage === "charge") uPlayNotes([f(660), f(990), f(1320)], { duration: 0.12, gap: 0.04, type: "triangle", gain: 0.022 });
        else { uToneSweep(f(180), f(360), 0.24, "sine", 0.034); uPlayNotes([f(440), f(660), f(880)], { duration: 0.18, gap: 0.03, type: "sine", gain: 0.027, delay: 0.04 }); uNoiseSweep(0.15, 0.01, 1400, 4800, "highpass", 0.02, 1.5); }
        break;
      case "clone":
        if (stage === "cast") uPlayNotes([f(620), f(820), f(700), f(980)], { duration: 0.055, gap: 0.038, type: "triangle", gain: 0.02 });
        else if (stage === "telegraph") uPlayNotes([f(660), f(880), f(760), f(1040), f(920)], { duration: 0.06, gap: 0.045, type: "sine", gain: 0.021 });
        else if (stage === "charge") { uToneSweep(f(520), f(1420), 0.16, "triangle", 0.027); uNoiseSweep(0.11, 0.009, 1800, 6200, "highpass", 0.02, 1.2); }
        else { uPlayNotes([f(760), f(980), f(1240), f(1480)], { duration: 0.09, gap: 0.032, type: "square", gain: 0.02 }); uToneSweep(f(130), f(70), 0.2, "sine", 0.038); uNoiseSweep(0.13, 0.017, 4200, 1200, "bandpass", 0, 3.4); }
        break;
      case "virus":
        if (stage === "cast") uPlayNotes([f(620), f(180), f(880), f(240)], { duration: 0.04, gap: 0.032, type: "square", gain: 0.018 });
        else if (stage === "telegraph") { uToneSweep(f(720), f(145), 0.25, "square", 0.025); uNoiseSweep(0.2, 0.012, 3400, 280, "bandpass", 0, 7); }
        else if (stage === "charge") uPlayNotes([f(980), f(310), f(760)], { duration: 0.045, gap: 0.045, type: "square", gain: 0.018 });
        else { uToneSweep(f(980), f(90), 0.28, "sawtooth", 0.032); uPlayNotes([f(260), f(210), f(165)], { duration: 0.085, gap: 0.05, type: "square", gain: 0.022, delay: 0.035 }); uNoiseSweep(0.18, 0.019, 2800, 190, "bandpass", 0, 8); }
        break;
      case "sniper":
        if (stage === "cast") { uToneSweep(f(115), f(52), 0.26, "sine", 0.046); uTone(f(720), 0.055, "sine", 0.018, 0.08); }
        else if (stage === "telegraph") uPlayNotes([f(660), f(660), f(920)], { duration: 0.055, gap: 0.11, type: "sine", gain: 0.022 });
        else if (stage === "charge") { uToneSweep(f(130), f(42), 0.3, "sine", 0.052); uToneSweep(f(520), f(1180), 0.2, "triangle", 0.018, 0.05); }
        else { uToneSweep(f(82), f(38), 0.34, "sine", 0.07); uToneSweep(f(1680), f(170), 0.17, "sawtooth", 0.038, 0.018); uNoiseSweep(0.22, 0.025, 5200, 320, "bandpass", 0.012, 2.2); }
        break;
      case "fire":
      default:
        if (stage === "cast") { uToneSweep(f(150), f(520), 0.24, "sawtooth", 0.033); uNoiseSweep(0.16, 0.009, 420, 2200, "bandpass", 0.02, 2); }
        else if (stage === "telegraph") { uToneSweep(f(210), f(1180), 0.28, "sawtooth", 0.034); uNoiseSweep(0.22, 0.015, 520, 4800, "bandpass", 0, 2.4); }
        else if (stage === "charge") uToneSweep(f(460), f(1460), 0.17, "triangle", 0.026);
        else { uToneSweep(f(105), f(48), 0.3, "sine", 0.064); uToneSweep(f(1280), f(160), 0.2, "sawtooth", 0.042); uNoiseSweep(0.2, 0.026, 5800, 520, "bandpass", 0, 2.2); }
        break;
    }
  }

  window.AirHockeyAudio = {
    ensureAudio,
    tone,
    toneSweep,
    noiseBurst,
    noiseSweep,
    wallSound,
    railHitSound,
    gatePressureSound,
    brickBreakSound,
    shieldBlockSound,
    paddleSound,
    goalSound,
    roundWinSound,
    matchWinSound,
    pauseSound,
    comboTierSound,
    criticalWarningSound,
    rageReadySound,
    powerupSound,
    cloneHitSound,
    virusChainSound,
    matrixRepairArpeggio,
    vsClashSound,
    ultimateSound,
  };
})();

(() => {
  const STORAGE_KEY = "neonBrickBattleHaptics";
  const supported = typeof navigator !== "undefined" && typeof navigator.vibrate === "function";

  const PATTERNS = {
    toggle: 22,
    powerBrick: [24, 18, 28],
    powerup: [35, 22, 58],
    shieldBlock: [24, 18, 32],
    scatterShot: [32, 18, 42],
    goal: [85, 45, 125],
    critical: [55, 42, 55],
    combo3: 25,
    combo5: [30, 20, 42],
    combo8: [45, 25, 68],
    combo12: [60, 35, 92],
  };

  const COOLDOWNS = {
    global: 120,
    toggle: 250,
    powerBrick: 850,
    powerup: 950,
    shieldBlock: 680,
    scatterShot: 900,
    goal: 1300,
    critical: 2600,
    combo3: 520,
    combo5: 720,
    combo8: 980,
    combo12: 1400,
  };

  let installedGame = null;
  let lastGlobalAt = 0;
  const lastByType = Object.create(null);

  function getStoredEnabled() {
    try {
      return localStorage.getItem(STORAGE_KEY) !== "0";
    } catch {
      return true;
    }
  }

  function install(G = window.AirHockeyGame, DOM = window.AirHockeyDOM || {}) {
    if (!G || installedGame === G) return Boolean(installedGame);
    installedGame = G;

    function syncHapticsUI() {
      const enabled = Boolean(G.state?.hapticsEnabled);
      if (DOM.hapticToggle) {
        DOM.hapticToggle.checked = enabled;
        DOM.hapticToggle.disabled = !supported;
        const control = DOM.hapticToggle.closest?.(".system-toggle");
        if (control) {
          const active = enabled && supported;
          control.classList.toggle("is-active", active);
          control.setAttribute("aria-pressed", String(active));
        }
      }
      if (DOM.hapticLabel) {
        DOM.hapticLabel.textContent = supported ? "震動" : "震動不支援";
      }
      if (DOM.hapticReadoutEl) {
        DOM.hapticReadoutEl.textContent = supported ? (enabled ? "ON" : "OFF") : "N/A";
      }
    }

    function setHapticsEnabled(enabled) {
      if (!G.state) return false;
      G.state.hapticsEnabled = Boolean(enabled) && supported;
      G.state.hapticsSupported = supported;
      try {
        localStorage.setItem(STORAGE_KEY, G.state.hapticsEnabled ? "1" : "0");
      } catch {}
      syncHapticsUI();
      return G.state.hapticsEnabled;
    }

    function haptic(type = "powerup", options = {}) {
      if (!supported || !G.state?.hapticsEnabled) return false;

      const pattern = options.pattern || PATTERNS[type] || PATTERNS.powerup;
      const now = performance.now();
      const cooldown = options.cooldown ?? COOLDOWNS[type] ?? 500;
      const globalCooldown = options.globalCooldown ?? COOLDOWNS.global;

      if (!options.force) {
        if (now - lastGlobalAt < globalCooldown) return false;
        if (now - (lastByType[type] || 0) < cooldown) return false;
      }

      try {
        navigator.vibrate(pattern);
        lastGlobalAt = now;
        lastByType[type] = now;
        return true;
      } catch {
        return false;
      }
    }

    function resetHapticRoundFlags() {
      if (G.state) G.state.hapticCriticalTriggered = false;
    }

    function initHaptics() {
      if (!G.state) return;
      G.state.hapticsSupported = supported;
      G.state.hapticsEnabled = supported && getStoredEnabled();
      resetHapticRoundFlags();
      syncHapticsUI();
    }

    Object.assign(G, {
      haptic,
      initHaptics,
      setHapticsEnabled,
      syncHapticsUI,
      resetHapticRoundFlags,
    });

    initHaptics();
    return true;
  }

  window.AirHockeyHaptics = { install, supported, PATTERNS, COOLDOWNS };
  install();
})();


/* ===== background-music.js (kept in feedback.js for centralized audio control) ===== */
(() => {
  const STORAGE_KEY = "neonBrickBattleMusicEnabled";
  const BASE_PATH = "js/media/sound/";
  const MENU_TRACK = {
    id: "menu",
    title: "Tactical Breach",
    file: "Tactical_Breach.mp3",
  };
  const TRACKS = {
    fire: { id: "fire", title: "Copper Skin", character: "弗雷姆", file: "fire-Copper_Skin.mp3" },
    swap: { id: "swap", title: "Break the Grid", character: "席夫特", file: "swap-Break_the_Grid.mp3" },
    matrix: { id: "matrix", title: "The Queen Remains", character: "梅崔克斯", file: "matrix-The_Queen_Remains.mp3" },
    clone: { id: "clone", title: "The Heart of the Rain", character: "艾可", file: "clone-The_Heart_of_the_Rain.mp3" },
    virus: { id: "virus", title: "Fatal Surge", character: "葛利奇", file: "virus-Fatal_Surge.mp3" },
    sniper: { id: "sniper", title: "Architect of Ruin", character: "沃伊德", file: "sniper-Architect_of_Ruin.mp3" },
  };
  const TRACK_IDS = Object.keys(TRACKS);
  // v67: menu BGM, battle soundtrack and picker preview all use full element volume.
  const MENU_VOLUME = 1.0;
  const BATTLE_VOLUME = 1.0;
  const PREVIEW_VOLUME = 1.0;
  const ULTIMATE_DUCK_VOLUME = 0.34;
  const ULTIMATE_DUCK_ATTACK_MS = 105;
  const ULTIMATE_DUCK_RELEASE_MS = 420;

  let installed = false;
  let G = null;
  let DOM = {};
  let audio = null;
  let previewAudio = null;
  let enabled = true;
  let context = "menu";
  let battleActive = false;
  let currentPlayerCharacterId = "fire";
  let selectedTrackId = "default";
  let currentTrackId = null;
  let fadeGeneration = 0;
  let switchTimer = 0;
  let pendingPlay = false;
  let pausedByMusicToggle = false;
  let endedWhileDisabled = false;
  let pickerOpen = false;
  let menuPausedForPicker = false;
  let previewTrackId = null;
  let profileTrackId = "fire";
  let onlineSelectionLocked = false;
  let onlineSelectionLockMessage = "";
  const failedSources = new Set();
  let duckUntil = 0;
  let duckLevel = ULTIMATE_DUCK_VOLUME;
  let duckTimer = 0;
  let duckGeneration = 0;

  function getStoredEnabled() {
    try {
      return localStorage.getItem(STORAGE_KEY) !== "0";
    } catch {
      return true;
    }
  }

  function saveEnabled() {
    try {
      localStorage.setItem(STORAGE_KEY, enabled ? "1" : "0");
    } catch {}
  }

  function trackSource(track) {
    return track ? `${BASE_PATH}${track.file}` : "";
  }

  function sourceMatches(el, track) {
    const src = trackSource(track);
    return Boolean(el?.src && src && el.src.endsWith(src));
  }

  function getAudio() {
    if (audio) return audio;
    audio = new Audio();
    audio.preload = "auto";
    audio.playsInline = true;
    audio.volume = 0;
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError);
    return audio;
  }

  function getPreviewAudio() {
    if (previewAudio) return previewAudio;
    previewAudio = new Audio();
    previewAudio.preload = "auto";
    previewAudio.playsInline = true;
    previewAudio.volume = PREVIEW_VOLUME;
    previewAudio.addEventListener("ended", () => {
      previewTrackId = null;
      renderSelectionUI();
    });
    previewAudio.addEventListener("error", () => {
      console.warn("Music preview file could not be loaded:", previewAudio?.src || "unknown source");
      previewTrackId = null;
      renderSelectionUI();
    });
    return previewAudio;
  }

  function cancelFade() {
    fadeGeneration += 1;
    if (switchTimer) {
      clearTimeout(switchTimer);
      switchTimer = 0;
    }
  }

  function clockNow() {
    return typeof performance !== "undefined" && typeof performance.now === "function"
      ? performance.now()
      : Date.now();
  }

  function isUltimateDucked() {
    return context === "battle" && battleActive && duckUntil > clockNow();
  }

  function effectiveVolume(volume) {
    const requested = Math.max(0, Math.min(1, Number(volume) || 0));
    return isUltimateDucked() ? Math.min(requested, duckLevel) : requested;
  }

  function clearUltimateDuck({ restore = false } = {}) {
    duckGeneration += 1;
    duckUntil = 0;
    if (duckTimer) {
      clearTimeout(duckTimer);
      duckTimer = 0;
    }
    if (restore && enabled && context === "battle" && battleActive && audio && !audio.paused) {
      fadeTo(BATTLE_VOLUME, ULTIMATE_DUCK_RELEASE_MS);
    }
  }

  function duckForUltimate(durationMs = 2500, level = ULTIMATE_DUCK_VOLUME) {
    if (!enabled || context !== "battle" || !battleActive) return false;
    const now = clockNow();
    const safeDuration = Math.max(500, Number(durationMs) || 2500);
    duckLevel = Math.max(0.2, Math.min(0.65, Number(level) || ULTIMATE_DUCK_VOLUME));
    duckUntil = Math.max(duckUntil, now + safeDuration);
    const generation = ++duckGeneration;

    if (duckTimer) clearTimeout(duckTimer);
    const el = getAudio();
    if (!el.paused) fadeTo(duckLevel, ULTIMATE_DUCK_ATTACK_MS);

    const release = () => {
      if (generation !== duckGeneration) return;
      const remaining = duckUntil - clockNow();
      if (remaining > 16) {
        duckTimer = window.setTimeout(release, remaining);
        return;
      }
      duckTimer = 0;
      duckUntil = 0;
      if (enabled && context === "battle" && battleActive && audio && !audio.paused) {
        fadeTo(BATTLE_VOLUME, ULTIMATE_DUCK_RELEASE_MS);
      }
    };

    duckTimer = window.setTimeout(release, Math.max(0, duckUntil - now));
    return true;
  }

  function fadeTo(targetVolume, duration = 500, onDone = null) {
    const el = getAudio();
    const generation = ++fadeGeneration;
    const startVolume = Number.isFinite(el.volume) ? el.volume : 0;
    const safeTarget = Math.max(0, Math.min(1, targetVolume));
    const safeDuration = Math.max(0, duration);
    const startAt = performance.now();

    if (!safeDuration) {
      el.volume = safeTarget;
      if (typeof onDone === "function") onDone();
      return;
    }

    const step = (now) => {
      if (generation !== fadeGeneration) return;
      const progress = Math.min(1, (now - startAt) / safeDuration);
      el.volume = startVolume + (safeTarget - startVolume) * progress;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else if (typeof onDone === "function") {
        onDone();
      }
    };
    requestAnimationFrame(step);
  }

  async function tryPlay() {
    if (!enabled) return false;
    const el = getAudio();
    try {
      await el.play();
      pendingPlay = false;
      return true;
    } catch (error) {
      pendingPlay = error?.name === "NotAllowedError";
      return false;
    }
  }

  function setSource(track, {
    loop = false,
    fadeIn = 0,
    volume = BATTLE_VOLUME,
    restart = true,
  } = {}) {
    if (!track || !enabled) return;
    const el = getAudio();
    const src = trackSource(track);
    if (!src) return;

    cancelFade();
    currentTrackId = track.id;
    el.loop = Boolean(loop);

    const sameSource = sourceMatches(el, track);
    if (!sameSource) {
      el.src = src;
      el.load();
    }
    if (restart || !sameSource || el.ended) {
      try {
        el.currentTime = 0;
      } catch {}
    }

    const targetVolume = effectiveVolume(volume);
    el.volume = fadeIn > 0 ? 0 : targetVolume;
    tryPlay().then((played) => {
      if (!played || !enabled) return;
      if (fadeIn > 0) fadeTo(targetVolume, fadeIn);
      else el.volume = targetVolume;
    });
    renderSelectionUI();
  }

  function switchTo(track, {
    loop = false,
    fadeOut = 360,
    fadeIn = 0,
    volume = BATTLE_VOLUME,
  } = {}) {
    if (!track || !enabled) return;
    const el = getAudio();

    if (sourceMatches(el, track)) {
      cancelFade();
      currentTrackId = track.id;
      el.loop = Boolean(loop);
      const targetVolume = effectiveVolume(volume);
      const target = fadeIn > 0 ? 0 : targetVolume;
      if (el.paused) el.volume = target;
      tryPlay().then((played) => {
        if (!played || !enabled) return;
        if (fadeIn > 0) fadeTo(targetVolume, fadeIn);
        else el.volume = targetVolume;
      });
      renderSelectionUI();
      return;
    }

    if (!el.src || el.paused || el.volume <= 0.005) {
      setSource(track, { loop, fadeIn, volume, restart: true });
      return;
    }

    cancelFade();
    fadeTo(0, fadeOut, () => {
      if (!enabled) return;
      switchTimer = window.setTimeout(() => {
        switchTimer = 0;
        setSource(track, { loop, fadeIn, volume, restart: true });
      }, 35);
    });
  }

  function stop({ fadeOut = 500, clear = false } = {}) {
    if (!audio) return;
    cancelFade();
    fadeTo(0, fadeOut, () => {
      if (!audio) return;
      audio.pause();
      if (clear) {
        audio.removeAttribute("src");
        audio.load();
        currentTrackId = null;
      }
    });
  }

  function pauseForMusicToggle() {
    if (!audio || audio.paused) return;
    // 關閉音樂是「暫停」而不是停止：保留 currentTime，且不做淡出。
    cancelFade();
    audio.pause();
  }

  function randomTrack(excludeId = null, excludeFailed = true) {
    let ids = TRACK_IDS.filter((id) => id !== excludeId);
    if (excludeFailed) {
      const clean = ids.filter((id) => !failedSources.has(trackSource(TRACKS[id])));
      if (clean.length) ids = clean;
    }
    if (!ids.length) ids = TRACK_IDS.slice();
    const id = ids[Math.floor(Math.random() * ids.length)] || "fire";
    return TRACKS[id];
  }

  function resolvedDefaultTrack() {
    return TRACKS[currentPlayerCharacterId] || TRACKS.fire;
  }

  function selectedTrack() {
    if (selectedTrackId === "default") return resolvedDefaultTrack();
    if (selectedTrackId === "random") {
      const lockedRandom = TRACKS[profileTrackId] || randomTrack(null);
      profileTrackId = lockedRandom.id;
      return lockedRandom;
    }
    return TRACKS[selectedTrackId] || resolvedDefaultTrack();
  }

  function getResolvedSelectedTrackId() {
    return selectedTrack()?.id || resolvedDefaultTrack().id;
  }

  function dispatchSelectionChange(source = "local") {
    window.dispatchEvent(new CustomEvent("air-hockey-music-selection-change", {
      detail: {
        source,
        selectedTrackId,
        resolvedTrackId: getResolvedSelectedTrackId(),
      },
    }));
  }

  function setOnlineSelectionLock(locked, message = "") {
    onlineSelectionLocked = Boolean(locked);
    onlineSelectionLockMessage = String(message || "");
    if (onlineSelectionLocked && pickerOpen) closePicker();
    renderSelectionUI();
    return onlineSelectionLocked;
  }

  function enterCharacterSelect() {
    clearUltimateDuck({ restore: false });
    context = "menu";
    battleActive = false;
    endedWhileDisabled = false;
    renderNowPlayingUI();
    if (!enabled || pickerOpen) return;
    // 選角畫面的 Tactical Breach：直接切換、直接播放，不淡入也不淡出。
    setSource(MENU_TRACK, { loop: true, fadeIn: 0, volume: MENU_VOLUME, restart: false });
  }

  function startBattleMusic(playerCharacterId = "fire") {
    clearUltimateDuck({ restore: false });
    if (TRACKS[playerCharacterId]) currentPlayerCharacterId = playerCharacterId;
    context = "battle";
    battleActive = true;
    pausedByMusicToggle = false;
    endedWhileDisabled = false;
    failedSources.clear();
    renderSelectionUI();
    if (!enabled) return;
    // VS 過場是唯一的「進場淡入」：選角 BGM 立即停止，戰鬥歌曲由 0 淡入。
    setSource(selectedTrack(), { loop: false, fadeIn: 1050, volume: BATTLE_VOLUME, restart: true });
  }

  function ensureBattleMusic(playerCharacterId = "fire") {
    if (TRACKS[playerCharacterId]) currentPlayerCharacterId = playerCharacterId;
    if (context === "battle" && battleActive && audio?.src) {
      if (!audio.paused || !enabled) return;
      // 這裡只是補救瀏覽器阻擋播放，不額外套用淡入。
      audio.volume = Math.max(audio.volume || 0, effectiveVolume(BATTLE_VOLUME));
      tryPlay();
      return;
    }
    startBattleMusic(playerCharacterId);
  }

  function endMatch() {
    clearUltimateDuck({ restore: false });
    context = "ended";
    battleActive = false;
    endedWhileDisabled = false;
    renderNowPlayingUI();
    // 一般 BO3／挑戰失敗仍維持結束淡出。
    stop({ fadeOut: 900, clear: false });
  }

  // v83：完成「挑戰全員」後，不再把戰鬥音樂淡出。
  // 強制從頭播放玩家角色的專屬歌曲，並在全員制霸畫面停留期間循環。
  // 這裡不改 selectedTrackId，因此再次挑戰時仍會沿用玩家原本選擇的戰鬥歌曲。
  function playVictoryMusic(playerCharacterId = "fire") {
    clearUltimateDuck({ restore: false });
    if (TRACKS[playerCharacterId]) currentPlayerCharacterId = playerCharacterId;
    const track = TRACKS[currentPlayerCharacterId] || TRACKS.fire;

    context = "victory";
    battleActive = false;
    pausedByMusicToggle = false;
    endedWhileDisabled = false;
    failedSources.clear();
    renderSelectionUI();
    if (!enabled) return false;

    setSource(track, {
      loop: true,
      fadeIn: 720,
      volume: BATTLE_VOLUME,
      restart: true,
    });
    return true;
  }

  function playNextBattleTrack({ fadeIn = 0 } = {}) {
    if (!battleActive || context !== "battle") return;
    const next = randomTrack(currentTrackId);
    // 自然播完接下一首時不做淡入，直接維持戰鬥音量連播。
    setSource(next, { loop: false, fadeIn, volume: BATTLE_VOLUME, restart: true });
  }

  function handleEnded() {
    if (context !== "battle" || !battleActive) return;
    if (!enabled) {
      endedWhileDisabled = true;
      return;
    }
    endedWhileDisabled = false;
    playNextBattleTrack({ fadeIn: 0 });
  }

  function handleError() {
    if (!audio?.src) return;
    failedSources.add(audio.src);
    console.warn("Background music file could not be loaded:", audio.src);
    if (context !== "battle" || !battleActive || !enabled) return;
    if (failedSources.size >= TRACK_IDS.length) {
      stop({ fadeOut: 0, clear: false });
      return;
    }
    const next = randomTrack(currentTrackId, true);
    setSource(next, { loop: false, fadeIn: 0, volume: BATTLE_VOLUME, restart: true });
  }

  function setEnabled(nextEnabled) {
    enabled = Boolean(nextEnabled);
    saveEnabled();
    if (DOM.musicToggle) DOM.musicToggle.checked = enabled;

    if (!enabled) {
      pausedByMusicToggle = true;
      stopPreview();
      pauseForMusicToggle();
      renderNowPlayingUI();
      return false;
    }

    if (pickerOpen) {
      // 歌曲選單開啟時，選角 BGM 維持暫停；使用者點歌曲後才播放試聽。
      return true;
    }

    if (context === "battle" && battleActive) {
      if (endedWhileDisabled || audio?.ended) {
        endedWhileDisabled = false;
        // 若剛好停在歌曲終點，視為「重新啟動音樂」，下一首由 0 淡入。
        const next = randomTrack(currentTrackId);
        setSource(next, { loop: false, fadeIn: 520, volume: BATTLE_VOLUME, restart: true });
      } else if (audio?.src) {
        // 遊戲中從暫停恢復：保留原播放位置，從 0 淡入。
        cancelFade();
        audio.volume = 0;
        tryPlay().then((played) => {
          if (played && enabled) fadeTo(effectiveVolume(BATTLE_VOLUME), 520);
        });
      } else {
        startBattleMusic(currentPlayerCharacterId);
      }
    } else if (context === "menu") {
      // 選角畫面的音樂開關恢復時直接播放，不淡入。
      if (audio?.src && sourceMatches(audio, MENU_TRACK)) {
        cancelFade();
        audio.loop = true;
        audio.volume = MENU_VOLUME;
        tryPlay();
      } else {
        enterCharacterSelect();
      }
    } else if (context === "victory") {
      const track = TRACKS[currentPlayerCharacterId] || TRACKS.fire;
      const el = getAudio();
      cancelFade();
      currentTrackId = track.id;
      el.loop = true;
      if (!sourceMatches(el, track)) {
        el.src = trackSource(track);
        el.load();
        try { el.currentTime = 0; } catch {}
      }
      el.volume = 0;
      tryPlay().then((played) => {
        if (played && enabled && context === "victory") {
          fadeTo(BATTLE_VOLUME, 520);
        }
      });
    }
    pausedByMusicToggle = false;
    renderNowPlayingUI();
    return true;
  }

  function syncCharacterDefault(playerCharacterId) {
    const before = getResolvedSelectedTrackId();
    if (TRACKS[playerCharacterId]) {
      currentPlayerCharacterId = playerCharacterId;
      if (selectedTrackId === "default" && !previewTrackId) profileTrackId = playerCharacterId;
    }
    renderSelectionUI();
    if (selectedTrackId === "default" && before !== getResolvedSelectedTrackId()) {
      dispatchSelectionChange("character-default");
    }
  }

  function selectTrack(trackId, options = {}) {
    const force = Boolean(options.force);
    if (onlineSelectionLocked && !force) {
      G?.showBanner?.(G.state, onlineSelectionLockMessage || "網路對戰歌曲由房主決定", 1100);
      return false;
    }
    if (trackId !== "default" && trackId !== "random" && !TRACKS[trackId]) return false;
    selectedTrackId = trackId;
    if (trackId === "default") profileTrackId = resolvedDefaultTrack().id;
    else if (trackId === "random") profileTrackId = randomTrack(null)?.id || resolvedDefaultTrack().id;
    else if (TRACKS[trackId]) profileTrackId = trackId;
    renderSelectionUI();
    if (!options.silent) dispatchSelectionChange(options.source || "local");
    return true;
  }

  function applyOnlineTrack(trackId) {
    if (!TRACKS[trackId]) return false;
    return selectTrack(trackId, { force: true, silent: true, source: "online" });
  }

  function selectedTitle() {
    if (selectedTrackId === "default") return `預設・${resolvedDefaultTrack().title}`;
    if (selectedTrackId === "random") return "隨機";
    return TRACKS[selectedTrackId]?.title || resolvedDefaultTrack().title;
  }

  function resolveProfileTrackId() {
    if (previewTrackId && TRACKS[previewTrackId]) return previewTrackId;
    if (profileTrackId && TRACKS[profileTrackId]) return profileTrackId;
    if (selectedTrackId === "default") return resolvedDefaultTrack().id;
    if (TRACKS[selectedTrackId]) return selectedTrackId;
    return resolvedDefaultTrack().id;
  }

  function renderCharacterProfile() {
    const characterId = resolveProfileTrackId();
    const stories = window.AirHockeyCharacterStories?.CHARACTER_STORIES || {};
    const labels = window.AirHockeyCharacterStories?.STAT_LABELS || {};
    const characters = window.AirHockeyCharacters?.CHARACTER_DATA || {};
    const story = stories[characterId];
    const character = characters[characterId];
    const track = TRACKS[characterId];
    if (!story || !character || !track || !DOM.musicCharacterProfile) return;

    DOM.musicCharacterProfile.style.setProperty("--profile-primary", character.primary || "#38e8ff");
    DOM.musicCharacterProfile.style.setProperty("--profile-secondary", character.secondary || "#b981ff");
    DOM.musicCharacterProfile.dataset.character = characterId;

    if (DOM.musicCharacterPortrait) {
      DOM.musicCharacterPortrait.src = story.portrait || `js/media/vs/${characterId}.jpg`;
      DOM.musicCharacterPortrait.alt = `${character.codename}角色頭像`;
    }
    if (DOM.musicCharacterName) DOM.musicCharacterName.textContent = `${character.codename}｜${character.name}`;
    if (DOM.musicCharacterTrack) DOM.musicCharacterTrack.textContent = track.title;
    if (DOM.musicCharacterRole) DOM.musicCharacterRole.textContent = character.role;
    if (DOM.musicCharacterPersonality) DOM.musicCharacterPersonality.textContent = `性格：${story.personality}`;
    if (DOM.musicCharacterStory) DOM.musicCharacterStory.textContent = story.story;

    if (DOM.musicCharacterStats) {
      DOM.musicCharacterStats.replaceChildren();
      Object.entries(story.stats || {}).forEach(([key, rawValue]) => {
        const value = Math.max(0, Math.min(10, Number(rawValue) || 0));
        const row = document.createElement("div");
        row.className = "music-character-stat-row";

        const label = document.createElement("span");
        label.className = "music-character-stat-label";
        label.textContent = labels[key] || key;

        const meter = document.createElement("span");
        meter.className = "music-character-stat-meter";
        meter.setAttribute("role", "meter");
        meter.setAttribute("aria-valuemin", "0");
        meter.setAttribute("aria-valuemax", "10");
        meter.setAttribute("aria-valuenow", String(value));
        meter.setAttribute("aria-label", `${labels[key] || key} ${value} / 10`);
        for (let index = 1; index <= 10; index += 1) {
          const segment = document.createElement("i");
          if (index <= value) segment.classList.add("active");
          meter.appendChild(segment);
        }

        const number = document.createElement("strong");
        number.textContent = `${value}/10`;
        row.append(label, meter, number);
        DOM.musicCharacterStats.appendChild(row);
      });
    }
  }

  function renderNowPlayingUI() {
    const badge = DOM.nowPlayingTrack;
    const titleEl = DOM.nowPlayingTitle;
    if (!badge || !titleEl) return;

    const battleTrack = TRACKS[currentTrackId] || null;
    const shouldShow = context === "battle" && battleActive && Boolean(battleTrack);
    badge.classList.toggle("show", shouldShow);
    badge.classList.toggle("paused", shouldShow && !enabled);
    badge.parentElement?.classList.toggle("music-visible", shouldShow);
    badge.setAttribute("aria-hidden", shouldShow ? "false" : "true");
    badge.disabled = !shouldShow;

    if (shouldShow) {
      titleEl.textContent = battleTrack.title;
      const action = enabled ? "點擊暫停音樂" : "點擊恢復音樂";
      badge.setAttribute("title", `${enabled ? "目前播放" : "音樂已暫停"}：${battleTrack.title}；${action}`);
      badge.setAttribute("aria-label", `${enabled ? "目前播放" : "音樂已暫停"}：${battleTrack.title}。${action}`);
    } else {
      badge.setAttribute("aria-label", "目前沒有播放戰鬥音樂");
    }
  }

  function renderSelectionUI() {
    const title = selectedTitle();
    if (DOM.musicSelectCurrent) DOM.musicSelectCurrent.textContent = title;
    if (DOM.mobileMusicSelectCurrent) DOM.mobileMusicSelectCurrent.textContent = title;
    [DOM.musicSelectButton, DOM.mobileMusicSelectButton].forEach((button) => {
      if (!button) return;
      button.disabled = onlineSelectionLocked;
      button.classList.toggle("online-music-locked", onlineSelectionLocked);
      button.setAttribute("aria-disabled", onlineSelectionLocked ? "true" : "false");
      button.setAttribute("title", onlineSelectionLocked
        ? (onlineSelectionLockMessage || `房主已選擇：${title}`)
        : `目前戰鬥音樂：${title}`);
    });
    DOM.musicTrackOptions?.forEach?.((button) => {
      const id = button.dataset.musicTrack;
      const active = id === selectedTrackId;
      const previewing = id === previewTrackId;
      button.classList.toggle("active", active);
      button.classList.toggle("previewing", previewing);
      button.setAttribute("aria-selected", active ? "true" : "false");
      button.setAttribute("data-previewing", previewing ? "true" : "false");
    });
    renderCharacterProfile();
    renderNowPlayingUI();
  }

  function previewTrackForSelection(trackId) {
    if (!enabled) return false;
    let track = null;
    if (trackId === "default") track = resolvedDefaultTrack();
    else if (trackId === "random") track = randomTrack(previewTrackId);
    else track = TRACKS[trackId];
    if (!track) return false;

    const el = getPreviewAudio();
    previewTrackId = track.id;
    profileTrackId = track.id;
    el.pause();
    el.src = trackSource(track);
    el.currentTime = 0;
    el.volume = PREVIEW_VOLUME;
    el.load();
    el.play().catch((error) => {
      if (error?.name !== "AbortError") {
        console.warn("Music preview could not start:", error);
      }
    });
    renderSelectionUI();
    return true;
  }

  function stopPreview() {
    if (!previewAudio) {
      previewTrackId = null;
      renderSelectionUI();
      return;
    }
    previewAudio.pause();
    previewAudio.removeAttribute("src");
    previewAudio.load();
    previewTrackId = null;
    renderSelectionUI();
  }

  function pauseMenuForPicker() {
    menuPausedForPicker = false;
    if (context !== "menu" || !audio) return;
    cancelFade();
    if (!audio.paused) {
      audio.pause();
      menuPausedForPicker = true;
    } else if (sourceMatches(audio, MENU_TRACK)) {
      menuPausedForPicker = true;
    }
  }

  function resumeMenuAfterPicker() {
    if (!enabled || context !== "menu") {
      menuPausedForPicker = false;
      return;
    }
    const el = getAudio();
    if (!sourceMatches(el, MENU_TRACK)) {
      menuPausedForPicker = false;
      enterCharacterSelect();
      return;
    }
    el.loop = true;
    el.volume = MENU_VOLUME;
    tryPlay();
    menuPausedForPicker = false;
  }

  function openPicker() {
    if (onlineSelectionLocked) {
      G?.showBanner?.(G.state, onlineSelectionLockMessage || "網路對戰歌曲由房主決定", 1100);
      return;
    }
    if (!DOM.musicPickerOverlay || pickerOpen) return;
    pickerOpen = true;
    pauseMenuForPicker();
    stopPreview();
    if (selectedTrackId === "default") profileTrackId = resolvedDefaultTrack().id;
    else if (TRACKS[selectedTrackId]) profileTrackId = selectedTrackId;
    else if (!TRACKS[profileTrackId]) profileTrackId = resolvedDefaultTrack().id;
    DOM.musicPickerOverlay.classList.add("show");
    DOM.musicPickerOverlay.setAttribute("aria-hidden", "false");
    DOM.musicSelectButton?.setAttribute("aria-expanded", "true");
    DOM.mobileMusicSelectButton?.setAttribute("aria-expanded", "true");
    renderSelectionUI();
    window.setTimeout(() => {
      DOM.musicTrackOptions?.find?.((button) => button.classList.contains("active"))?.focus?.();
    }, 0);
  }

  function closePicker() {
    if (!DOM.musicPickerOverlay || !pickerOpen) return;
    pickerOpen = false;
    stopPreview();
    DOM.musicPickerOverlay.classList.remove("show");
    DOM.musicPickerOverlay.setAttribute("aria-hidden", "true");
    DOM.musicSelectButton?.setAttribute("aria-expanded", "false");
    DOM.mobileMusicSelectButton?.setAttribute("aria-expanded", "false");
    resumeMenuAfterPicker();
  }

  function unlockPlayback() {
    if (!enabled || pickerOpen) return;

    // 瀏覽器禁止「沒有使用者手勢的自動播放」。首次點擊必須在同一個
    // pointer/click/keydown 事件裡直接呼叫 play()；不能依賴先前 Promise 的
    // NotAllowedError 狀態，否則第一次點遊戲本體時 pendingPlay 可能尚未寫入。
    if (context === "menu") {
      const el = getAudio();
      cancelFade();
      currentTrackId = MENU_TRACK.id;
      el.loop = true;
      if (!sourceMatches(el, MENU_TRACK)) {
        el.src = trackSource(MENU_TRACK);
        el.load();
        try { el.currentTime = 0; } catch {}
      }
      el.volume = MENU_VOLUME;
      tryPlay();
      return;
    }

    if (context === "battle" && battleActive) {
      ensureBattleMusic(currentPlayerCharacterId);
      return;
    }

    if (context === "victory") {
      const track = TRACKS[currentPlayerCharacterId] || TRACKS.fire;
      const el = getAudio();
      cancelFade();
      currentTrackId = track.id;
      el.loop = true;
      if (!sourceMatches(el, track)) {
        el.src = trackSource(track);
        el.load();
        try { el.currentTime = 0; } catch {}
      }
      el.volume = BATTLE_VOLUME;
      tryPlay();
    }
  }

  function install(game = window.AirHockeyGame, dom = window.AirHockeyDOM || {}) {
    if (installed) return true;
    G = game || null;
    DOM = dom || {};
    installed = true;
    enabled = getStoredEnabled();
    currentPlayerCharacterId = G?.getCharacterId?.("player") || "fire";
    selectedTrackId = "default";
    profileTrackId = currentPlayerCharacterId;
    if (DOM.musicToggle) DOM.musicToggle.checked = enabled;

    DOM.musicSelectButton?.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      openPicker();
    });
    DOM.mobileMusicSelectButton?.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      openPicker();
    });
    DOM.musicPickerBackdrop?.addEventListener("click", closePicker);
    DOM.musicPickerCloseButton?.addEventListener("click", closePicker);
    DOM.musicTrackOptions?.forEach?.((button) => {
      button.addEventListener("click", () => {
        const trackId = button.dataset.musicTrack;
        selectTrack(trackId);
        previewTrackForSelection(trackId);
      });
    });
    DOM.musicToggle?.addEventListener("change", () => {
      const isOn = setEnabled(DOM.musicToggle.checked);
      G?.showBanner?.(G.state, isOn ? "音樂：開" : "音樂：暫停", 850);
    });
    DOM.nowPlayingTrack?.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (context !== "battle" || !battleActive) return;
      const isOn = setEnabled(!enabled);
      G?.showBanner?.(G.state, isOn ? "音樂：恢復" : "音樂：暫停", 850);
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && pickerOpen) {
        event.stopPropagation();
        closePicker();
        return;
      }
      unlockPlayback();
    }, { capture: true });

    // 捕捉階段監聽整份文件：點角色卡、邊框、按鈕或畫布，都能解除瀏覽器
    // 的 autoplay 鎖。click 是 pointerdown 的保險，避免個別瀏覽器只承認 click。
    document.addEventListener("pointerdown", unlockPlayback, { capture: true, passive: true });
    document.addEventListener("touchstart", unlockPlayback, { capture: true, passive: true });
    document.addEventListener("click", unlockPlayback, { capture: true, passive: true });

    syncCharacterDefault(currentPlayerCharacterId);
    renderSelectionUI();
    // 先設定並預載 Tactical Breach；若瀏覽器阻擋 autoplay，第一次在遊戲內
    // 任意點擊會立即解除鎖定並播放。選角 BGM 不使用淡入。
    enterCharacterSelect();

    if (G) {
      Object.assign(G, {
        enterCharacterSelectMusic: enterCharacterSelect,
        startBattleMusic,
        ensureBattleMusic,
        endMatchMusic: endMatch,
        playVictoryMusic,
        duckBattleMusicForUltimate: duckForUltimate,
        syncCharacterMusicDefault: syncCharacterDefault,
        setMusicEnabled: setEnabled,
      });
    }
    return true;
  }

  window.AirHockeyMusic = {
    install,
    TRACKS,
    MENU_TRACK,
    enterCharacterSelect,
    startBattleMusic,
    ensureBattleMusic,
    endMatch,
    playVictoryMusic,
    duckForUltimate,
    syncCharacterDefault,
    setEnabled,
    selectTrack,
    openPicker,
    closePicker,
    isEnabled: () => enabled,
    getSelectedTrackId: () => selectedTrackId,
    getResolvedSelectedTrackId,
    setOnlineSelectionLock,
    applyOnlineTrack,
  };
})();
