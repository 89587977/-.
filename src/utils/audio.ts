/**
 * 温柔低噪的背景氛围音乐（Web Audio 合成，零外链大文件，兼容离线平板）
 * 已移除刺耳的白噪声翻页声，改为极轻柔的暖调爵士和弦毛毡钢琴氛围。
 */

let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let musicTimer: number | null = null;
let chordIndex = 0;
let isPlaying = false;

// 暖琥珀微醺爵士和弦进行（Fmaj7 → Dm9 → Bbmaj7 → C6/9）
const CHORDS: number[][] = [
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [146.83, 220.0, 261.63, 329.63], // Dm9 (soft voicing)
  [116.54, 174.61, 220.0, 293.66], // Bbmaj7
  [130.81, 196.0, 220.0, 293.66], // C6/9
];

function ensureContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.0;

    // 柔和低通滤波，去掉所有毛刺与高频尖锐感
    const lp = audioCtx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 820;
    lp.Q.value = 0.6;

    masterGain.connect(lp);
    lp.connect(audioCtx.destination);
  }
  return audioCtx;
}

function playWarmChord(ctx: AudioContext, dest: GainNode, freqs: number[], duration = 5.4) {
  const now = ctx.currentTime;
  freqs.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const noteGain = ctx.createGain();
    osc.type = idx === 0 ? 'sine' : 'triangle';
    // 极轻微的模拟温暖失谐
    osc.frequency.setValueAtTime(f * (1 + (idx % 2 === 0 ? -0.0012 : 0.0012)), now);

    const start = now + idx * 0.09; // 像轻轻琶音弹下
    noteGain.gain.setValueAtTime(0.0001, start);
    noteGain.gain.linearRampToValueAtTime(idx === 0 ? 0.28 : 0.16, start + 0.85);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, start + duration);

    osc.connect(noteGain);
    noteGain.connect(dest);
    osc.start(start);
    osc.stop(start + duration + 0.15);
  });
}

export function unlockAudio(): void {
  const ctx = ensureContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
}

export function startAmbientMusic(enabled: boolean): void {
  if (!enabled) return;
  const ctx = ensureContext();
  if (!ctx || !masterGain) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }

  const now = ctx.currentTime;
  masterGain.gain.cancelScheduledValues(now);
  masterGain.gain.setValueAtTime(masterGain.gain.value, now);
  masterGain.gain.linearRampToValueAtTime(0.11, now + 1.4);

  if (isPlaying) return;
  isPlaying = true;

  const tick = () => {
    if (!audioCtx || !masterGain || !isPlaying || audioCtx.state !== 'running') return;
    playWarmChord(audioCtx, masterGain, CHORDS[chordIndex % CHORDS.length], 5.6);
    chordIndex++;
  };

  tick();
  musicTimer = window.setInterval(tick, 4800);
}

export function stopAmbientMusic(): void {
  isPlaying = false;
  if (musicTimer !== null) {
    window.clearInterval(musicTimer);
    musicTimer = null;
  }
  if (audioCtx && masterGain) {
    const now = audioCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(masterGain.gain.value, now);
    masterGain.gain.linearRampToValueAtTime(0.0, now + 0.5);
  }
}

export function suspendAudio(): void {
  stopAmbientMusic();
  if (audioCtx && audioCtx.state === 'running') {
    audioCtx.suspend().catch(() => {});
  }
}



/** 极轻微的木质温润触音（低频柔和，不刺耳） */
export function playSoftClick(enabled: boolean): void {
  if (!enabled) return;
  const ctx = ensureContext();
  if (!ctx || ctx.state !== 'running') return;

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(190, ctx.currentTime + 0.05);

    gain.gain.setValueAtTime(0.018, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0005, ctx.currentTime + 0.06);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.065);
  } catch {
    // ignore
  }
}
