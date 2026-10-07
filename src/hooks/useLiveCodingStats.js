import { useState, useEffect, useCallback } from 'react';
import { fetchGitHubStats } from '../services/githubService';
import { fetchLeetCodeStats } from '../services/leetcodeService';
import { fetchCodeforcesStats } from '../services/codeforcesService';
import { fetchCodeChefStats } from '../services/codechefService';

export function useLiveCodingStats() {
  const [stats, setStats] = useState({
    github: { loading: true, data: null, error: null, status: 'SYNCING' },
    leetcode: { loading: true, data: null, error: null, status: 'SYNCING' },
    codeforces: { loading: true, data: null, error: null, status: 'SYNCING' },
    codechef: { loading: false, data: null, error: null, status: 'SYNC PENDING' },
  });

  const [isSyncingAll, setIsSyncAll] = useState(false);
  const [syncStatusText, setSyncStatusText] = useState('SYNC DATA'); // 'SYNC DATA' | 'SYNCING...' | 'DATA UPDATED' | 'SYNC FAILED — TRY AGAIN'
  const [lastSyncTime, setLastSyncTime] = useState(null);

  const loadStats = useCallback(async (forceRefresh = false) => {
    setIsSyncAll(true);
    setSyncStatusText('SYNCING...');

    try {
      const [ghRes, lcRes, cfRes, ccRes] = await Promise.allSettled([
        fetchGitHubStats(forceRefresh),
        fetchLeetCodeStats(forceRefresh),
        fetchCodeforcesStats(forceRefresh),
        fetchCodeChefStats(),
      ]);

      const anySuccess = (
        (ghRes.status === 'fulfilled' && ghRes.value.success) ||
        (lcRes.status === 'fulfilled' && lcRes.value.success) ||
        (cfRes.status === 'fulfilled' && cfRes.value.success)
      );

      setStats({
        github: {
          loading: false,
          data: ghRes.status === 'fulfilled' && ghRes.value.success ? ghRes.value.data : null,
          error: ghRes.status === 'rejected' ? ghRes.reason : null,
          status: ghRes.status === 'fulfilled' && ghRes.value.success ? 'LIVE' : 'LIVE DATA UNAVAILABLE',
        },
        leetcode: {
          loading: false,
          data: lcRes.status === 'fulfilled' && lcRes.value.success ? lcRes.value.data : null,
          error: lcRes.status === 'rejected' ? lcRes.reason : null,
          status: lcRes.status === 'fulfilled' && lcRes.value.success ? 'LIVE' : 'SYNC PENDING',
        },
        codeforces: {
          loading: false,
          data: cfRes.status === 'fulfilled' && cfRes.value.success ? cfRes.value.data : null,
          error: cfRes.status === 'rejected' ? cfRes.reason : null,
          status: cfRes.status === 'fulfilled' && cfRes.value.success ? 'LIVE' : 'SYNC PENDING',
        },
        codechef: {
          loading: false,
          data: ccRes.status === 'fulfilled' && ccRes.value.manualInfo ? ccRes.value.manualInfo : null,
          error: null,
          status: 'SYNC PENDING',
        },
      });

      setLastSyncTime(new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      
      if (anySuccess) {
        setSyncStatusText('DATA UPDATED');
        setTimeout(() => setSyncStatusText('SYNC DATA'), 3000);
      } else {
        setSyncStatusText('SYNC FAILED — TRY AGAIN');
        setTimeout(() => setSyncStatusText('SYNC DATA'), 3500);
      }
    } catch (err) {
      setSyncStatusText('SYNC FAILED — TRY AGAIN');
      setTimeout(() => setSyncStatusText('SYNC DATA'), 3500);
    } finally {
      setIsSyncAll(false);
    }
  }, []);

  useEffect(() => {
    loadStats(false);
  }, [loadStats]);

  const triggerManualSync = () => {
    loadStats(true);
  };

  return {
    stats,
    isSyncingAll,
    syncStatusText,
    lastSyncTime,
    triggerManualSync,
  };
}
