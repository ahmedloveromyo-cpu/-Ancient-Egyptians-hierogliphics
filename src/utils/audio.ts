/**
 * Universal safe Web Audio API Synthesizer for high-fidelity audio feedback
 * without requiring bulky external MP3 or WAV assets.
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      try {
        audioCtx = new AudioContextClass();
      } catch (e) {
        console.warn('Web Audio API not supported or blocked:', e);
      }
    }
  }
  
  // Resume if was suspended (e.g. by browser autoplay policy)
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  
  return audioCtx;
}

let ambientInterval: any = null;
let droneOsc1: OscillatorNode | null = null;
let droneOsc2: OscillatorNode | null = null;
let droneGain: GainNode | null = null;
let isAmbientPlaying = false;

/**
 * Stops continuous calm ancient background music
 */
export function stopAmbientMusic() {
  if (ambientInterval) {
    clearInterval(ambientInterval);
    ambientInterval = null;
  }
  try {
    if (droneOsc1) { droneOsc1.stop(); droneOsc1.disconnect(); droneOsc1 = null; }
    if (droneOsc2) { droneOsc2.stop(); droneOsc2.disconnect(); droneOsc2 = null; }
    if (droneGain) { droneGain.disconnect(); droneGain = null; }
  } catch (e) {
    // Avoid console spam on active cleanup
  }
  isAmbientPlaying = false;
}

/**
 * Starts continuous calm ancient background music mimicking desert flutes & drones
 */
export function startAmbientMusic() {
  const ctx = getAudioContext();
  if (!ctx) return;
  if (isAmbientPlaying) return;
  
  isAmbientPlaying = true;
  
  const now = ctx.currentTime;
  
  // Continuous breathing stone-chamber low chorus drone
  try {
    droneGain = ctx.createGain();
    droneGain.gain.setValueAtTime(0, now);
    droneGain.gain.linearRampToValueAtTime(0.012, now + 1.5); // Very soft background level
    
    droneOsc1 = ctx.createOscillator();
    droneOsc1.type = 'sine';
    droneOsc1.frequency.setValueAtTime(110.00, now); // A2
    
    droneOsc2 = ctx.createOscillator();
    droneOsc2.type = 'triangle';
    droneOsc2.frequency.setValueAtTime(110.40, now); // detune chorus effect
    
    droneOsc1.connect(droneGain);
    droneOsc2.connect(droneGain);
    droneGain.connect(ctx.destination);
    
    droneOsc1.start(now);
    droneOsc2.start(now);
  } catch (err) {
    console.warn("Background drone init bypass:", err);
  }
  
  // Modal scale notes mimicking ancient Egyptian flutes (Pygmy scale relative to A3)
  const scale = [220.00, 247.50, 261.63, 311.13, 329.63, 370.00, 392.00, 440.00, 495.00];
  
  const playAncientFluteNote = () => {
    const ctxLive = getAudioContext();
    if (!ctxLive || ctxLive.state === 'suspended' || !isAmbientPlaying) return;
    
    const t = ctxLive.currentTime;
    const freq = scale[Math.floor(Math.random() * scale.length)];
    
    try {
      const osc = ctxLive.createOscillator();
      const filter = ctxLive.createBiquadFilter();
      const gain = ctxLive.createGain();
      
      // Breath flute vibrato LFO
      const lfo = ctxLive.createOscillator();
      const lfoGain = ctxLive.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      
      lfo.frequency.setValueAtTime(5.8, t); // 5.8Hz gentle flutter
      lfoGain.gain.setValueAtTime(2.5, t); // 2.5Hz pitch variation
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start(t);
      lfo.stop(t + 2.5);
      
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(550, t);
      
      // Emotional soft attack envelope
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.014, t + 0.6); // Mellow flute breathe volume
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);
      
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctxLive.destination);
      
      osc.start(t);
      osc.stop(t + 2.5);
    } catch (e) {
      // safe failure fallback
    }
  };
  
  playAncientFluteNote();
  ambientInterval = setInterval(playAncientFluteNote, 3200);
}

/**
 * Play a bright, delightful golden chime arpeggio for a correct answer
 */
export function playSuccessSound() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  
  // Create a pleasant, rich sound using multiple voices (sine + triangle)
  const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
  
  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    // Slight vibrato for royal/ancient vibe
    osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, now + idx * 0.08);
    
    // Rich envelope
    gain.gain.setValueAtTime(0, now + idx * 0.08);
    gain.gain.linearRampToValueAtTime(0.15, now + idx * 0.08 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.35);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(now + idx * 0.08);
    osc.stop(now + idx * 0.08 + 0.4);
  });
}

/**
 * Play a soft, low "buzzing" sound pattern when a question is answered incorrectly
 */
export function playFailureSound() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  
  // Let's create a dual-tone discordant sound (sawtooth and triangle) that falls down
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();
  
  osc1.type = 'triangle';
  osc1.frequency.setValueAtTime(140, now);
  osc1.frequency.exponentialRampToValueAtTime(80, now + 0.25);
  
  osc2.type = 'sawtooth';
  osc2.frequency.setValueAtTime(133, now);
  osc2.frequency.exponentialRampToValueAtTime(75, now + 0.25);
  
  // Quick fade in, then slide down and fade out
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.18, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
  
  osc1.connect(gain);
  osc2.connect(gain);
  gain.connect(ctx.destination);
  
  osc1.start(now);
  osc2.start(now);
  
  osc1.stop(now + 0.35);
  osc2.stop(now + 0.35);
}

/**
 * Play a light, crisp woodblock/click feedback for page interactions
 */
export function playButtonSound() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  
  osc.type = 'sine';
  osc.frequency.setValueAtTime(880, now); // high A
  osc.frequency.exponentialRampToValueAtTime(440, now + 0.08);
  
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.08, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
  
  osc.connect(gain);
  gain.connect(ctx.destination);
  
  osc.start(now);
  osc.stop(now + 0.1);
}

/**
 * Play a grand, magical orchestral cascade when a milestone has been unlocked
 */
export function playMilestoneSound() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  
  // Cascade up
  const root = 130.81; // C3
  const intervals = [1, 1.25, 1.5, 2, 2.5, 3, 4]; // C chord harmonics
  
  intervals.forEach((ratio, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(root * ratio, now + idx * 0.07);
    
    gain.gain.setValueAtTime(0, now + idx * 0.07);
    gain.gain.linearRampToValueAtTime(0.12, now + idx * 0.07 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.6);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(now + idx * 0.07);
    osc.stop(now + idx * 0.07 + 0.7);
  });
}
