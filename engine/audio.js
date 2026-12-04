/* =========================================================
   3D Card Studio — Multi-Track Studio Web Audio Engine
   Supports dynamic soundtracks:
   - happy-birthday (Celesta + Harp arrangement)
   - dreamy-waltz (Romantic Music Box Waltz for Anniversaries/Baby)
   - celebration-chimes (Joyful Royal Fanfare Chimes)
   - silent (SFX only)
   Routes cleanly to MediaStreamAudioDestinationNode for MP4/WebM export!
   ========================================================= */
(function () {
  const NOTE_FREQ = {
    D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, Bb3: 233.08, B3: 246.94,
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.00, A4: 440.00,
    Bb4: 466.16, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, Fs5: 739.99,
    G5: 783.99, A5: 880.00, B5: 987.77, C6: 1046.50
  };

  const TRACKS = {
    'happy-birthday': [
      { n: 'C4', d: 0.38, chord: ['F3', 'A3', 'C4'] }, { n: 'C4', d: 0.24 },
      { n: 'D4', d: 0.62, chord: ['F3', 'A3', 'C4'] }, { n: 'C4', d: 0.62 },
      { n: 'F4', d: 0.62, chord: ['F3', 'A3', 'C4'] }, { n: 'E4', d: 1.15, chord: ['G3', 'C4', 'E4'] },
      { n: 'C4', d: 0.38 }, { n: 'C4', d: 0.24 },
      { n: 'D4', d: 0.62, chord: ['G3', 'C4', 'E4'] }, { n: 'C4', d: 0.62 },
      { n: 'G4', d: 0.62, chord: ['G3', 'Bb3', 'E4'] }, { n: 'F4', d: 1.15, chord: ['F3', 'A3', 'C4'] },
      { n: 'C4', d: 0.38 }, { n: 'C4', d: 0.24 },
      { n: 'C5', d: 0.62, chord: ['F3', 'A3', 'C4'] }, { n: 'A4', d: 0.62 },
      { n: 'F4', d: 0.62, chord: ['Bb3', 'D4', 'F4'] }, { n: 'E4', d: 0.62 },
      { n: 'D4', d: 0.95, chord: ['Bb3', 'D4', 'F4'] },
      { n: 'Bb4', d: 0.38, chord: ['Bb3', 'D4', 'F4'] }, { n: 'Bb4', d: 0.24 },
      { n: 'A4', d: 0.62, chord: ['F3', 'A3', 'C4'] }, { n: 'F4', d: 0.62 },
      { n: 'G4', d: 0.62, chord: ['G3', 'C4', 'E4'] }, { n: 'F4', d: 1.45, chord: ['F3', 'A3', 'C4'] },
      { n: 'A4', d: 0.45, chord: ['F3', 'A3', 'C4'] }, { n: 'C5', d: 0.45 },
      { n: 'F5', d: 0.9, chord: ['Bb3', 'D4', 'F4'] }, { n: 'E5', d: 0.45 }, { n: 'D5', d: 0.45 },
      { n: 'C5', d: 0.9, chord: ['G3', 'C4', 'E4'] }, { n: 'A4', d: 0.45 }, { n: 'G4', d: 0.45 },
      { n: 'F4', d: 1.2, chord: ['F3', 'A3', 'C4'] }
    ],
    'dreamy-waltz': [
      { n: 'D4', d: 0.52, chord: ['G3', 'B3', 'D4'] }, { n: 'G4', d: 0.52 }, { n: 'B4', d: 0.52 },
      { n: 'D5', d: 1.04, chord: ['G3', 'B3', 'D4'] }, { n: 'C5', d: 0.52 },
      { n: 'B4', d: 0.52, chord: ['E3', 'G3', 'B3'] }, { n: 'A4', d: 0.52 }, { n: 'G4', d: 0.52 },
      { n: 'A4', d: 1.25, chord: ['D3', 'Fs4', 'A4'] },
      { n: 'E4', d: 0.52, chord: ['C4', 'E4', 'G4'] }, { n: 'G4', d: 0.52 }, { n: 'C5', d: 0.52 },
      { n: 'E5', d: 1.04, chord: ['C4', 'E4', 'G4'] }, { n: 'D5', d: 0.52 },
      { n: 'C5', d: 0.52, chord: ['D3', 'Fs4', 'A4'] }, { n: 'B4', d: 0.52 }, { n: 'A4', d: 0.52 },
      { n: 'G4', d: 1.45, chord: ['G3', 'B3', 'D4'] },
      { n: 'B4', d: 0.52, chord: ['G3', 'B3', 'D4'] }, { n: 'D5', d: 0.52 }, { n: 'G5', d: 0.52 },
      { n: 'Fs5', d: 1.04, chord: ['D3', 'Fs4', 'A4'] }, { n: 'E5', d: 0.52 },
      { n: 'D5', d: 0.78, chord: ['C4', 'E4', 'G4'] }, { n: 'B4', d: 0.78 },
      { n: 'G4', d: 1.4, chord: ['G3', 'B3', 'D4'] }
    ],
    'celebration-chimes': [
      { n: 'C5', d: 0.36, chord: ['C4', 'E4', 'G4'] }, { n: 'E5', d: 0.36 }, { n: 'G5', d: 0.36 },
      { n: 'C6', d: 0.85, chord: ['C4', 'E4', 'G4'] }, { n: 'A5', d: 0.42 }, { n: 'G5', d: 0.42 },
      { n: 'F5', d: 0.42, chord: ['F3', 'A3', 'C4'] }, { n: 'A5', d: 0.42 }, { n: 'G5', d: 0.85 },
      { n: 'E5', d: 0.42, chord: ['G3', 'B3', 'D4'] }, { n: 'D5', d: 0.42 }, { n: 'C5', d: 0.95 },
      { n: 'G4', d: 0.36, chord: ['C4', 'E4', 'G4'] }, { n: 'C5', d: 0.36 }, { n: 'E5', d: 0.36 },
      { n: 'G5', d: 0.75, chord: ['F3', 'A3', 'C4'] }, { n: 'F5', d: 0.38 }, { n: 'E5', d: 0.38 },
      { n: 'D5', d: 0.75, chord: ['G3', 'B3', 'D4'] }, { n: 'E5', d: 0.38 }, { n: 'D5', d: 0.38 },
      { n: 'C5', d: 1.35, chord: ['C4', 'E4', 'G4'] }
    ]
  };

  class BirthdayAudioEngine {
    constructor(trackId = 'happy-birthday') {
      this.trackId = trackId || 'happy-birthday';
      this.ctx = null;
      this.master = null;
      this.musicGain = null;
      this.sfxGain = null;
      this.delayNode = null;
      this.recordDest = null;
      this.isPlaying = false;
      this.stepIndex = 0;
      this.timer = null;
    }

    setTrack(trackId) {
      this.trackId = trackId || 'happy-birthday';
      this.stepIndex = 0;
      if (this.trackId === 'silent' && this.isPlaying) {
        this.stopMusic();
      }
    }

    init() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume();
        return;
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.82;

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.56;

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.85;

      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.value = 0.34;
      const fbGain = this.ctx.createGain();
      fbGain.gain.value = 0.28;
      const wetFilter = this.ctx.createBiquadFilter();
      wetFilter.type = 'lowpass';
      wetFilter.frequency.value = 2600;

      this.delayNode.connect(wetFilter);
      wetFilter.connect(fbGain);
      fbGain.connect(this.delayNode);
      wetFilter.connect(this.master);

      this.musicGain.connect(this.master);
      this.musicGain.connect(this.delayNode);
      this.sfxGain.connect(this.master);
      this.master.connect(this.ctx.destination);

      if (this.ctx.createMediaStreamDestination) {
        this.recordDest = this.ctx.createMediaStreamDestination();
        this.master.connect(this.recordDest);
      }
    }

    getAudioStream() {
      this.init();
      return this.recordDest ? this.recordDest.stream : null;
    }

    startMusic() {
      if (this.trackId === 'silent') return;
      this.init();
      if (!this.ctx || this.isPlaying) return;
      this.isPlaying = true;
      this.scheduleNextNote();
    }

    stopMusic() {
      this.isPlaying = false;
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }
    }

    toggleMusic() {
      if (this.isPlaying) {
        this.stopMusic();
        return false;
      } else {
        if (this.trackId === 'silent') this.trackId = 'happy-birthday';
        this.startMusic();
        return true;
      }
    }

    setDucked(ducked) {
      if (!this.ctx || !this.musicGain) return;
      const now = this.ctx.currentTime;
      this.musicGain.gain.cancelScheduledValues(now);
      this.musicGain.gain.setTargetAtTime(ducked ? 0.08 : 0.56, now, 0.25);
    }

    scheduleNextNote() {
      if (!this.isPlaying || !this.ctx) return;
      const seq = TRACKS[this.trackId] || TRACKS['happy-birthday'];
      const step = seq[this.stepIndex % seq.length];
      this.stepIndex = (this.stepIndex + 1) % seq.length;

      const freq = NOTE_FREQ[step.n];
      if (freq) this.playCelestaNote(freq, step.d * 1.45, 0.28);
      if (step.chord) {
        step.chord.forEach((cn, idx) => {
          const cf = NOTE_FREQ[cn];
          if (cf) this.playWarmPad(cf, 1.8, 0.065, idx * 0.035);
        });
      }
      this.timer = setTimeout(() => this.scheduleNextNote(), step.d * 1000);
    }

    playCelestaNote(freq, duration, peakGain) {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc1 = this.ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);

      const osc2 = this.ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, now);

      const g1 = this.ctx.createGain();
      g1.gain.setValueAtTime(0.0001, now);
      g1.gain.linearRampToValueAtTime(peakGain, now + 0.018);
      g1.gain.exponentialRampToValueAtTime(0.0008, now + duration);

      const g2 = this.ctx.createGain();
      g2.gain.setValueAtTime(0.0001, now);
      g2.gain.linearRampToValueAtTime(peakGain * 0.22, now + 0.012);
      g2.gain.exponentialRampToValueAtTime(0.0005, now + duration * 0.55);

      osc1.connect(g1); osc2.connect(g2);
      g1.connect(this.musicGain); g2.connect(this.musicGain);
      osc1.start(now); osc2.start(now);
      osc1.stop(now + duration + 0.05); osc2.stop(now + duration + 0.05);
    }

    playWarmPad(freq, duration, peakGain, delaySec = 0) {
      if (!this.ctx) return;
      const now = this.ctx.currentTime + delaySec;
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 950;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(peakGain, now + 0.25);
      g.gain.exponentialRampToValueAtTime(0.0006, now + duration);
      osc.connect(filter); filter.connect(g); g.connect(this.musicGain);
      osc.start(now); osc.stop(now + duration + 0.05);
    }

    playCardOpen() {
      this.init();
      if (!this.ctx) return;
      const notes = ['F4', 'A4', 'C5', 'E5', 'F5', 'A5', 'C6'];
      notes.forEach((n, i) => {
        const now = this.ctx.currentTime + i * 0.075;
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(NOTE_FREQ[n], now);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.22, now + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0008, now + 1.5);
        osc.connect(g); g.connect(this.sfxGain); g.connect(this.delayNode);
        osc.start(now); osc.stop(now + 1.6);
      });
    }

    playBalloonPop() {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.09);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.22));
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass'; filter.frequency.value = 1100;
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.55, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      noise.connect(filter); filter.connect(ng); ng.connect(this.sfxGain);
      noise.start(now);

      const pingNotes = [587.33, 783.99, 1046.5, 1318.5];
      const f = pingNotes[Math.floor(Math.random() * pingNotes.length)];
      const osc = this.ctx.createOscillator();
      osc.type = 'sine'; osc.frequency.setValueAtTime(f, now + 0.02);
      const og = this.ctx.createGain();
      og.gain.setValueAtTime(0.001, now + 0.02);
      og.gain.linearRampToValueAtTime(0.18, now + 0.04);
      og.gain.exponentialRampToValueAtTime(0.0008, now + 0.5);
      osc.connect(og); og.connect(this.sfxGain);
      osc.start(now + 0.02); osc.stop(now + 0.55);
    }

    playFrameClick() {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(1174.66, now + 0.09);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.16, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 0.45);
      osc.connect(g); g.connect(this.sfxGain);
      osc.start(now); osc.stop(now + 0.5);
    }

    playBlowCandle() {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const len = Math.floor(this.ctx.sampleRate * 0.45);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        ch[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI) * 0.38;
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(650, now);
      bp.frequency.exponentialRampToValueAtTime(220, now + 0.42);
      const wg = this.ctx.createGain();
      wg.gain.value = 0.55;
      src.connect(bp); bp.connect(wg); wg.connect(this.sfxGain);
      src.start(now);

      const fanfare = ['C5', 'F5', 'A5', 'C6', 'A5', 'C6'];
      const times = [0.28, 0.40, 0.52, 0.66, 0.84, 0.98];
      fanfare.forEach((n, idx) => {
        const t = now + times[idx];
        const osc = this.ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(NOTE_FREQ[n], t);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.24, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0008, t + 1.4);
        osc.connect(g); g.connect(this.sfxGain); g.connect(this.delayNode);
        osc.start(t); osc.stop(t + 1.5);
      });
    }

    playFireworkBurst() {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const boom = this.ctx.createOscillator();
      boom.type = 'sine';
      boom.frequency.setValueAtTime(125, now);
      boom.frequency.exponentialRampToValueAtTime(34, now + 0.34);
      const bg = this.ctx.createGain();
      bg.gain.setValueAtTime(0.32, now);
      bg.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      boom.connect(bg); bg.connect(this.sfxGain);
      boom.start(now); boom.stop(now + 0.4);

      for (let k = 0; k < 5; k++) {
        const t = now + 0.04 + Math.random() * 0.28;
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1400 + Math.random() * 1800, t);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.075, t + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0005, t + 0.14);
        osc.connect(g); g.connect(this.sfxGain);
        osc.start(t); osc.stop(t + 0.16);
      }
    }
  }

  window.BirthdayAudioEngine = BirthdayAudioEngine;
})();
