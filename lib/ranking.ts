import type { Repository } from './types';

interface ProjectScore {
  repo: Repository;
  score: number;
}

/**
 * Ranks repositories by a weighted scoring algorithm:
 * - Star score: stars × 2
 * - Fork score: forks × 3
 * - Recency score: max(0, 30 - daysSinceLastPush)
 * - Description bonus: +5 if repo has description
 * - Topic bonus: +2 per topic tag (max 10)
 */
export function rankProjects(repos: Repository[], topN: number = 6): Repository[] {
  const now = Date.now();

  const scored: ProjectScore[] = repos
    .filter((r) => !r.isArchived && !r.isFork)
    .map((repo) => {
      const daysSincePush = Math.floor(
        (now - new Date(repo.pushedAt).getTime()) / (1000 * 60 * 60 * 24)
      );

      const starScore = repo.stargazerCount * 2;
      const forkScore = repo.forkCount * 3;
      const recencyScore = Math.max(0, 30 - daysSincePush);
      const descriptionBonus = repo.description ? 5 : 0;
      const topicBonus = Math.min(repo.topics.length * 2, 10);

      const score = starScore + forkScore + recencyScore + descriptionBonus + topicBonus;

      return { repo: { ...repo, score }, score };
    });

  scored.sort((a, b) => b.score - a.score);

  return scored.slice(0, topN).map((s) => s.repo);
}
