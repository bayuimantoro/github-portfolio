'use client';

import { motion } from 'framer-motion';
import type { GitHubProfile } from '@/lib/types';
import type { ThemeConfig } from '@/lib/themes';
import Typewriter from '@/components/ui/Typewriter';

interface ProfileHeaderProps {
  profile: GitHubProfile;
  theme: ThemeConfig;
}

export default function ProfileHeader({ profile, theme }: ProfileHeaderProps) {
  const isTerminal = theme.id === 'terminal';
  const joinYear = new Date(profile.createdAt).getFullYear();

  return (
    <motion.section
      className="profile-header"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{
        ['--accent' as string]: theme.colors.accent,
        ['--accent-secondary' as string]: theme.colors.accentSecondary,
        ['--text' as string]: theme.colors.text,
        ['--text-secondary' as string]: theme.colors.textSecondary,
        ['--gradient' as string]: theme.colors.gradient,
        ['--glow' as string]: theme.colors.glow,
        ['--card-bg' as string]: theme.colors.cardBg,
        ['--card-border' as string]: theme.colors.cardBorder,
      }}
    >
      {isTerminal && (
        <div className="terminal-prompt-header" style={{ color: theme.colors.textSecondary, fontFamily: theme.font.heading, marginBottom: '1.5rem', width: '100%', textAlign: 'left', fontSize: '1rem' }}>
          <Typewriter text="$ whoami" speed={100} playSound={isTerminal} />
        </div>
      )}

      <div className="profile-content-wrapper" style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start', width: '100%', flexWrap: 'wrap' }}>
        {/* Avatar */}
        <motion.div
          className="avatar-container"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="avatar-ring" style={{ background: theme.colors.gradient }} />
          <img
            src={profile.avatarUrl}
            alt={`${profile.name || profile.login}'s avatar`}
            className="avatar-image"
            width={120}
            height={120}
          />
        </motion.div>

        {/* Info */}
        <div className="profile-info" style={{ flex: '1', minWidth: '300px' }}>
          <motion.h1
            className="profile-name"
            style={{ color: theme.colors.text, fontFamily: theme.font.heading, fontSize: '2.5rem', marginBottom: '0.2rem' }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Typewriter 
              text={profile.name || profile.login} 
              enabled={isTerminal} 
              delay={800} 
              speed={70} 
              playSound={isTerminal}
            />
          </motion.h1>

          <motion.p
            className="profile-username"
            style={{ color: theme.colors.textSecondary, fontSize: '1.1rem', marginBottom: '1rem' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {isTerminal ? <Typewriter text={`@${profile.login}`} delay={1500} speed={50} playSound={isTerminal} /> : `@${profile.login}`}
          </motion.p>

          <motion.p
            className="profile-bio"
            style={{ color: theme.colors.textSecondary, fontSize: '1rem', lineHeight: '1.6', marginBottom: '1.5rem', maxWidth: '800px' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {isTerminal && <span style={{ marginRight: '8px', opacity: 0.7, fontFamily: theme.font.mono }}>$ cat bio.txt</span>}
            <Typewriter 
              text={profile.autoBio} 
              enabled={isTerminal} 
              delay={2000} 
              speed={30} 
              playSound={isTerminal}
            />
          </motion.p>

          {/* Meta */}
          <motion.div
            className="profile-meta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            style={{ display: 'flex', gap: '1.5rem', color: theme.colors.textSecondary, marginBottom: '2rem', flexWrap: 'wrap' }}
          >
            {profile.location && (
              <span className="meta-item" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <svg viewBox="0 0 16 16" fill="currentColor" width="14" height="14">
                  <path d="M8 0a5.53 5.53 0 00-5.5 5.5c0 3.83 5.5 10.5 5.5 10.5s5.5-6.67 5.5-10.5A5.53 5.53 0 008 0zm0 7.5a2 2 0 112-2 2 2 0 01-2 2z" />
                </svg>
                {profile.location}
              </span>
            )}
            <span className="meta-item" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <svg viewBox="0 0 16 16" fill="currentColor" width="14" height="14">
                <path d="M4.75 0a.75.75 0 01.75.75V2h5V.75a.75.75 0 011.5 0V2h1.25c.966 0 1.75.784 1.75 1.75v10.5A1.75 1.75 0 0113.25 16H2.75A1.75 1.75 0 011 14.25V3.75C1 2.784 1.784 2 2.75 2H4V.75A.75.75 0 014.75 0zm7.75 3.5H3.5v11h9.75v-11z" />
              </svg>
              Joined {joinYear}
            </span>
          </motion.div>

          {/* Stats Grid */}
          <div className="profile-stats-container" style={{ width: '100%' }}>
            <div className="profile-stats" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <div className="stat-box" style={{ background: theme.colors.badgeBg, borderColor: theme.colors.cardBorder, padding: '0.75rem 1.25rem', borderRadius: '12px', border: '1px solid', display: 'flex', flexDirection: 'column', minWidth: '100px' }}>
                <span className="stat-value" style={{ color: theme.colors.accent, fontSize: '1.25rem', fontWeight: 'bold' }}>{profile.publicRepoCount}</span>
                <span className="stat-label" style={{ fontSize: '0.7rem', opacity: 0.7, letterSpacing: '0.05em' }}>REPOS</span>
              </div>
              <div className="stat-box" style={{ background: theme.colors.badgeBg, borderColor: theme.colors.cardBorder, padding: '0.75rem 1.25rem', borderRadius: '12px', border: '1px solid', display: 'flex', flexDirection: 'column', minWidth: '100px' }}>
                <span className="stat-value" style={{ color: theme.colors.accent, fontSize: '1.25rem', fontWeight: 'bold' }}>{profile.followers}</span>
                <span className="stat-label" style={{ fontSize: '0.7rem', opacity: 0.7, letterSpacing: '0.05em' }}>FOLLOWERS</span>
              </div>
              <div className="stat-box" style={{ background: theme.colors.badgeBg, borderColor: theme.colors.cardBorder, padding: '0.75rem 1.25rem', borderRadius: '12px', border: '1px solid', display: 'flex', flexDirection: 'column', minWidth: '100px' }}>
                <span className="stat-value" style={{ color: theme.colors.accent, fontSize: '1.25rem', fontWeight: 'bold' }}>{profile.totalStars}</span>
                <span className="stat-label" style={{ fontSize: '0.7rem', opacity: 0.7, letterSpacing: '0.05em' }}>STARS</span>
              </div>
              <div className="stat-box" style={{ background: theme.colors.badgeBg, borderColor: theme.colors.cardBorder, padding: '0.75rem 1.25rem', borderRadius: '12px', border: '1px solid', display: 'flex', flexDirection: 'column', minWidth: '100px' }}>
                <span className="stat-value" style={{ color: theme.colors.accent, fontSize: '1.25rem', fontWeight: 'bold' }}>{profile.following}</span>
                <span className="stat-label" style={{ fontSize: '0.7rem', opacity: 0.7, letterSpacing: '0.05em' }}>FOLLOWING</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
