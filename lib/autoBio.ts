import type { LanguageStat, Repository } from './types';

interface AutoBioInput {
  name: string;
  languages: LanguageStat[];
  repoCount: number;
  totalStars: number;
  topRepos: Repository[];
}

const ROLE_MAP: Record<string, string[]> = {
  'Full-stack Developer': ['TypeScript', 'JavaScript', 'Python', 'Ruby', 'PHP', 'Java'],
  'Frontend Developer': ['TypeScript', 'JavaScript', 'CSS', 'HTML', 'Vue', 'Svelte'],
  'Backend Engineer': ['Go', 'Rust', 'Java', 'C#', 'Python', 'Ruby', 'PHP', 'Kotlin'],
  'Systems Programmer': ['C', 'C++', 'Rust', 'Assembly'],
  'Data Scientist': ['Python', 'Jupyter Notebook', 'R', 'Julia'],
  'Mobile Developer': ['Swift', 'Kotlin', 'Dart', 'Java', 'Objective-C'],
  'DevOps Engineer': ['Shell', 'HCL', 'Dockerfile', 'Python', 'Go'],
  'Game Developer': ['C#', 'C++', 'GDScript', 'Lua'],
};

function inferRole(languages: LanguageStat[]): string {
  const topLangs = languages.slice(0, 3).map((l) => l.name);

  let bestRole = 'Software Developer';
  let bestMatch = 0;

  for (const [role, langs] of Object.entries(ROLE_MAP)) {
    const matchCount = topLangs.filter((l) => langs.includes(l)).length;
    if (matchCount > bestMatch) {
      bestMatch = matchCount;
      bestRole = role;
    }
  }

  return bestRole;
}

function inferSpecialization(repos: Repository[]): string[] {
  const topicCount = new Map<string, number>();

  repos.forEach((repo) => {
    repo.topics.forEach((topic) => {
      topicCount.set(topic, (topicCount.get(topic) || 0) + 1);
    });
  });

  return Array.from(topicCount.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([topic]) => topic.replace(/-/g, ' '));
}

function getSeniorityPhrase(repoCount: number, totalStars: number): string {
  if (totalStars > 1000 || repoCount > 100) return 'seasoned';
  if (totalStars > 100 || repoCount > 30) return 'experienced';
  if (totalStars > 10 || repoCount > 10) return 'passionate';
  return 'aspiring';
}

export function generateAutoBio(input: AutoBioInput): string {
  const { name, languages, repoCount, totalStars, topRepos } = input;
  const role = inferRole(languages);
  const seniority = getSeniorityPhrase(repoCount, totalStars);
  const specializations = inferSpecialization(topRepos);
  const topLangs = languages.slice(0, 3).map((l) => l.name);

  const firstName = name.split(' ')[0];

  let bio = `${firstName} is a ${seniority} ${role}`;

  if (topLangs.length > 0) {
    bio += ` specializing in ${topLangs.join(', ')}`;
  }

  bio += '.';

  if (specializations.length > 0) {
    bio += ` Focused on ${specializations.join(', ')}.`;
  }

  if (repoCount > 0) {
    bio += ` Maintaining ${repoCount} public repositories`;
    if (totalStars > 0) {
      bio += ` with ${totalStars.toLocaleString()} total stars`;
    }
    bio += '.';
  }

  return bio;
}
