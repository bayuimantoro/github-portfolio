'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { GitHubProfile, ThemeType } from '@/lib/types';
import { getTheme } from '@/lib/themes';
import ProfileHeader from '@/components/ui/ProfileHeader';
import ProjectCard from '@/components/ui/ProjectCard';
import LanguageBar from '@/components/ui/LanguageBar';
import ContributionGraph from '@/components/ui/ContributionGraph';
import ThemeSwitcher from '@/components/ui/ThemeSwitcher';
import ShareButton from '@/components/ui/ShareButton';
import ExportPDFButton from '@/components/ui/ExportPDFButton';

interface PortfolioLayoutProps {
  profile: GitHubProfile;
}

export default function PortfolioLayout({ profile }: PortfolioLayoutProps) {
  const [themeId, setThemeId] = useState<ThemeType>('cyberpunk');
  const theme = getTheme(themeId);

  // Apply theme to body
  useEffect(() => {
    document.body.style.backgroundColor = theme.colors.bg;
    document.body.style.color = theme.colors.text;
    document.body.style.fontFamily = theme.font.body;
    return () => {
      document.body.style.backgroundColor = '';
      document.body.style.color = '';
      document.body.style.fontFamily = '';
    };
  }, [theme]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={themeId}
        className="portfolio-root"
        style={{
          background: theme.colors.bg,
          color: theme.colors.text,
          fontFamily: theme.font.body,
          minHeight: '100vh',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Cyberpunk background effects */}
        {themeId === 'cyberpunk' && (
          <div className="cyberpunk-bg">
            <div className="cyber-grid" />
            <div className="cyber-glow-orb cyber-glow-1" />
            <div className="cyber-glow-orb cyber-glow-2" />
          </div>
        )}

        {/* Terminal scanline effect */}
        {themeId === 'terminal' && <div className="terminal-scanline" />}

        {/* Floating controls */}
        <div className="portfolio-controls">
          <ThemeSwitcher current={themeId} onChange={setThemeId} activeTheme={theme} />
          <ExportPDFButton username={profile.login} color={theme.colors.text} borderColor={theme.colors.cardBorder} />
          <ShareButton username={profile.login} theme={theme} />
        </div>

        {/* Back to home */}
        <motion.a
          href="/"
          className="back-link"
          style={{ color: theme.colors.textSecondary }}
          whileHover={{ color: theme.colors.accent }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          New Search
        </motion.a>

        <div className="portfolio-container">
          {/* Profile Header */}
          <ProfileHeader profile={profile} theme={theme} />

          {/* Featured Projects */}
          <motion.section
            className="projects-section"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h2
              className="section-title"
              style={{ color: theme.colors.text, fontFamily: theme.font.heading }}
            >
              {themeId === 'terminal' ? '$ ls projects/ --featured' : 'Featured Projects'}
            </h2>
            <div className="projects-grid">
              {profile.featuredProjects.map((repo, i) => (
                <ProjectCard key={repo.name} repo={repo} index={i} theme={theme} />
              ))}
            </div>
          </motion.section>

          {/* Languages */}
          <motion.section
            className="languages-section"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <h2
              className="section-title"
              style={{ color: theme.colors.text, fontFamily: theme.font.heading }}
            >
              {themeId === 'terminal' ? '$ cat usage.log | top -8' : 'Languages'}
            </h2>
            <LanguageBar languages={profile.languages} theme={theme} />
          </motion.section>

          {/* Contributions */}
          <motion.section
            className="contributions-section"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <h2
              className="section-title"
              style={{ color: theme.colors.text, fontFamily: theme.font.heading }}
            >
              {themeId === 'terminal' ? '$ history | grep activity' : 'GitHub Contributions'}
            </h2>
            <ContributionGraph calendars={profile.contributionCalendars} theme={theme} />
          </motion.section>

          {/* Footer */}
          <motion.footer
            className="portfolio-footer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <p style={{ color: theme.colors.textSecondary }}>
              Generated by{' '}
              <span style={{ color: theme.colors.accent, fontWeight: 600 }}>
                GitHub Portfolio Generator
              </span>
            </p>
          </motion.footer>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
