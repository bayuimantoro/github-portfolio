'use client';

import { motion } from 'framer-motion';
import type { ThemeType } from '@/lib/types';
import { themes, type ThemeConfig } from '@/lib/themes';

interface ThemeSwitcherProps {
  current: ThemeType;
  onChange: (theme: ThemeType) => void;
  activeTheme: ThemeConfig;
}

const playTypingSound = () => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    
    const audioCtx = new AudioContext();
    let time = audioCtx.currentTime;
    
    // Simulate short bursts of mechanical keyboard typing
    for (let i = 0; i < 15; i++) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        // Square wave for retro 8-bit clickiness
        osc.type = 'square';
        osc.frequency.setValueAtTime(100 + Math.random() * 50, time);
        
        gain.gain.setValueAtTime(0.05, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.03);
        
        osc.start(time);
        osc.stop(time + 0.03);
        
        // Random typing cadence
        time += 0.04 + Math.random() * 0.08;
    }
  } catch (e) {
    // Ignore audio context errors constraint
  }
};

export default function ThemeSwitcher({ current, onChange, activeTheme }: ThemeSwitcherProps) {
  const themeList = Object.values(themes);

  return (
    <motion.div
      className="theme-switcher"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1 }}
      style={{
        background: activeTheme.colors.cardBg,
        borderColor: activeTheme.colors.cardBorder,
      }}
    >
      {themeList.map((t) => (
        <motion.button
          key={t.id}
          onClick={() => {
            if (t.id === 'terminal' && current !== 'terminal') {
              playTypingSound();
              document.documentElement.classList.remove('typewriter-effect');
              // trigger reflow
              void document.documentElement.offsetWidth;
              document.documentElement.classList.add('typewriter-effect');
            } else if (t.id !== 'terminal') {
              document.documentElement.classList.remove('typewriter-effect');
            }
            onChange(t.id);
          }}
          className={`theme-btn ${current === t.id ? 'active' : ''}`}
          style={{
            color: current === t.id ? activeTheme.colors.accent : activeTheme.colors.textSecondary,
            background: current === t.id ? activeTheme.colors.badgeBg : 'transparent',
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          title={t.label}
        >
          <span className="theme-icon">{t.icon}</span>
          <span className="theme-label">{t.name}</span>
        </motion.button>
      ))}
    </motion.div>
  );
}
