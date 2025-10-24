import { useEffect, useRef } from "react";

// Simple sound effect generator using Web Audio API
class SoundEffect {
  private audioContext: AudioContext;

  constructor() {
    this.audioContext = new (window.AudioContext ||
      (window as any).webkitAudioContext)();
  }

  private playTone(
    frequency: number,
    duration: number,
    type: OscillatorType = "sine",
    volume: number = 0.3
  ) {
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = type;
    gainNode.gain.value = volume;

    oscillator.start(this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      this.audioContext.currentTime + duration
    );
    oscillator.stop(this.audioContext.currentTime + duration);
  }

  grab() {
    this.playTone(800, 0.1, "square", 0.2);
  }

  correct() {
    this.playTone(523.25, 0.1, "sine", 0.3);
    setTimeout(() => this.playTone(659.25, 0.15, "sine", 0.3), 80);
  }

  wrong() {
    this.playTone(200, 0.3, "sawtooth", 0.2);
  }

  combo() {
    this.playTone(880, 0.05, "sine", 0.25);
    setTimeout(() => this.playTone(1046.5, 0.1, "sine", 0.25), 50);
  }

  powerUp() {
    this.playTone(440, 0.1, "sine", 0.3);
    setTimeout(() => this.playTone(554.37, 0.1, "sine", 0.3), 100);
    setTimeout(() => this.playTone(659.25, 0.2, "sine", 0.3), 200);
  }

  doublePoints() {
    this.playTone(700, 0.1, "triangle", 0.3);
    setTimeout(() => this.playTone(900, 0.15, "triangle", 0.3), 120);
  }

  shield() {
    this.playTone(330, 0.1, "sine", 0.25);
    setTimeout(() => this.playTone(440, 0.15, "sine", 0.25), 100);
  }

  fever() {
    this.playTone(523.25, 0.1, "square", 0.35);
    setTimeout(() => this.playTone(659.25, 0.1, "square", 0.35), 80);
    setTimeout(() => this.playTone(783.99, 0.2, "square", 0.35), 160);
  }

  golden() {
    this.playTone(880, 0.1, "sine", 0.35);
    setTimeout(() => this.playTone(1174.66, 0.2, "sine", 0.35), 120);
  }

  wind() {
    this.playTone(200, 0.4, "sine", 0.15);
    setTimeout(() => this.playTone(260, 0.4, "sine", 0.12), 150);
    setTimeout(() => this.playTone(180, 0.4, "sine", 0.1), 300);
  }

  boss() {
    this.playTone(120, 0.2, "square", 0.35);
    setTimeout(() => this.playTone(160, 0.2, "square", 0.35), 220);
    setTimeout(() => this.playTone(100, 0.3, "square", 0.4), 440);
  }

  mission() {
    this.playTone(600, 0.12, "triangle", 0.3);
    setTimeout(() => this.playTone(800, 0.15, "triangle", 0.3), 140);
  }

  achievement() {
    this.playTone(523.25, 0.15, "triangle", 0.3);
    setTimeout(() => this.playTone(659.25, 0.15, "triangle", 0.3), 150);
    setTimeout(() => this.playTone(783.99, 0.25, "triangle", 0.3), 300);
  }

  alarm() {
    this.playTone(1000, 0.2, "square", 0.4);
    setTimeout(() => this.playTone(800, 0.2, "square", 0.4), 250);
  }

  newTaxRules() {
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        this.playTone(400 + i * 100, 0.15, "sawtooth", 0.3);
      }, i * 100);
    }
  }
}

export const soundManager = new SoundEffect();

export function SoundManager() {
  return null;
}
