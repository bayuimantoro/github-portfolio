'use client';

import { motion } from 'framer-motion';
import type { LanguageStat } from '@/lib/types';
import type { ThemeConfig } from '@/lib/themes';

interface LanguageBarProps {
  languages: LanguageStat[];
  theme: ThemeConfig;
}

function getDeviconClass(lang: string): string {
  const map: Record<string, string> = {
    'JavaScript': 'javascript-plain',
    'TypeScript': 'typescript-plain',
    'HTML': 'html5-plain',
    'CSS': 'css3-plain',
    'Python': 'python-plain',
    'Java': 'java-plain',
    'C++': 'cplusplus-plain',
    'C': 'c-plain',
    'C#': 'csharp-plain',
    'Go': 'go-plain',
    'Rust': 'rust-plain',
    'Ruby': 'ruby-plain',
    'PHP': 'php-plain',
    'Swift': 'swift-plain',
    'Kotlin': 'kotlin-plain',
    'Dart': 'dart-plain',
    'Vue': 'vuejs-plain',
    'Svelte': 'svelte-plain',
    'R': 'r-plain',
    'Haskell': 'haskell-plain',
    'Lua': 'lua-plain',
    'Clojure': 'clojure-line',
    'Elixir': 'elixir-plain',
    'Jupyter Notebook': 'jupyter-plain',
    'Dockerfile': 'docker-plain',
  };
  
  const mapped = map[lang];
  return mapped ? `devicon-${mapped}` : '';
}

export default function LanguageBar({ languages, theme }: LanguageBarProps) {
  if (languages.length === 0) return null;

  return (
    <motion.section
      className="lang-section"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      style={{
        ['--card-bg' as string]: theme.colors.cardBg,
        ['--card-border' as string]: theme.colors.cardBorder,
      }}
    >
      <h2 className="section-title" style={{ color: theme.colors.text, fontFamily: theme.font.heading }}>
        {theme.id === 'terminal' ? '$ languages --stats' : 'Languages'}
      </h2>

      {/* Stacked bar */}
      <div className="lang-bar-container">
        <div className="lang-bar-track" style={{ background: theme.colors.bgSecondary }}>
          {languages.map((lang, i) => (
            <motion.div
              key={lang.name}
              className="lang-bar-fill"
              style={{ backgroundColor: lang.color }}
              initial={{ width: 0 }}
              animate={{ width: `${lang.percentage}%` }}
              transition={{ duration: 0.8, delay: 0.5 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              title={`${lang.name}: ${lang.percentage.toFixed(1)}%`}
            />
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="lang-legend">
        {languages.map((lang, i) => {
          const iconClass = getDeviconClass(lang.name);
          return (
            <motion.div
              key={lang.name}
              className="lang-legend-item"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.05 }}
            >
              {iconClass ? (
                <i className={`${iconClass} text-lg`} style={{ color: lang.color }} />
              ) : (
                <span className="lang-dot-lg" style={{ backgroundColor: lang.color }} />
              )}
              <span style={{ color: theme.colors.text }}>{lang.name}</span>
              <span style={{ color: theme.colors.textSecondary }}>
                {lang.percentage.toFixed(1)}%
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
