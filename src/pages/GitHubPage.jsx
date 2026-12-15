import { useRef, useState } from 'react';
import { fetchGitHubProfile } from '../services/github';

export default function GitHubPage() {
  const [username, setUsername] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const requestId = useRef(0);

  const search = async (event) => {
    if (event) event.preventDefault();
    const currentRequest = ++requestId.current;
    setLoading(true);
    setError('');
    try {
      const profile = await fetchGitHubProfile(username);
      if (requestId.current === currentRequest) setResult(profile);
    } catch (requestError) {
      if (requestId.current === currentRequest) {
        setResult(null);
        setError(requestError instanceof Error ? requestError.message : 'Unable to load GitHub profile. Please retry.');
      }
    } finally {
      if (requestId.current === currentRequest) setLoading(false);
    }
  };

  return (
    <main className="content-page github-page">
      <h1>GitHub Profile Viewer</h1>
      <p>Look up a public GitHub profile and its recently updated repositories.</p>
      <form className="github-search" onSubmit={search}>
        <label htmlFor="github-username">GitHub username</label>
        <div>
          <input id="github-username" value={username} onChange={(event) => setUsername(event.target.value)} placeholder="e.g. octocat" autoComplete="off" />
          <button type="submit" className="submit-btn" disabled={loading}>{loading ? 'Searching...' : 'Search'}</button>
        </div>
      </form>
      {loading && <p className="loading-state" role="status">Loading GitHub profile...</p>}
      {error && (
        <div className="error-state" role="alert">
          <p>{error}</p>
          <button type="button" className="retry-btn" onClick={() => search(null)} disabled={loading}>Retry</button>
        </div>
      )}
      {result && (
        <section className="github-result" aria-label={`${result.profile.login} GitHub profile`}>
          <div className="github-profile">
            <img src={result.profile.avatar_url} alt={`${result.profile.login} avatar`} />
            <div>
              <h2>{result.profile.name || result.profile.login}</h2>
              <a href={result.profile.html_url} target="_blank" rel="noreferrer">@{result.profile.login}</a>
              {result.profile.bio && <p>{result.profile.bio}</p>}
              <div className="github-stats">
                <span><strong>{result.profile.public_repos}</strong> repositories</span>
                <span><strong>{result.profile.followers}</strong> followers</span>
                <span><strong>{result.profile.following}</strong> following</span>
              </div>
            </div>
          </div>
          <h2>Recent repositories</h2>
          {result.repositories.length ? (
            <ul className="repository-list">
              {result.repositories.map((repo) => (
                <li key={repo.id}>
                  <a href={repo.html_url} target="_blank" rel="noreferrer">{repo.name}</a>
                  {repo.description && <p>{repo.description}</p>}
                  <span>{repo.language || 'Language not specified'} · {repo.stargazers_count} stars</span>
                </li>
              ))}
            </ul>
          ) : <p className="empty-state">This profile has no public repositories yet.</p>}
        </section>
      )}
    </main>
  );
}
