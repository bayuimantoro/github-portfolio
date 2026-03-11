'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import type { ContributionCalendar as ContributionCalendarType } from '@/lib/types';
import type { ThemeConfig } from '@/lib/themes';

interface ContributionGraphProps {
  calendar: ContributionCalendarType;
  theme: ThemeConfig;
}

function getIntensityColor(count: number, theme: ThemeConfig): string {
  if (count === 0) return theme.colors.contributionEmpty;
  if (count <= 3) return theme.colors.contributionL1;
  if (count <= 6) return theme.colors.contributionL2;
  if (count <= 9) return theme.colors.contributionL3;
  return theme.colors.contributionL4;
}

export default function ContributionGraph({ calendar, theme }: ContributionGraphProps) {
  const [tooltip, setTooltip] = useState<{ text: string; x: number; y: number } | null>(null);

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // Get month labels for the graph
  const monthLabels: { label: string; col: number }[] = [];
  let lastMonth = -1;
  calendar.weeks.forEach((week, weekIndex) => {
    const firstDay = week.contributionDays[0];
    if (firstDay) {
      const month = new Date(firstDay.date).getMonth();
      if (month !== lastMonth) {
        monthLabels.push({ label: months[month], col: weekIndex });
        lastMonth = month;
      }
    }
  });

  return (
    <motion.section
      className="contribution-section"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
    >
      <div className="contribution-header">
        <h2 className="section-title" style={{ color: theme.colors.text, fontFamily: theme.font.heading }}>
          {theme.id === 'terminal' ? '$ git log --graph' : 'Contributions'}
        </h2>
        <span className="contribution-total" style={{ color: theme.colors.textSecondary }}>
          {calendar.totalContributions.toLocaleString()} contributions in the last year
        </span>
      </div>

      <div className="contribution-graph-wrapper" style={{ background: theme.colors.cardBg, borderColor: theme.colors.cardBorder }}>
        {/* Month labels */}
        <div className="month-labels">
          {monthLabels.map(({ label, col }) => (
            <span
              key={`${label}-${col}`}
              className="month-label"
              style={{
                left: `${(col / calendar.weeks.length) * 100}%`,
                color: theme.colors.textSecondary,
              }}
            >
              {label}
            </span>
          ))}
        </div>

        {/* Graph grid */}
        <div className="contribution-grid">
          {calendar.weeks.map((week, weekIndex) => (
            <div key={weekIndex} className="contribution-week">
              {week.contributionDays.map((day) => (
                <motion.div
                  key={day.date}
                  className="contribution-cell"
                  style={{
                    backgroundColor: getIntensityColor(day.contributionCount, theme),
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.15,
                    delay: weekIndex * 0.008,
                  }}
                  onMouseEnter={(e) => {
                    const rect = (e.target as HTMLElement).getBoundingClientRect();
                    setTooltip({
                      text: `${day.contributionCount} contributions on ${new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`,
                      x: rect.left + rect.width / 2,
                      y: rect.top - 8,
                    });
                  }}
                  onMouseLeave={() => setTooltip(null)}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Tooltip */}
        {tooltip && (
          <div
            className="contribution-tooltip"
            style={{
              left: tooltip.x,
              top: tooltip.y,
              background: theme.colors.bgCard,
              color: theme.colors.text,
              borderColor: theme.colors.border,
            }}
          >
            {tooltip.text}
          </div>
        )}

        {/* Legend */}
        <div className="contribution-legend">
          <span style={{ color: theme.colors.textSecondary, fontSize: '11px' }}>Less</span>
          {[
            theme.colors.contributionEmpty,
            theme.colors.contributionL1,
            theme.colors.contributionL2,
            theme.colors.contributionL3,
            theme.colors.contributionL4,
          ].map((color, i) => (
            <div
              key={i}
              className="legend-cell"
              style={{ backgroundColor: color }}
            />
          ))}
          <span style={{ color: theme.colors.textSecondary, fontSize: '11px' }}>More</span>
        </div>
      </div>
    </motion.section>
  );
}
