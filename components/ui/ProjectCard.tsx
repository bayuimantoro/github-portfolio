import { motion } from 'framer-motion';
import type { Repository } from '@/lib/types';
import type { ThemeConfig } from '@/lib/themes';
import Typewriter from '@/components/ui/Typewriter';
import { useRef, useState, useEffect } from 'react';

interface ProjectCardProps {
  repo: Repository;
  index: number;
  theme: ThemeConfig;
}

function formatTimeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days === 0) return 'today';
  if (days === 1) return 'yesterday';
  if (days < 30) return `${days}d ago`;
  if (days < 365) return `${Math.floor(days / 30)}mo ago`;
  return `${Math.floor(days / 365)}y ago`;
}

export default function ProjectCard({ repo, index, theme }: ProjectCardProps) {
  const isTerminal = theme.id === 'terminal';
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [isTruncated, setIsTruncated] = useState(false);

  useEffect(() => {
    const checkTruncation = () => {
      if (titleRef.current) {
        setIsTruncated(titleRef.current.scrollWidth > titleRef.current.clientWidth);
      }
    };
    checkTruncation();
    window.addEventListener('resize', checkTruncation);
    return () => window.removeEventListener('resize', checkTruncation);
  }, [repo.name]);

  return (
    <motion.a
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{
        y: -6,
        transition: { duration: 0.25 },
      }}
      className="project-card"
      style={{
        background: theme.colors.cardBg,
        borderColor: theme.colors.cardBorder,
        ['--hover-glow' as string]: theme.colors.hoverGlow,
        ['--accent' as string]: theme.colors.accent,
        ['--accent-secondary' as string]: theme.colors.accentSecondary,
        ['--text' as string]: theme.colors.text,
        ['--text-secondary' as string]: theme.colors.textSecondary,
        ['--border' as string]: theme.colors.border,
        ['--badge-bg' as string]: theme.colors.badgeBg,
        ['--badge-text' as string]: theme.colors.badgeText,
      } as React.CSSProperties}
    >
      {/* Hover glow effect */}
      <div className="card-glow" />

      {/* Top gradient line */}
      <div
        className="card-gradient-line"
        style={{ background: theme.colors.gradient }}
      />

      <div className="card-content">
        {/* Header */}
        <div className="card-header">
          <div className="card-title-group" style={{ width: '100%', overflow: 'hidden' }}>
            <svg
              viewBox="0 0 16 16"
              fill="currentColor"
              width="16"
              height="16"
              style={{ color: theme.colors.textSecondary, flexShrink: 0 }}
            >
              <path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1h-8a1 1 0 00-1 1v6.708A2.486 2.486 0 014.5 9h8.5V1.5zm-8.5 11a1 1 0 001 1h.5v-2h-1a1 1 0 00-.5.086V12.5z" />
            </svg>
            <div className="card-title-container">
              <h3 
                ref={titleRef}
                className={`card-title ${isTruncated ? 'should-scroll' : ''}`} 
                style={{ 
                  color: theme.colors.text, 
                  ['--scroll-duration' as string]: `${repo.name.length * 0.15 + 2}s`
                }}
                data-text={repo.name}
              >
                <span className="card-title-scroll">
                  {isTerminal && <span style={{ opacity: 0.5, marginRight: '4px' }}>~/</span>}
                  {repo.name}
                </span>
              </h3>
            </div>
          </div>
          {repo.score !== undefined && (
            <span
              className="card-score"
              style={{
                background: theme.colors.badgeBg,
                color: theme.colors.badgeText,
              }}
            >
              ★ {repo.score}
            </span>
          )}
        </div>

        {/* Description */}
        <p
          className="card-description"
          style={{ color: theme.colors.textSecondary }}
        >
          <Typewriter 
            text={repo.description || 'No description provided.'} 
            enabled={isTerminal} 
            delay={1000 + index * 100} 
            speed={20} 
            playSound={isTerminal}
          />
        </p>

        {/* Language bar */}
        {repo.languages.length > 0 && (
          <div className="card-lang-bar">
            {repo.languages.map((lang) => (
              <motion.div
                key={lang.name}
                className="lang-segment"
                style={{ backgroundColor: lang.color }}
                initial={{ width: 0 }}
                animate={{ width: `${lang.percentage}%` }}
                transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
                title={`${lang.name}: ${lang.percentage.toFixed(1)}%`}
              />
            ))}
          </div>
        )}

        {/* Tags */}
        {repo.topics.length > 0 && (
          <div className="card-tags">
            {repo.topics.slice(0, 4).map((topic) => (
              <span
                key={topic}
                className="card-tag"
                style={{
                  background: theme.colors.badgeBg,
                  color: theme.colors.badgeText,
                }}
              >
                {topic}
              </span>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="card-footer">
          <div className="card-stats">
            {repo.primaryLanguage && (
              <span className="stat-item">
                <span
                  className="lang-dot"
                  style={{ backgroundColor: repo.primaryLanguage.color }}
                />
                <span style={{ color: theme.colors.textSecondary }}>
                  {repo.primaryLanguage.name}
                </span>
              </span>
            )}
            <span className="stat-item" style={{ color: theme.colors.textSecondary }}>
              <svg viewBox="0 0 16 16" fill="currentColor" width="14" height="14">
                <path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z" />
              </svg>
              {repo.stargazerCount.toLocaleString()}
            </span>
            <span className="stat-item" style={{ color: theme.colors.textSecondary }}>
              <svg viewBox="0 0 16 16" fill="currentColor" width="14" height="14">
                <path d="M5 3.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm0 2.122a2.25 2.25 0 10-1.5 0v.878A2.25 2.25 0 005.75 8.5h1.5v2.128a2.251 2.251 0 101.5 0V8.5h1.5a2.25 2.25 0 002.25-2.25v-.878a2.25 2.25 0 10-1.5 0v.878a.75.75 0 01-.75.75h-4.5A.75.75 0 015 6.25v-.878zm3.75 7.378a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm3-8.75a.75.75 0 100-1.5.75.75 0 000 1.5z" />
              </svg>
              {repo.forkCount.toLocaleString()}
            </span>
          </div>
          <span
            className="card-updated"
            style={{ color: theme.colors.textSecondary }}
          >
            {formatTimeAgo(repo.pushedAt)}
          </span>
        </div>
      </div>
    </motion.a>
  );
}
