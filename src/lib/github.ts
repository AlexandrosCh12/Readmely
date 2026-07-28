import { GitHubError } from '../types';

export type RepoRef = { owner: string; repo: string };

/**
 * Accepts github.com/owner/repo with/without protocol, .git, and trailing paths.
 */
export function parseGitHubUrl(input: string): RepoRef | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  const pattern =
    /^(?:https?:\/\/)?(?:www\.)?github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+?)(?:\.git)?(?:\/.*)?$/i;

  // Also accept bare owner/repo
  const bare = /^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+?)(?:\.git)?$/;

  let match = trimmed.match(pattern);
  if (!match) {
    match = trimmed.match(bare);
  }
  if (!match) return null;

  const owner = match[1];
  const repo = match[2].replace(/\.git$/i, '');
  if (!owner || !repo) return null;
  return { owner, repo };
}

export async function fetchReadme(owner: string, repo: string): Promise<string> {
  let response: Response;
  try {
    response = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/readme`,
      {
        headers: {
          Accept: 'application/vnd.github.raw',
        },
      },
    );
  } catch {
    throw new GitHubError('generic', 'Something went wrong, try again.');
  }

  if (response.status === 200) {
    return response.text();
  }

  if (response.status === 404) {
    throw new GitHubError('not_found', "Couldn't find a README for that repo.");
  }

  if (response.status === 403) {
    const remaining = response.headers.get('X-RateLimit-Remaining');
    if (remaining === '0') {
      throw new GitHubError('rate_limit', 'Rate limit reached, try again in a bit.');
    }
  }

  throw new GitHubError('generic', 'Something went wrong, try again.');
}
