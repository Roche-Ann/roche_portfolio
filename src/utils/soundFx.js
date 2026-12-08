let audioCtx = null;
let isSoundOn = (() => {
  try {
    return localStorage.getItem('sound') !== 'off';
  } catch {
    return true;
  }
})();

export function getSoundEnabled() {
  return isSoundOn;
}

export function setSoundEnabled(next) {
  isSoundOn = Boolean(next);
  try {
    localStorage.setItem('sound', isSoundOn ? 'on' : 'off');
  } catch {
    // ignore storage errors
  }
}

async function initAudio() {
  if (!audioCtx && typeof window !== 'undefined') {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    await audioCtx.resume();
  }
}

async function playTone(startFreq, endFreq, duration, volume, type = 'sine') {
  if (!isSoundOn) return;
  try {
    await initAudio();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + duration);
  } catch {
    // ignore playback errors before user interaction
  }
}

export function playPopSound() {
  playTone(600, 300, 0.1, 0.1);
}

export function playClickSound() {
  playTone(800, 400, 0.05, 0.05);
}

export function playSwitchSound(isDark) {
  playTone(isDark ? 300 : 500, isDark ? 500 : 300, 0.2, 0.08, 'triangle');
}

export function playTypeSound() {
  const pitchOffset = (Math.random() - 0.5) * 80;
  playTone(520 + pitchOffset, 220 + pitchOffset * 0.5, 0.035, 0.04, 'triangle');
}
