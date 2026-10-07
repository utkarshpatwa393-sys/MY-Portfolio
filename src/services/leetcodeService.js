// Safe LeetCode API Service with graceful fallback
import { API_CONFIG } from '../config/apiConfig';

const CACHE_KEY = 'utkarsh_leetcode_cache_v2';

export async function fetchLeetCodeStats(forceRefresh = false) {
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

    const res = await fetch(API_CONFIG.leetcode.endpoint, {
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      throw new Error(`LeetCode proxy returned ${res.status}`);
    }

    const json = await res.json();
    if (json.errors || (!json.totalSolved && json.totalSolved !== 0)) {
      throw new Error('No profile data returned');
    }

    const stats = {
      totalSolved: json.totalSolved ?? 0,
      easySolved: json.easySolved ?? 0,
      mediumSolved: json.mediumSolved ?? 0,
      hardSolved: json.hardSolved ?? 0,
      ranking: json.ranking ? `#${json.ranking.toLocaleString()}` : 'Active Arena',
      acceptanceRate: json.acceptanceRate ? `${parseFloat(json.acceptanceRate).toFixed(1)}%` : 'Active',
      contributionPoints: json.contributionPoints ?? 0,
      reputation: json.reputation ?? 0,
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
