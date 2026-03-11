'use client';

import { motion } from 'framer-motion';
import type { GitHubProfile } from '@/lib/types';
import type { ThemeConfig } from '@/lib/themes';

interface ProfileHeaderProps {
  profile: GitHubProfile;
  theme: ThemeConfig;
}

export default function ProfileHeader({ profile, theme }: ProfileHeaderProps) {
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
      <div className="profile-info">
        <motion.h1
          className="profile-name"
          style={{ color: theme.colors.text, fontFamily: theme.font.heading }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          {profile.name || profile.login}
        </motion.h1>

        <motion.p
          className="profile-username"
          style={{ color: theme.colors.textSecondary }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          @{profile.login}
        </motion.p>

        <motion.p
          className="profile-bio"
          style={{ color: theme.colors.textSecondary }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {profile.autoBio}
        </motion.p>

        {/* Meta */}
        <motion.div
          className="profile-meta"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {profile.location && (
            <span className="meta-item" style={{ color: theme.colors.textSecondary }}>
              <svg viewBox="0 0 16 16" fill="currentColor" width="14" height="14">
                <path d="M11.536 3.464a5 5 0 010 7.072L8 14.07l-3.536-3.535a5 5 0 117.072-7.072v.001zm1.06 8.132a6.5 6.5 0 10-9.192 0l3.535 3.536a1.5 1.5 0 002.122 0l3.535-3.536zM8 9a2 2 0 100-4 2 2 0 000 4z" />
              </svg>
              {profile.location}
            </span>
          )}
          {profile.company && (
            <span className="meta-item" style={{ color: theme.colors.textSecondary }}>
              <svg viewBox="0 0 16 16" fill="currentColor" width="14" height="14">
                <path d="M1.5 14.25c0 .138.112.25.25.25H4v-1.25a.75.75 0 01.75-.75h2.5a.75.75 0 01.75.75v1.25h2.25a.25.25 0 00.25-.25V1.75a.25.25 0 00-.25-.25h-8.5a.25.25 0 00-.25.25v12.5zM1.75 16A1.75 1.75 0 010 14.25V1.75C0 .784.784 0 1.75 0h8.5C11.216 0 12 .784 12 1.75v12.5c0 .085-.006.168-.018.25h2.268a.25.25 0 00.25-.25V8.285a.25.25 0 00-.111-.208l-1.055-.703a.75.75 0 11.832-1.248l1.055.703c.487.325.779.871.779 1.456v5.965A1.75 1.75 0 0114.25 16H1.75z" />
              </svg>
              {profile.company}
            </span>
          )}
          <span className="meta-item" style={{ color: theme.colors.textSecondary }}>
            <svg viewBox="0 0 16 16" fill="currentColor" width="14" height="14">
              <path d="M4.75 0a.75.75 0 01.75.75V2h5V.75a.75.75 0 011.5 0V2h1.25c.966 0 1.75.784 1.75 1.75v10.5A1.75 1.75 0 0113.25 16H2.75A1.75 1.75 0 011 14.25V3.75C1 2.784 1.784 2 2.75 2H4V.75A.75.75 0 014.75 0zm0 3.5h-2a.25.25 0 00-.25.25V6h11V3.75a.25.25 0 00-.25-.25h-8.5zm-2.25 4v6.75c0 .138.112.25.25.25h10.5a.25.25 0 00.25-.25V7.5H2.5z" />
            </svg>
            Joined {joinYear}
          </span>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="profile-stats"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className="stat-box" style={{ background: theme.colors.bgSecondary, borderColor: theme.colors.border }}>
            <span className="stat-number" style={{ color: theme.colors.accent }}>{profile.publicRepos}</span>
            <span className="stat-label" style={{ color: theme.colors.textSecondary }}>Repos</span>
          </div>
          <div className="stat-box" style={{ background: theme.colors.bgSecondary, borderColor: theme.colors.border }}>
            <span className="stat-number" style={{ color: theme.colors.accent }}>{profile.followers.toLocaleString()}</span>
            <span className="stat-label" style={{ color: theme.colors.textSecondary }}>Followers</span>
          </div>
          <div className="stat-box" style={{ background: theme.colors.bgSecondary, borderColor: theme.colors.border }}>
            <span className="stat-number" style={{ color: theme.colors.accent }}>{profile.totalStars.toLocaleString()}</span>
            <span className="stat-label" style={{ color: theme.colors.textSecondary }}>Stars</span>
          </div>
          <div className="stat-box" style={{ background: theme.colors.bgSecondary, borderColor: theme.colors.border }}>
            <span className="stat-number" style={{ color: theme.colors.accent }}>{profile.following.toLocaleString()}</span>
            <span className="stat-label" style={{ color: theme.colors.textSecondary }}>Following</span>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
