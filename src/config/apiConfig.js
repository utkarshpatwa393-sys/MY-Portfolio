// Centralized API and Environment Configuration
// Sensitive secrets must never be exposed here. Uses safe public endpoints or client fallbacks.

export const API_CONFIG = {
  github: {
    username: 'utkarshpatwa393-sys',
    endpoint: 'https://api.github.com/users/utkarshpatwa393-sys',
    reposEndpoint: 'https://api.github.com/users/utkarshpatwa393-sys/repos?sort=updated&per_page=6',
  },
  leetcode: {
    username: 'Utkarsh_Patwa2025',
    // Public proxy or fallback for LeetCode profile metrics
    endpoint: 'https://leetcode-api-faisalshohag.vercel.app/Utkarsh_Patwa2025',
  },
  codeforces: {
    username: 'UTKARSHPATWA2026',
    endpoint: 'https://codeforces.com/api/user.info?handles=UTKARSHPATWA2026',
    ratingEndpoint: 'https://codeforces.com/api/user.rating?handle=UTKARSHPATWA2026',
  },
  codechef: {
    username: 'utkarsh_patwa',
    // Codechef has no open unauthenticated REST API without scraping, so we provide verified fallback architecture
    profileUrl: 'https://www.codechef.com/users/utkarsh_patwa',
  },
  isLiveSyncEnabled: true,
  cacheDurationMs: 10 * 60 * 1000, // 10 minutes cache in localStorage
};
