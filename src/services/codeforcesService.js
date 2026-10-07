// Safe Codeforces API Service with official Codeforces API endpoints
import { API_CONFIG } from '../config/apiConfig';

const CACHE_KEY = 'utkarsh_codeforces_cache_v2';

export async function fetchCodeforcesStats(forceRefresh = false) {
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

    const res = await fetch(API_CONFIG.codeforces.endpoint, {
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      throw new Error(`Codeforces API returned ${res.status}`);
    }

    const json = await res.json();
    if (json.status !== 'OK' || !json.result || json.result.length === 0) {
      throw new Error('Codeforces user not found or inactive');
    }

    const user = json.result[0];

    // Try fetching rating history for the rating journey graph
    let ratingHistory = [];
    try {
      const ratingRes = await fetch(API_CONFIG.codeforces.ratingEndpoint, {
        signal: AbortSignal.timeout(4000),
      });
      if (ratingRes.ok) {
        const ratingJson = await ratingRes.json();
        if (ratingJson.status === 'OK' && Array.isArray(ratingJson.result)) {
          ratingHistory = ratingJson.result.map((r) => ({
            contestId: r.contestId,
            contestName: r.contestName,
            rank: r.rank,
            oldRating: r.oldRating,
            newRating: r.newRating,
            date: new Date(r.ratingUpdateTimeSeconds * 1000).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
          }));
        }
      }
    } catch (histErr) {
      console.warn('Codeforces rating history fetch note:', histErr);
    }

    const stats = {
      handle: user.handle,
      rating: user.rating ?? 'Active Contestant',
      maxRating: user.maxRating ?? 'Active Contestant',
      rank: user.rank ?? 'Contestant',
      maxRank: user.maxRank ?? 'Contestant',
      contribution: user.contribution ?? 0,
      friendOfCount: user.friendOfCount ?? 0,
      ratingHistory,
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
