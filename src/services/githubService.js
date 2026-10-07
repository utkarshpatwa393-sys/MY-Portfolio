// Safe GitHub API service with caching and graceful offline fallback
import { API_CONFIG } from '../config/apiConfig';

const CACHE_KEY = 'utkarsh_github_cache_v2';

export async function fetchGitHubStats(forceRefresh = false) {
  try {
    if (!forceRefresh) {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const { timestamp, data } = JSON.parse(cached);
        if (Date.now() - timestamp < API_CONFIG.cacheDurationMs) {
          return { success: true, data, source: 'cache' };
        }
      }
    }

    const res = await fetch(API_CONFIG.github.endpoint, {
      headers: {
        Accept: 'application/vnd.github.v3+json',
      },
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      throw new Error(`GitHub API returned status ${res.status}`);
    }

    const profile = await res.json();

    const reposRes = await fetch(API_CONFIG.github.reposEndpoint, {
      signal: AbortSignal.timeout(5000),
    });
    const repos = reposRes.ok ? await reposRes.json() : [];

    // Calculate total stars
    let totalStars = 0;
    const languagesSet = new Set(['C++', 'JavaScript', 'Python', 'HTML/CSS']);
    if (Array.isArray(repos)) {
      repos.forEach(r => {
        totalStars += (r.stargazers_count || 0);
        if (r.language) languagesSet.add(r.language);
      });
    }

    const stats = {
      publicRepos: profile.public_repos ?? 0,
      followers: profile.followers ?? 0,
      following: profile.following ?? 0,
      totalStars,
      languages: Array.from(languagesSet).slice(0, 5).join(', '),
      createdAt: profile.created_at,
      avatarUrl: profile.avatar_url,
      bio: profile.bio,
      topRepos: Array.isArray(repos) ? repos.slice(0, 4).map(r => ({
        name: r.name,
        description: r.description,
        stars: r.stargazers_count,
        forks: r.forks_count,
        language: r.language,
        url: r.html_url,
      })) : [],
      lastUpdated: new Date().toISOString(),
    };

    localStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), data: stats }));
    return { success: true, data: stats, source: 'live' };
  } catch (err) {
    return {
      success: false,
      error: err.message,
      statusMessage: "LIVE DATA UNAVAILABLE / SYNC PENDING",
    };
  }
}
