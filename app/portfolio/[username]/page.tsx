import type { Metadata } from 'next';
import { fetchGitHubProfile } from '@/lib/github';
import PortfolioLayout from '@/components/portfolio/PortfolioLayout';

interface PortfolioPageProps {
  params: Promise<{
    username: string;
  }>;
}

export async function generateMetadata({ params }: PortfolioPageProps): Promise<Metadata> {
  const { username } = await params;
  return {
    title: `${username}'s Portfolio — GitHub Portfolio Generator`,
    description: `Professional developer portfolio for ${username}, generated from their GitHub profile.`,
    openGraph: {
      title: `${username}'s Developer Portfolio`,
      description: `Check out ${username}'s projects, skills, and contributions on GitHub.`,
      type: 'profile',
    },
  };
}

export default async function PortfolioPage({ params }: PortfolioPageProps) {
  const { username } = await params;

  try {
    const profile = await fetchGitHubProfile(username);
    return <PortfolioLayout profile={profile} />;
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Something went wrong';

    return (
      <div className="error-page">
        <div className="error-container">
          <div className="error-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="64" height="64">
              <circle cx="12" cy="12" r="10" />
              <path d="M15 9l-6 6M9 9l6 6" />
            </svg>
          </div>
          <h1 className="error-title">Oops!</h1>
          <p className="error-message">{message}</p>
          <a href="/" className="error-back-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Try Another Username
          </a>
        </div>
      </div>
    );
  }
}
