import { fetchGitHubProfile } from '../services/github';

afterEach(() => {
  jest.restoreAllMocks();
});

test('loads and validates the GitHub profile and recent repositories', async () => {
  jest.spyOn(global, 'fetch')
    .mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        login: 'octocat', avatar_url: 'https://example.test/avatar.png', public_repos: 8,
        followers: 10, following: 5, name: 'Octo Cat'
      })
    })
    .mockResolvedValueOnce({
      ok: true,
      json: async () => [{ id: 1, name: 'hello-world', html_url: 'https://github.com/octocat/hello-world', stargazers_count: 2 }]
    });

  const result = await fetchGitHubProfile(' octocat ');
  expect(result.profile.login).toBe('octocat');
  expect(result.repositories[0].name).toBe('hello-world');
  expect(global.fetch).toHaveBeenCalledTimes(2);
});

test('reports a useful not-found error', async () => {
  jest.spyOn(global, 'fetch').mockResolvedValue({ ok: false, status: 404 });
  await expect(fetchGitHubProfile('missing-user')).rejects.toThrow('That GitHub username was not found.');
});
