/**
 * Lightweight Web Audio API music-box synthesizer used ONLY when the user
 * hasn't replaced the tiny silent placeholder MP3 files yet, so both the
 * background music player and voice note preview work gracefully with zero errors.
 */
class MusicBoxSynth {
  private ctx: AudioContext | null = null;
  private timer: number | null = null;
  private gainNode: GainNode | null = null;
  private step = 0;
  private isPlaying = false;
  private volume = 0.35;

  // Soft romantic waltz arpeggio frequencies (Fmaj7 -> Dm7 -> Bbmaj7 -> C7)
  private readonly notes = [
    349.23, 440.0, 523.25, 659.25, 523.25, 440.0,
    293.66, 349.23, 440.0, 523.25, 440.0, 349.23,
    233.08, 349.23, 440.0, 587.33, 440.0, 349.23,
    261.63, 392.0, 466.16, 523.25, 466.16, 392.0,
  ];

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      this.ctx = new AudioCtx();
      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.value = this.volume * 0.16;
      this.gainNode.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.setTargetAtTime(
        this.volume * 0.16,
        this.ctx.currentTime,
        0.05,
      );
    }
  }

  start() {
    if (this.isPlaying) return;
    this.ensureContext();
    this.isPlaying = true;
    this.playNextNote();
    this.timer = window.setInterval(() => this.playNextNote(), 460);
  }

  stop() {
    this.isPlaying = false;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  }

  private playNextNote() {
    if (!this.ctx || !this.gainNode || !this.isPlaying) return;
    const freq = this.notes[this.step % this.notes.length];
    this.step += 1;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    noteGain.gain.setValueAtTime(0.001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.65, now + 0.04);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

    osc.connect(noteGain);
    noteGain.connect(this.gainNode);

    osc.start(now);
    osc.stop(now + 1.2);
  }
}

export const musicBoxSynth = new MusicBoxSynth();
