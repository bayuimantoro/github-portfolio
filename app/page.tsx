import type { Metadata } from 'next';
import UsernameInput from '@/components/landing/UsernameInput';

export const metadata: Metadata = {
  title: 'GitHub Portfolio Generator — Turn Your Profile Into a Landing Page',
  description: 'Transform any GitHub username into a stunning, professional portfolio landing page instantly. Multiple themes, auto-generated bios, and shareable links.',
  keywords: ['GitHub', 'portfolio', 'developer', 'landing page', 'resume', 'generator'],
  openGraph: {
    title: 'GitHub Portfolio Generator',
    description: 'Transform your GitHub profile into a professional portfolio in seconds.',
    type: 'website',
  },
};

export default function HomePage() {
  return (
    <main className="landing-page">
      {/* Background */}
      <div className="landing-bg">
        <div className="landing-gradient-1" />
        <div className="landing-gradient-2" />
        <div className="landing-grid" />
      </div>

      <div className="landing-content">
        {/* Badge */}
        <div className="landing-badge">
          <span className="badge-dot" />
          Open Source Portfolio Generator
        </div>

        {/* Heading */}
        <h1 className="landing-heading">
          <span className="heading-line-1">Your GitHub.</span>
          <span className="heading-line-2">
            Your <span className="heading-gradient">Portfolio.</span>
          </span>
        </h1>

        {/* Subtitle */}
        <p className="landing-subtitle">
          Transform any GitHub username into a stunning, professional
          portfolio landing page — in seconds.
        </p>

        {/* Input */}
        <UsernameInput />

        {/* Features */}
        <div className="landing-features">
          <div className="feature-item">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="22" height="22">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </div>
            <div>
              <span className="feature-title">Instant Generation</span>
              <span className="feature-desc">Real-time data from GitHub GraphQL API</span>
            </div>
          </div>
          <div className="feature-item">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="22" height="22">
                <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
                <circle cx="12" cy="12" r="4" />
              </svg>
            </div>
            <div>
              <span className="feature-title">3 Premium Themes</span>
              <span className="feature-desc">Minimalist, Cyberpunk, and Terminal</span>
            </div>
          </div>
          <div className="feature-item">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="22" height="22">
                <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
              </svg>
            </div>
            <div>
              <span className="feature-title">Shareable Link</span>
              <span className="feature-desc">Unique URL to share your portfolio</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
