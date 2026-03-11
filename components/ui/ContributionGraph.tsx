'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import type { ContributionCalendar as ContributionCalendarType } from '@/lib/types';
import type { ThemeConfig } from '@/lib/themes';

interface ContributionGraphProps {
  calendars: Record<string, ContributionCalendarType | undefined>;
  theme: ThemeConfig;
}

function getIntensityColor(count: number, theme: ThemeConfig): string {
  if (count === 0) return theme.colors.contributionEmpty;
  if (count <= 3) return theme.colors.contributionL1;
  if (count <= 6) return theme.colors.contributionL2;
  if (count <= 9) return theme.colors.contributionL3;
  return theme.colors.contributionL4;
}

export default function ContributionGraph({ calendars, theme }: ContributionGraphProps) {
  const [tooltip, setTooltip] = useState<{ text: string; x: number; y: number } | null>(null);
  
  // Available years from API (ignoring undefined ones)
  const availableYears = calendars ? Object.keys(calendars).filter(k => calendars[k] !== undefined).sort((a, b) => {
    if (a === 'Recent') return -1;
    if (b === 'Recent') return 1;
    return parseInt(b) - parseInt(a);
  }) : [];
  
  const [selectedYear, setSelectedYear] = useState<string>(availableYears[0] || 'Recent');
  const activeCalendar = calendars ? (calendars[selectedYear] || calendars['Recent']) : null;

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // Get month labels for the graph
  const monthLabels: { label: string; col: number }[] = [];
  let lastMonth = -1;
  activeCalendar?.weeks.forEach((week, weekIndex) => {
    const firstDay = week.contributionDays[0];
    if (firstDay) {
      const month = new Date(firstDay.date).getMonth();
      if (month !== lastMonth) {
        monthLabels.push({ label: months[month], col: weekIndex });
        lastMonth = month;
      }
    }
  });

  if (!activeCalendar) return null;

  return (
    <motion.section
      className="contribution-section"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
    >
      <div className="contribution-header" style={{ marginBottom: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 className="section-title" style={{ color: theme.colors.text, fontFamily: theme.font.heading, margin: 0 }}>
          {activeCalendar.totalContributions.toLocaleString()} contributions in {selectedYear === 'Recent' ? 'the last year' : selectedYear}
        </h2>
        <span style={{ color: theme.colors.textSecondary, fontSize: '0.8rem' }}>
          Contribution settings ▾
        </span>
      </div>

      <div className="contribution-layout" style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
        {/* Main Graph Box */}
        <div className="contribution-graph-wrapper" style={{ flex: 1, background: theme.colors.cardBg, borderColor: theme.colors.cardBorder, padding: '1rem', borderRadius: '6px', border: '1px solid', position: 'relative' }}>
          
          <div style={{ display: 'flex' }}>
            {/* Day Labels */}
            <div className="day-labels" style={{ display: 'flex', flexDirection: 'column', gap: '3px', paddingTop: '19px', paddingRight: '0.5rem', color: theme.colors.textSecondary, fontSize: '0.75rem', height: '100px' }}>
              <span style={{ opacity: 0, height: '11px', lineHeight: '11px' }}>Sun</span>
              <span style={{ height: '11px', lineHeight: '11px' }}>Mon</span>
              <span style={{ opacity: 0, height: '11px', lineHeight: '11px' }}>Tue</span>
              <span style={{ height: '11px', lineHeight: '11px' }}>Wed</span>
              <span style={{ opacity: 0, height: '11px', lineHeight: '11px' }}>Thu</span>
              <span style={{ height: '11px', lineHeight: '11px' }}>Fri</span>
              <span style={{ opacity: 0, height: '11px', lineHeight: '11px' }}>Sat</span>
            </div>

            <div style={{ flex: 1, overflowX: 'auto', paddingBottom: '0.5rem' }}>
              {/* Month labels */}
              <div className="month-labels" style={{ display: 'flex', position: 'relative', height: '15px', marginBottom: '4px' }}>
                {monthLabels.map(({ label, col }) => (
                  <span
                    key={`${label}-${col}`}
                    className="month-label"
                    style={{
                      position: 'absolute',
                      left: `${(col / activeCalendar.weeks.length) * 100}%`,
                      color: theme.colors.textSecondary,
                      fontSize: '0.75rem'
                    }}
                  >
                    {label}
                  </span>
                ))}
              </div>

              {/* Graph grid */}
              <div className="contribution-grid" style={{ display: 'flex', gap: '3px' }}>
                {activeCalendar.weeks.map((week, weekIndex) => (
                  <div key={weekIndex} className="contribution-week" style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                    {week.contributionDays.map((day) => (
                      <motion.div
                        key={day.date}
                        className="contribution-cell"
                        style={{
                          backgroundColor: getIntensityColor(day.contributionCount, theme),
                          width: '11px',
                          height: '11px',
                          borderRadius: '2px',
                          cursor: 'pointer'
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
            </div>
          </div>

          {/* Footer of Graph Wrapper */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', fontSize: '0.75rem' }}>
            <span style={{ color: theme.colors.textSecondary }}>
              <a href="#" style={{ color: theme.colors.textSecondary, textDecoration: 'none' }} className="hover:text-blue-400 hover:underline">Learn how we count contributions</a>
            </span>
            
            {/* Legend */}
            <div className="contribution-legend" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ color: theme.colors.textSecondary }}>Less</span>
              {[
                theme.colors.contributionEmpty,
                theme.colors.contributionL1,
                theme.colors.contributionL2,
                theme.colors.contributionL3,
                theme.colors.contributionL4,
              ].map((color, i) => (
                <div
                  key={i}
                  style={{ backgroundColor: color, width: '11px', height: '11px', borderRadius: '2px' }}
                />
              ))}
              <span style={{ color: theme.colors.textSecondary }}>More</span>
            </div>
          </div>
        </div>

        {/* Year Sidebar */}
        <div className="year-sidebar" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', minWidth: '80px' }}>
          {availableYears.map(year => (
            <button
              key={year}
              onClick={() => setSelectedYear(year)}
              style={{
                background: selectedYear === year ? theme.colors.accent : 'transparent',
                color: selectedYear === year ? 'white' : theme.colors.textSecondary,
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                fontSize: '0.85rem',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.2s'
              }}
            >
              {year === 'Recent' ? 'Last Year' : year}
            </button>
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
      </div>
    </motion.section>
  );
}
