import {
  type RawGitHubUser,
  type RawRepository,
  type Repository,
  type LanguageStat,
  type GitHubProfile,
  type GitHubGraphQLResponse,
  type ContributionWeek,
} from './types';
import { rankProjects } from '@/lib/ranking';
import { generateAutoBio } from '@/lib/autoBio';

const GITHUB_GRAPHQL_URL = 'https://api.github.com/graphql';
const GITHUB_REST_URL = 'https://api.github.com';

// ─── GraphQL Query (requires token) ───

const USER_QUERY = `
query GetUserProfile($username: String!) {
  user(login: $username) {
    login
    name
    avatarUrl
    bio
    company
    location
    websiteUrl
    twitterUsername
    followers { totalCount }
    following { totalCount }
    repositories(privacy: PUBLIC) { totalCount }
    createdAt
    pinnedItems(first: 6, types: REPOSITORY) {
      nodes {
        ... on Repository {
          name
          description
          url
          homepageUrl
          stargazerCount
          forkCount
          primaryLanguage { name color }
          languages(first: 5, orderBy: { field: SIZE, direction: DESC }) {
            edges {
              size
              node { name color }
            }
          }
          pushedAt
          isArchived
          isFork
          repositoryTopics(first: 10) {
            nodes { topic { name } }
          }
        }
      }
    }
    topRepositories: repositories(
      first: 20
      orderBy: { field: STARGAZERS, direction: DESC }
      privacy: PUBLIC
      isFork: false
    ) {
      nodes {
        name
        description
        url
        homepageUrl
        stargazerCount
        forkCount
        primaryLanguage { name color }
        languages(first: 5, orderBy: { field: SIZE, direction: DESC }) {
          edges {
            size
            node { name color }
          }
        }
        pushedAt
        isArchived
        isFork
        repositoryTopics(first: 10) {
          nodes { topic { name } }
        }
      }
    }
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays { date contributionCount color }
        }
      }
    }
    contributions2026: contributionsCollection(from: "2026-01-01T00:00:00Z", to: "2026-12-31T23:59:59Z") {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays { date contributionCount color }
        }
      }
    }
    contributions2025: contributionsCollection(from: "2025-01-01T00:00:00Z", to: "2025-12-31T23:59:59Z") {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays { date contributionCount color }
        }
      }
    }
    contributions2024: contributionsCollection(from: "2024-01-01T00:00:00Z", to: "2024-12-31T23:59:59Z") {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays { date contributionCount color }
        }
      }
    }
  }
}
`;

// ─── Language Colors Fallback ───

const LANG_COLORS: Record<string, string> = {
  JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5',
  Java: '#b07219', 'C++': '#f34b7d', C: '#555555', 'C#': '#178600',
  Go: '#00ADD8', Rust: '#dea584', Ruby: '#701516', PHP: '#4F5D95',
  Swift: '#F05138', Kotlin: '#A97BFF', Dart: '#00B4AB', Shell: '#89e051',
  HTML: '#e34c26', CSS: '#563d7c', Vue: '#41b883', Svelte: '#ff3e00',
  Lua: '#000080', R: '#198CE7', Scala: '#c22d40', Haskell: '#5e5086',
  Elixir: '#6e4a7e', Clojure: '#db5855', Perl: '#0298c3',
  'Jupyter Notebook': '#DA5B0B', Dockerfile: '#384d54',
  HCL: '#844FBA', GDScript: '#355570',
};

function getLangColor(name: string): string {
  return LANG_COLORS[name] || '#8b8b8b';
}

// ─── Auto Description Generator ───

const ACTION_VERBS = ['Engineered', 'Developed', 'Architected', 'Built', 'Designed', 'Launched'];
const ADJECTIVES = ['high-performance', 'scalable', 'robust', 'innovative', 'efficient', 'modern'];
const NOUN_PHRASES = ['solution', 'system', 'application', 'architecture', 'platform', 'framework'];

function generateRepoDescription(name: string, language?: string, topics: string[] = []): string {
  if (topics && topics.length > 0) {
    const topicSentence = topics.slice(0, 3).join(', ');
    return `A project focused on ${topicSentence}.`;
  }

  const cleanName = name.replace(/[-_]/g, ' ');
  
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  hash = Math.abs(hash);

  const verb = ACTION_VERBS[hash % ACTION_VERBS.length];
  const adjective = ADJECTIVES[(hash >>> 1) % ADJECTIVES.length];
  const noun = NOUN_PHRASES[(hash >>> 2) % NOUN_PHRASES.length];

  if (language) {
    return `${verb} a ${adjective} ${cleanName} ${noun} powered by ${language}.`;
  }
  return `${verb} a ${adjective} core ${cleanName} infrastructure.`;
}

// ─── Normalization ───

function normalizeRepository(raw: RawRepository): Repository {
  const totalSize = raw.languages.edges.reduce((acc, e) => acc + e.size, 0);
  const topics = raw.repositoryTopics.nodes.map((n) => n.topic.name);

  return {
    name: raw.name,
    description: raw.description || generateRepoDescription(raw.name, raw.primaryLanguage?.name, topics),
    url: raw.url,
    homepageUrl: raw.homepageUrl,
    stargazerCount: raw.stargazerCount,
    forkCount: raw.forkCount,
    primaryLanguage: raw.primaryLanguage,
    languages: raw.languages.edges.map((edge) => ({
      name: edge.node.name,
      color: edge.node.color,
      percentage: totalSize > 0 ? (edge.size / totalSize) * 100 : 0,
    })),
    pushedAt: raw.pushedAt,
    isArchived: raw.isArchived,
    isFork: raw.isFork,
    topics: raw.repositoryTopics.nodes.map((n) => n.topic.name),
  };
}

function aggregateLanguages(repos: Repository[]): LanguageStat[] {
  const langMap = new Map<string, { color: string; size: number }>();

  repos.forEach((repo) => {
    repo.languages.forEach((lang) => {
      const existing = langMap.get(lang.name);
      if (existing) {
        existing.size += lang.percentage;
      } else {
        langMap.set(lang.name, { color: lang.color, size: lang.percentage });
      }
    });
  });

  const total = Array.from(langMap.values()).reduce((acc, l) => acc + l.size, 0);

  return Array.from(langMap.entries())
    .map(([name, { color, size }]) => ({
      name,
      color,
      percentage: total > 0 ? (size / total) * 100 : 0,
      size,
    }))
    .sort((a, b) => b.percentage - a.percentage)
    .slice(0, 8);
}

function normalizeProfile(raw: RawGitHubUser): GitHubProfile {
  const pinnedRepos = raw.pinnedItems.nodes.map(normalizeRepository);
  const topRepos = raw.topRepositories.nodes.map(normalizeRepository);

  const allRepos = [...pinnedRepos];
  topRepos.forEach((repo) => {
    if (!allRepos.find((r) => r.name === repo.name)) {
      allRepos.push(repo);
    }
  });

  const languages = aggregateLanguages(allRepos);
  const totalStars = allRepos.reduce((acc, r) => acc + r.stargazerCount, 0);
  const featuredProjects = rankProjects(allRepos, 6);
  const autoBio = generateAutoBio({
    name: raw.name || raw.login,
    languages,
    repoCount: raw.repositories.totalCount,
    totalStars,
    topRepos: allRepos,
  });

  return {
    login: raw.login,
    name: raw.name,
    avatarUrl: raw.avatarUrl,
    bio: raw.bio,
    company: raw.company,
    location: raw.location,
    websiteUrl: raw.websiteUrl,
    twitterUsername: raw.twitterUsername,
    followers: raw.followers.totalCount,
    following: raw.following.totalCount,
    publicRepos: raw.repositories.totalCount,
    createdAt: raw.createdAt,
    pinnedRepositories: pinnedRepos,
    topRepositories: topRepos,
    languages,
    contributionCalendars: {
      '2026': raw.contributions2026?.contributionCalendar,
      '2025': raw.contributions2025?.contributionCalendar,
      '2024': raw.contributions2024?.contributionCalendar,
      // fallback for resting data or if missing
      'Recent': raw.contributionsCollection?.contributionCalendar
    },
    totalStars,
    autoBio,
    featuredProjects,
  };
}

// ─── REST API Fallback (no token required) ───

interface RestRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  pushed_at: string;
  archived: boolean;
  fork: boolean;
  topics: string[];
}

interface RestUser {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  company: string | null;
  location: string | null;
  blog: string | null;
  twitter_username: string | null;
  followers: number;
  following: number;
  public_repos: number;
  created_at: string;
}

async function fetchWithRest(username: string): Promise<GitHubProfile> {
  const headers: Record<string, string> = {
    'Accept': 'application/vnd.github.v3+json',
    'User-Agent': 'GitHub-Portfolio-Generator',
  };

  // Fetch user profile
  const userRes = await fetch(`${GITHUB_REST_URL}/users/${username}`, { headers });
  if (!userRes.ok) {
    if (userRes.status === 404) throw new Error(`User "${username}" not found on GitHub.`);
    if (userRes.status === 403) throw new Error('GitHub API rate limit exceeded. Please try again later.');
    throw new Error(`GitHub API error: ${userRes.status}`);
  }
  const user: RestUser = await userRes.json();

  // Fetch repos (sorted by stars)
  const reposRes = await fetch(
    `${GITHUB_REST_URL}/users/${username}/repos?sort=stars&direction=desc&per_page=20&type=owner`,
    { headers }
  );
  const repos: RestRepo[] = reposRes.ok ? await reposRes.json() : [];

  // Fetch events for contribution approximation
  const eventsRes = await fetch(
    `${GITHUB_REST_URL}/users/${username}/events/public?per_page=100`,
    { headers }
  );
  const events: Array<{ type: string; created_at: string }> = eventsRes.ok ? await eventsRes.json() : [];

  // Convert REST repos to our Repository format
  const repositories: Repository[] = repos
    .filter((r) => !r.fork)
    .map((r) => ({
      name: r.name,
      description: r.description || generateRepoDescription(r.name, r.language || undefined, r.topics || []),
      url: r.html_url,
      homepageUrl: r.homepage,
      stargazerCount: r.stargazers_count,
      forkCount: r.forks_count,
      primaryLanguage: r.language ? { name: r.language, color: getLangColor(r.language) } : null,
      languages: r.language
        ? [{ name: r.language, color: getLangColor(r.language), percentage: 100 }]
        : [],
      pushedAt: r.pushed_at,
      isArchived: r.archived,
      isFork: r.fork,
      topics: r.topics || [],
    }));

  // Build language stats from repos
  const langCount = new Map<string, number>();
  repos.forEach((r) => {
    if (r.language) {
      langCount.set(r.language, (langCount.get(r.language) || 0) + 1);
    }
  });
  const totalLangs = Array.from(langCount.values()).reduce((a, b) => a + b, 0);
  const languages: LanguageStat[] = Array.from(langCount.entries())
    .map(([name, count]) => ({
      name,
      color: getLangColor(name),
      percentage: (count / totalLangs) * 100,
      size: count,
    }))
    .sort((a, b) => b.percentage - a.percentage)
    .slice(0, 8);

  // Build approximate contribution calendar from events
  const contributionMap = new Map<string, number>();
  events.forEach((e) => {
    if (e.type === 'PushEvent' || e.type === 'CreateEvent' || e.type === 'PullRequestEvent') {
      const date = e.created_at.split('T')[0];
      contributionMap.set(date, (contributionMap.get(date) || 0) + 1);
    }
  });

  // Build 52 weeks of contribution data
  const weeks: ContributionWeek[] = [];
  const now = new Date();
  const startDate = new Date(now);
  startDate.setDate(startDate.getDate() - 364);
  // Align to Sunday
  startDate.setDate(startDate.getDate() - startDate.getDay());

  let totalContributions = 0;
  for (let w = 0; w < 52; w++) {
    const days = [];
    for (let d = 0; d < 7; d++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + w * 7 + d);
      const dateStr = date.toISOString().split('T')[0];
      const count = contributionMap.get(dateStr) || 0;
      totalContributions += count;
      days.push({
        date: dateStr,
        contributionCount: count,
        color: count === 0 ? '#161B22' : count <= 3 ? '#0E4429' : count <= 6 ? '#006D32' : count <= 9 ? '#26A641' : '#39D353',
      });
    }
    weeks.push({ contributionDays: days });
  }

  const totalStars = repositories.reduce((acc, r) => acc + r.stargazerCount, 0);
  const featuredProjects = rankProjects(repositories, 6);
  const autoBio = generateAutoBio({
    name: user.name || user.login,
    languages,
    repoCount: user.public_repos,
    totalStars,
    topRepos: repositories,
  });

  return {
    login: user.login,
    name: user.name,
    avatarUrl: user.avatar_url,
    bio: user.bio,
    company: user.company,
    location: user.location,
    websiteUrl: user.blog || null,
    twitterUsername: user.twitter_username,
    followers: user.followers,
    following: user.following,
    publicRepos: user.public_repos,
    createdAt: user.created_at,
    pinnedRepositories: repositories.slice(0, 6),
    topRepositories: repositories,
    languages,
    contributionCalendars: {
      'Recent': { totalContributions, weeks },
      '2026': { totalContributions, weeks }, // approximated since rest doesn't give us multi-year easily
    },
    totalStars,
    autoBio,
    featuredProjects,
  };
}

// ─── GraphQL Fetch (requires token) ───

async function fetchWithGraphQL(username: string, token: string): Promise<GitHubProfile> {
  const response = await fetch(GITHUB_GRAPHQL_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify({
      query: USER_QUERY,
      variables: { username },
    }),
    cache: 'no-store',
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Invalid GitHub token. Falling back to REST API.');
    }
    if (response.status === 403) {
      throw new Error('GitHub API rate limit exceeded. Please try again later.');
    }
    throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
  }

  const json: GitHubGraphQLResponse = await response.json();

  if (json.errors) {
    throw new Error(`GraphQL error: ${json.errors.map((e) => e.message).join(', ')}`);
  }

  if (!json.data?.user) {
    throw new Error(`User "${username}" not found on GitHub.`);
  }

  return normalizeProfile(json.data.user);
}

// ─── Main Export ───

export async function fetchGitHubProfile(username: string): Promise<GitHubProfile> {
  const token = process.env.GITHUB_TOKEN;

  // If we have a token, try GraphQL first (richer data)
  if (token) {
    try {
      return await fetchWithGraphQL(username, token);
    } catch (error) {
      // Fall back to REST API
      console.error('GitHub GraphQL Diagnostic:', error instanceof Error ? error.message : error);
      console.warn('GraphQL failed, falling back to REST API');
    }
  }

  // REST API fallback (works without authentication)
  return await fetchWithRest(username);
}
