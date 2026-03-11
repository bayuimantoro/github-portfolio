import type { ThemeType } from './types';

export interface ThemeConfig {
  id: ThemeType;
  name: string;
  label: string;
  icon: string;
  colors: {
    bg: string;
    bgSecondary: string;
    bgCard: string;
    text: string;
    textSecondary: string;
    accent: string;
    accentSecondary: string;
    border: string;
    glow: string;
    gradient: string;
    cardBg: string;
    cardBorder: string;
    hoverGlow: string;
    inputBg: string;
    inputBorder: string;
    badgeBg: string;
    badgeText: string;
    contributionEmpty: string;
    contributionL1: string;
    contributionL2: string;
    contributionL3: string;
    contributionL4: string;
  };
  font: {
    heading: string;
    body: string;
  };
}

export const themes: Record<ThemeType, ThemeConfig> = {
  minimalist: {
    id: 'minimalist',
    name: 'Minimalist',
    label: 'Clean & Modern',
    icon: '◐',
    colors: {
      bg: '#FAFAFA',
      bgSecondary: '#F0F0F0',
      bgCard: '#FFFFFF',
      text: '#1A1A2E',
      textSecondary: '#64748B',
      accent: '#6366F1',
      accentSecondary: '#8B5CF6',
      border: '#E2E8F0',
      glow: 'rgba(99, 102, 241, 0.15)',
      gradient: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
      cardBg: 'rgba(255, 255, 255, 0.8)',
      cardBorder: 'rgba(226, 232, 240, 0.8)',
      hoverGlow: '0 8px 32px rgba(99, 102, 241, 0.2)',
      inputBg: '#FFFFFF',
      inputBorder: '#E2E8F0',
      badgeBg: '#EEF2FF',
      badgeText: '#4338CA',
      contributionEmpty: '#EBEDF0',
      contributionL1: '#C6D9F1',
      contributionL2: '#6366F1',
      contributionL3: '#4F46E5',
      contributionL4: '#3730A3',
    },
    font: {
      heading: "'Inter', sans-serif",
      body: "'Inter', sans-serif",
    },
  },
  cyberpunk: {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    label: 'Neon & Dark',
    icon: '⚡',
    colors: {
      bg: '#0A0A0F',
      bgSecondary: '#12121A',
      bgCard: '#16161F',
      text: '#E0E0FF',
      textSecondary: '#8888AA',
      accent: '#00F0FF',
      accentSecondary: '#FF00E5',
      border: '#2A2A3A',
      glow: 'rgba(0, 240, 255, 0.2)',
      gradient: 'linear-gradient(135deg, #00F0FF, #FF00E5)',
      cardBg: 'rgba(22, 22, 31, 0.9)',
      cardBorder: 'rgba(0, 240, 255, 0.2)',
      hoverGlow: '0 0 30px rgba(0, 240, 255, 0.3), 0 0 60px rgba(255, 0, 229, 0.1)',
      inputBg: '#12121A',
      inputBorder: '#2A2A3A',
      badgeBg: 'rgba(0, 240, 255, 0.1)',
      badgeText: '#00F0FF',
      contributionEmpty: '#1A1A2A',
      contributionL1: '#003344',
      contributionL2: '#006688',
      contributionL3: '#00AACC',
      contributionL4: '#00F0FF',
    },
    font: {
      heading: "'Orbitron', sans-serif",
      body: "'Inter', sans-serif",
    },
  },
  terminal: {
    id: 'terminal',
    name: 'Terminal',
    label: 'Hacker Mode',
    icon: '>_',
    colors: {
      bg: '#0D1117',
      bgSecondary: '#161B22',
      bgCard: '#161B22',
      text: '#00FF41',
      textSecondary: '#4AE34A',
      accent: '#00FF41',
      accentSecondary: '#39FF14',
      border: '#21262D',
      glow: 'rgba(0, 255, 65, 0.15)',
      gradient: 'linear-gradient(135deg, #00FF41, #39FF14)',
      cardBg: 'rgba(22, 27, 34, 0.95)',
      cardBorder: 'rgba(0, 255, 65, 0.2)',
      hoverGlow: '0 0 20px rgba(0, 255, 65, 0.3)',
      inputBg: '#0D1117',
      inputBorder: '#21262D',
      badgeBg: 'rgba(0, 255, 65, 0.1)',
      badgeText: '#00FF41',
      contributionEmpty: '#161B22',
      contributionL1: '#0E4429',
      contributionL2: '#006D32',
      contributionL3: '#26A641',
      contributionL4: '#39D353',
    },
    font: {
      heading: "'Fira Code', monospace",
      body: "'Fira Code', monospace",
    },
  },
};

export function getTheme(id: ThemeType): ThemeConfig {
  return themes[id];
}
