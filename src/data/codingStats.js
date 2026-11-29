// Centralized Coding Stats, Character Avatars & Battleboard Configuration
// Verified accounts only. No fabricated statistics.

import githubAvatar from '../assets/avatars/github_avatar.jpg';
import leetcodeAvatar from '../assets/avatars/leetcode_avatar.jpg';
import codechefAvatar from '../assets/avatars/codechef_avatar.jpg';
import codeforcesAvatar from '../assets/avatars/codeforces_avatar.jpg';

export const codingPlatformsConfig = [
  {
    id: "github",
    name: "GitHub",
    username: "utkarshpatwa393-sys",
    url: "https://github.com/utkarshpatwa393-sys",
    category: "Open Source & Systems",
    roleTitle: "Cybernetic Architect",
    avatar: githubAvatar,
    statusBadge: "Active Repos",
    themeColor: "#7C3AED",
    accentGlow: "rgba(124, 58, 237, 0.45)",
    ratingLabel: "PUBLIC REPOSITORIES",
    fallbackRating: "Verified Profile",
    metrics: [
      { key: "repos", label: "Repositories", value: "Verified on Profile" },
      { key: "contributions", label: "Contributions", value: "Active Development" },
      { key: "languages", label: "Primary Languages", value: "C++, JS, Python, HTML/CSS" },
    ],
    verified: true,
  },
  {
    id: "leetcode",
    name: "LeetCode",
    username: "Utkarsh_Patwa2025",
    url: "https://leetcode.com/u/Utkarsh_Patwa2025/",
    category: "Data Structures & Algorithms",
    roleTitle: "Algorithmic Warrior",
    avatar: leetcodeAvatar,
    statusBadge: "Problem Solver",
    themeColor: "#ffa116",
    accentGlow: "rgba(255, 161, 22, 0.4)",
    ratingLabel: "CONTEST RATING",
    fallbackRating: "Contest Ready",
    metrics: [
      { key: "solved", label: "Problems Solved", value: "Active Solving" },
      { key: "focus", label: "Focus Domains", value: "Arrays, Strings, Trees, DP" },
      { key: "language", label: "Preferred Language", value: "C++ / Python" },
    ],
    verified: true,
  },
  {
    id: "codechef",
    name: "CodeChef",
    username: "utkarsh_patwa",
    url: "https://www.codechef.com/users/utkarsh_patwa",
    category: "Competitive Programming",
    roleTitle: "Arena Gladiator",
    avatar: codechefAvatar,
    statusBadge: "Contest Battler",
    themeColor: "#06B6D4",
    accentGlow: "rgba(6, 182, 212, 0.4)",
    ratingLabel: "RATING & STARS",
    fallbackRating: "Rated Account",
    metrics: [
      { key: "division", label: "Contest Division", value: "Div 4 / Active" },
      { key: "contests", label: "Contest Battles", value: "Active Contests" },
      { key: "status", label: "Profile Status", value: "Verified on CodeChef" },
    ],
    verified: true,
  },
  {
    id: "codeforces",
    name: "Codeforces",
    username: "UTKARSHPATWA2026",
    url: "https://codeforces.com/profile/UTKARSHPATWA2026",
    category: "Speed & Algorithm Battles",
    roleTitle: "Grandmaster Strategist",
    avatar: codeforcesAvatar,
    statusBadge: "Rated Arena",
    themeColor: "#8B5CF6",
    accentGlow: "rgba(139, 92, 246, 0.4)",
    ratingLabel: "CURRENT RATING",
    fallbackRating: "Contest Registrant",
    metrics: [
      { key: "handle", label: "Handle", value: "UTKARSHPATWA2026" },
      { key: "rank", label: "Rank Tier", value: "Contest Participant" },
      { key: "arena", label: "Contest Rounds", value: "Div 2 / Div 3" },
    ],
    verified: true,
  },
];

// The Battleboard Comparison Data Matrix (Strictly factual)
export const battleboardData = [
  {
    platform: "GitHub",
    handle: "utkarshpatwa393-sys",
    domain: "Open Source & Projects",
    primarySkill: "Full-Stack & Systems",
    activityTier: "Active Codebase",
    ratingTier: "Public Repositories",
    status: "Verified",
    color: "#7C3AED",
  },
  {
    platform: "LeetCode",
    handle: "Utkarsh_Patwa2025",
    domain: "Data Structures & Algorithms",
    primarySkill: "Arrays, Trees, Graphs, DP",
    activityTier: "Daily Problem Solving",
    ratingTier: "Contest Ready",
    status: "Verified",
    color: "#ffa116",
  },
  {
    platform: "CodeChef",
    handle: "utkarsh_patwa",
    domain: "Competitive Programming",
    primarySkill: "Speed & Implementation",
    activityTier: "Rated Contests",
    ratingTier: "Active Battler",
    status: "Verified",
    color: "#06B6D4",
  },
  {
    platform: "Codeforces",
    handle: "UTKARSHPATWA2026",
    domain: "Algorithmic Contests",
    primarySkill: "Math, Logic & Optimization",
    activityTier: "Round Participant",
    ratingTier: "Rated Arena",
    status: "Verified",
    color: "#8B5CF6",
  },
];

// Developer Activity Heatmap sample distribution
export const demoHeatmapWeeks = Array.from({ length: 24 }, (_, weekIdx) => {
  return Array.from({ length: 7 }, (_, dayIdx) => {
    const pseudoRandom = (Math.sin(weekIdx * 7 + dayIdx * 3) + 1) / 2;
    const count = pseudoRandom > 0.4 ? Math.floor(pseudoRandom * 5) : 0;
    return {
      date: `2026-W${weekIdx + 1}-D${dayIdx + 1}`,
      count,
      level: count === 0 ? 0 : count <= 2 ? 1 : count <= 4 ? 2 : 3,
    };
  });
});
