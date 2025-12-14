// services/audioService.ts

let audioCtx: AudioContext | null = null;

const getContext = (): AudioContext | null => {
  if (typeof window === 'undefined') return null;
  
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContext();
    }
  }
  return audioCtx;
};

const playTone = (
  freq: number, 
  type: OscillatorType, 
  duration: number, 
  startTime: number = 0, 
  vol: number = 0.1
) => {
  const ctx = getContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + startTime);

  gain.gain.setValueAtTime(vol, ctx.currentTime + startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(ctx.currentTime + startTime);
  osc.stop(ctx.currentTime + startTime + duration);
};

export const playCorrectSound = () => {
  const ctx = getContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume();

  // A crisp, happy 'ding'
  playTone(880, 'sine', 0.1, 0, 0.1); // A5
  playTone(1760, 'sine', 0.3, 0.05, 0.05); // A6 overtone
};

export const playIncorrectSound = () => {
  const ctx = getContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume();

  // A dull 'thud' or buzz
  playTone(150, 'sawtooth', 0.3, 0, 0.08);
  playTone(100, 'square', 0.3, 0.05, 0.05);
};

export const playLevelCompleteSound = () => {
  const ctx = getContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume();

  // Ascending C Major Arpeggio
  const now = 0;
  playTone(523.25, 'triangle', 0.3, now, 0.1);       // C5
  playTone(659.25, 'triangle', 0.3, now + 0.15, 0.1); // E5
  playTone(783.99, 'triangle', 0.6, now + 0.3, 0.1);  // G5
};

export const playGameCompleteSound = () => {
  const ctx = getContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume();

  // Victory Fanfare
  const now = 0;
  const type = 'square'; // 8-bit style victory
  
  // Ta-da-da-daaa!
  playTone(523.25, 'triangle', 0.15, now, 0.1);      // C5
  playTone(523.25, 'triangle', 0.15, now + 0.15, 0.1); // C5
  playTone(523.25, 'triangle', 0.15, now + 0.30, 0.1); // C5
  playTone(659.25, 'triangle', 0.4, now + 0.45, 0.1); // E5
  playTone(783.99, 'triangle', 0.8, now + 0.75, 0.1); // G5
  playTone(1046.50, 'triangle', 1.0, now + 1.0, 0.08); // C6
};
