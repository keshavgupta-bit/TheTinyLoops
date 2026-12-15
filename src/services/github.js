const API_BASE = typeof __GITHUB_API_BASE__ === 'string'
  ? __GITHUB_API_BASE__
  : 'https://api.github.com';

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: { Accept: 'application/vnd.github+json' }
  });
  if (!response.ok) {
    if (response.status === 404) throw new Error('That GitHub username was not found.');
    if (response.status === 403) throw new Error('GitHub API rate limit reached. Please try again later.');
    throw new Error(`GitHub request failed (${response.status}). Please retry.`);
  }
  return response.json();
}

export async function fetchGitHubProfile(username) {
  const normalizedUsername = username.trim();
  if (!normalizedUsername) throw new Error('Enter a GitHub username to search.');

  const [profile, repositories] = await Promise.all([
    fetchJson(`${API_BASE}/users/${encodeURIComponent(normalizedUsername)}`),
    fetchJson(`${API_BASE}/users/${encodeURIComponent(normalizedUsername)}/repos?sort=updated&per_page=5`)
  ]);
  if (!profile || typeof profile.login !== 'string' || typeof profile.avatar_url !== 'string'
    || !Number.isInteger(profile.public_repos) || !Number.isInteger(profile.followers)
    || !Number.isInteger(profile.following) || !Array.isArray(repositories)
    || !repositories.every((repository) => repository
      && Number.isInteger(repository.id)
      && typeof repository.name === 'string'
      && typeof repository.html_url === 'string'
      && Number.isInteger(repository.stargazers_count))) {
    throw new Error('GitHub returned an unexpected profile response. Please retry.');
  }
  return { profile, repositories };
}
