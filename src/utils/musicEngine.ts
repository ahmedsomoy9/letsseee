import { AUDIO_TRACKS, TrackId } from '../config/site';

interface StepNote {
  notes: number[];
  bass?: number;
  type: 'harp' | 'pizzicato' | 'musicbox' | 'strings' | 'piano';
  duration: number;
}

interface SynthScore {
  bpm: number;
  steps: StepNote[];
}

// Gentle, genuinely musical scores per page mood
const SYNTH_SCORES: Record<TrackId, SynthScore> = {
  welcome: {
    bpm: 76,
    steps: [
      { notes: [349.23, 440.0, 523.25], bass: 174.61, type: 'harp', duration: 0.9 }, // Fmaj7
      { notes: [659.25], type: 'harp', duration: 0.5 },
      { notes: [523.25], type: 'harp', duration: 0.5 },
      { notes: [440.0], type: 'harp', duration: 0.5 },
      { notes: [329.63, 392.0, 493.88], bass: 164.81, type: 'harp', duration: 0.9 }, // Em7
      { notes: [587.33], type: 'harp', duration: 0.5 },
      { notes: [493.88], type: 'harp', duration: 0.5 },
      { notes: [392.0], type: 'harp', duration: 0.5 },
      { notes: [293.66, 349.23, 440.0], bass: 146.83, type: 'harp', duration: 0.9 }, // Dm7
      { notes: [523.25], type: 'harp', duration: 0.5 },
      { notes: [440.0], type: 'harp', duration: 0.5 },
      { notes: [349.23], type: 'harp', duration: 0.5 },
      { notes: [261.63, 329.63, 392.0], bass: 130.81, type: 'harp', duration: 1.1 }, // Cmaj
      { notes: [493.88], type: 'harp', duration: 0.6 },
      { notes: [392.0], type: 'harp', duration: 0.6 },
      { notes: [329.63], type: 'harp', duration: 0.6 },
    ],
  },
  begging: {
    bpm: 112,
    steps: [
      { notes: [392.0], bass: 196.0, type: 'pizzicato', duration: 0.28 }, // G bouncy waltz
      { notes: [493.88, 587.33], type: 'pizzicato', duration: 0.22 },
      { notes: [493.88, 587.33], type: 'pizzicato', duration: 0.22 },
      { notes: [392.0], bass: 146.83, type: 'pizzicato', duration: 0.28 },
      { notes: [493.88, 587.33], type: 'pizzicato', duration: 0.22 },
      { notes: [523.25, 659.25], type: 'pizzicato', duration: 0.22 },
      { notes: [440.0], bass: 174.61, type: 'pizzicato', duration: 0.28 }, // F
      { notes: [523.25, 659.25], type: 'pizzicato', duration: 0.22 },
      { notes: [523.25, 659.25], type: 'pizzicato', duration: 0.22 },
      { notes: [392.0], bass: 130.81, type: 'pizzicato', duration: 0.28 },
      { notes: [440.0, 523.25], type: 'pizzicato', duration: 0.22 },
      { notes: [493.88, 587.33], type: 'pizzicato', duration: 0.25 },
    ],
  },
  kiss: {
    bpm: 72,
    steps: [
      { notes: [587.33, 739.99], bass: 146.83, type: 'musicbox', duration: 0.8 }, // Dmaj7
      { notes: [880.0], type: 'musicbox', duration: 0.6 },
      { notes: [659.25], type: 'musicbox', duration: 0.6 },
      { notes: [739.99], type: 'musicbox', duration: 0.7 },
      { notes: [523.25, 659.25], bass: 196.0, type: 'musicbox', duration: 0.8 }, // Gmaj7
      { notes: [783.99], type: 'musicbox', duration: 0.6 },
      { notes: [587.33], type: 'musicbox', duration: 0.6 },
      { notes: [659.25], type: 'musicbox', duration: 0.7 },
      { notes: [493.88, 587.33], bass: 164.81, type: 'musicbox', duration: 0.8 }, // Em7
      { notes: [739.99], type: 'musicbox', duration: 0.6 },
      { notes: [659.25], type: 'musicbox', duration: 0.6 },
      { notes: [587.33], type: 'musicbox', duration: 0.8 },
    ],
  },
  crying: {
    bpm: 64,
    steps: [
      { notes: [220.0, 261.63, 329.63], bass: 110.0, type: 'strings', duration: 1.4 }, // Am
      { notes: [440.0], type: 'strings', duration: 0.8 },
      { notes: [493.88], type: 'strings', duration: 0.7 },
      { notes: [523.25], type: 'strings', duration: 0.9 },
      { notes: [174.61, 220.0, 261.63], bass: 87.31, type: 'strings', duration: 1.4 }, // F
      { notes: [392.0], type: 'strings', duration: 0.8 },
      { notes: [349.23], type: 'strings', duration: 0.8 },
      { notes: [329.63], type: 'strings', duration: 0.9 },
      { notes: [164.81, 207.65, 246.94], bass: 82.41, type: 'strings', duration: 1.5 }, // E7 dramatic
      { notes: [329.63], type: 'strings', duration: 0.8 },
      { notes: [293.66], type: 'strings', duration: 0.8 },
      { notes: [261.63], type: 'strings', duration: 1.0 },
    ],
  },
  letter: {
    bpm: 62,
    steps: [
      { notes: [261.63, 329.63, 392.0, 493.88], bass: 130.81, type: 'piano', duration: 1.5 }, // Cmaj7
      { notes: [523.25], type: 'piano', duration: 0.9 },
      { notes: [493.88], type: 'piano', duration: 0.9 },
      { notes: [392.0], type: 'piano', duration: 1.0 },
      { notes: [220.0, 261.63, 329.63, 392.0], bass: 110.0, type: 'piano', duration: 1.5 }, // Am7
      { notes: [440.0], type: 'piano', duration: 0.9 },
      { notes: [392.0], type: 'piano', duration: 0.9 },
      { notes: [329.63], type: 'piano', duration: 1.0 },
      { notes: [174.61, 220.0, 261.63, 329.63], bass: 87.31, type: 'piano', duration: 1.5 }, // Fmaj7
      { notes: [349.23], type: 'piano', duration: 0.9 },
      { notes: [329.63], type: 'piano', duration: 0.9 },
      { notes: [293.66], type: 'piano', duration: 1.0 },
      { notes: [196.0, 246.94, 293.66], bass: 98.0, type: 'piano', duration: 1.6 }, // G6
      { notes: [392.0], type: 'piano', duration: 1.0 },
      { notes: [329.63], type: 'piano', duration: 1.0 },
      { notes: [293.66], type: 'piano', duration: 1.1 },
    ],
  },
};

class RomanticMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private delayNode: DelayNode | null = null;
  private audioEl: HTMLAudioElement | null = null;
  private customFileCache = new Map<TrackId, boolean>();
  private timerId: number | null = null;
  private stepIndex = 0;
  private currentTrack: TrackId = 'welcome';
  private isPlaying = false;
  private volume = 0.45;
  private activeSource: 'none' | 'file' | 'synth' = 'none';

  private ensureAudioContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;

      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.value = 2600;

      // Subtle warm room echo
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.value = 0.28;
      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.22;
      const wetGain = this.ctx.createGain();
      wetGain.gain.value = 0.22;

      this.filterNode.connect(this.masterGain);
      this.filterNode.connect(this.delayNode);
      this.delayNode.connect(feedback);
      feedback.connect(this.delayNode);
      this.delayNode.connect(wetGain);
      wetGain.connect(this.masterGain);

      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  private async hasCustomAudioFile(trackId: TrackId): Promise<boolean> {
    if (this.customFileCache.has(trackId)) {
      return this.customFileCache.get(trackId) ?? false;
    }
    const url = AUDIO_TRACKS[trackId].src;
    try {
      const res = await fetch(url, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      const valid = res.ok && contentType.startsWith('audio/');
      this.customFileCache.set(trackId, valid);
      return valid;
    } catch {
      this.customFileCache.set(trackId, false);
      return false;
    }
  }

  public async play(trackId?: TrackId) {
    if (trackId) {
      this.currentTrack = trackId;
    }
    this.isPlaying = true;
    this.stopInternalSources();

    const useFile = await this.hasCustomAudioFile(this.currentTrack);
    if (!this.isPlaying) return;

    if (useFile) {
      this.playCustomFile(AUDIO_TRACKS[this.currentTrack].src);
    } else {
      this.playSynth(this.currentTrack);
    }
  }

  public pause() {
    this.isPlaying = false;
    this.stopInternalSources();
  }

  public async switchTrack(trackId: TrackId) {
    if (this.currentTrack === trackId && this.isPlaying) return;
    this.currentTrack = trackId;
    if (this.isPlaying) {
      await this.play(trackId);
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.audioEl) {
      this.audioEl.volume = this.volume;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  public getSourceType(): 'none' | 'file' | 'synth' {
    return this.activeSource;
  }

  private stopInternalSources() {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.currentTime = 0;
      this.audioEl = null;
    }
    this.activeSource = 'none';
  }

  private playCustomFile(src: string) {
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = this.volume;
    audio.onerror = () => {
      if (this.isPlaying) {
        this.playSynth(this.currentTrack);
      }
    };
    this.audioEl = audio;
    this.activeSource = 'file';
    void audio.play().catch(() => {
      if (this.isPlaying) {
        this.playSynth(this.currentTrack);
      }
    });
  }

  private playSynth(trackId: TrackId) {
    this.ensureAudioContext();
    this.activeSource = 'synth';
    const score = SYNTH_SCORES[trackId];
    const stepMs = (60 / score.bpm) * 1000 * 0.75;
    this.stepIndex = 0;

    const triggerStep = () => {
      if (!this.isPlaying || !this.ctx || !this.filterNode) return;
      const step = score.steps[this.stepIndex % score.steps.length];
      this.stepIndex += 1;

      const now = this.ctx.currentTime;
      step.notes.forEach((freq, idx) => {
        this.playVoice(freq, now + idx * 0.035, step.duration, step.type, 0.16);
      });

      if (step.bass) {
        this.playVoice(step.bass, now, step.duration * 1.15, step.type, 0.18);
      }
    };

    triggerStep();
    this.timerId = window.setInterval(triggerStep, stepMs);
  }

  private playVoice(
    freq: number,
    startTime: number,
    duration: number,
    type: StepNote['type'],
    peakGain: number
  ) {
    if (!this.ctx || !this.filterNode) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    if (type === 'harp' || type === 'piano') {
      osc.type = 'triangle';
    } else if (type === 'pizzicato') {
      osc.type = 'sine';
    } else if (type === 'musicbox') {
      osc.type = 'sine';
    } else {
      osc.type = 'sawtooth';
    }

    osc.frequency.setValueAtTime(freq, startTime);

    const attack = type === 'strings' ? 0.18 : type === 'pizzicato' ? 0.01 : 0.025;
    const adjustedGain = type === 'strings' ? peakGain * 0.35 : peakGain;

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(adjustedGain, startTime + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.filterNode);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }
}

export const musicEngine = new RomanticMusicEngine();
