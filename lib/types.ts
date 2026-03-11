// ─── GitHub Portfolio Generator — Type Definitions ───

export type ThemeType = 'minimalist' | 'cyberpunk' | 'terminal';

export interface GitHubProfile {
  login: string;
  name: string | null;
  avatarUrl: string;
  bio: string | null;
  company: string | null;
  location: string | null;
  websiteUrl: string | null;
  twitterUsername: string | null;
  followers: number;
  following: number;
  publicRepos: number;
  createdAt: string;
  pinnedRepositories: Repository[];
  topRepositories: Repository[];
  languages: LanguageStat[];
  contributionCalendars: Record<string, ContributionCalendar | undefined>;
  totalStars: number;
  autoBio: string;
  featuredProjects: Repository[];
}

export interface Repository {
  name: string;
  description: string | null;
  url: string;
  homepageUrl: string | null;
  stargazerCount: number;
  forkCount: number;
  primaryLanguage: {
    name: string;
    color: string;
  } | null;
  languages: {
    name: string;
    color: string;
    percentage: number;
  }[];
  pushedAt: string;
  isArchived: boolean;
  isFork: boolean;
  topics: string[];
  score?: number;
}

export interface LanguageStat {
  name: string;
  color: string;
  percentage: number;
  size: number;
}

export interface ContributionDay {
  date: string;
  contributionCount: number;
  color: string;
}

export interface ContributionWeek {
  contributionDays: ContributionDay[];
}

export interface ContributionCalendar {
  totalContributions: number;
  weeks: ContributionWeek[];
}

// ─── Raw GitHub GraphQL Response Types ───

export interface GitHubGraphQLResponse {
  data?: {
    user: RawGitHubUser | null;
  };
  errors?: Array<{ message: string }>;
}

export interface RawGitHubUser {
  login: string;
  name: string | null;
  avatarUrl: string;
  bio: string | null;
  company: string | null;
  location: string | null;
  websiteUrl: string | null;
  twitterUsername: string | null;
  followers: { totalCount: number };
  following: { totalCount: number };
  repositories: { totalCount: number };
  createdAt: string;
  pinnedItems: {
    nodes: RawRepository[];
  };
  topRepositories: {
    nodes: RawRepository[];
  };
  contributionsCollection: {
    contributionCalendar: ContributionCalendar;
  };
  contributions2026?: {
    contributionCalendar: ContributionCalendar;
  };
  contributions2025?: {
    contributionCalendar: ContributionCalendar;
  };
  contributions2024?: {
    contributionCalendar: ContributionCalendar;
  };
}

export interface RawRepository {
  name: string;
  description: string | null;
  url: string;
  homepageUrl: string | null;
  stargazerCount: number;
  forkCount: number;
  primaryLanguage: {
    name: string;
    color: string;
  } | null;
  languages: {
    edges: Array<{
      size: number;
      node: {
        name: string;
        color: string;
      };
    }>;
  };
  pushedAt: string;
  isArchived: boolean;
  isFork: boolean;
  repositoryTopics: {
    nodes: Array<{
      topic: {
        name: string;
      };
    }>;
  };
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
}
