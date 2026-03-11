'use client';

// Keyboard sound synthesizer using Web Audio API
const playKeySound = () => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    
    const audioCtx = new AudioContext();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    // Short click sound
    osc.type = 'square';
    osc.frequency.setValueAtTime(150 + Math.random() * 50, audioCtx.currentTime);
    
    gain.gain.setValueAtTime(0.02, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.02);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 0.02);
  } catch (e) {
    // Ignore audio context errors constraint
  }
};

import { useState, useEffect } from 'react';

interface TypewriterProps {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
  enabled?: boolean;
  playSound?: boolean;
}

export default function Typewriter({
  text,
  speed = 50,
  delay = 0,
  className = '',
  enabled = true,
  playSound = false,
}: TypewriterProps) {
  const [displayedText, setDisplayedText] = useState(enabled ? '' : text);
  const [complete, setComplete] = useState(!enabled);

  useEffect(() => {
    if (!enabled) {
      setDisplayedText(text);
      setComplete(true);
      return;
    }

    setDisplayedText('');
    setComplete(false);

    const timeout = setTimeout(() => {
      let current = '';
      let index = 0;
      
      const interval = setInterval(() => {
        if (index < text.length) {
          const char = text[index];
          current += char;
          setDisplayedText(current);
          
          // Play sound for visible characters (not spaces)
          if (playSound && char !== ' ') {
            playKeySound();
          }
          
          index++;
        } else {
          clearInterval(interval);
          setComplete(true);
        }
      }, speed);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, speed, delay, enabled, playSound]);

  return (
    <span className={className}>
      {displayedText}
      {enabled && !complete && <span className="terminal-cursor">█</span>}
    </span>
  );
}
