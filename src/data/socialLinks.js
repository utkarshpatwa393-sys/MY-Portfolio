// Centralized Social & Coding Profile Links
// Easy to update and referenced throughout the application

export const socialLinks = [
  {
    id: "github",
    name: "GitHub",
    username: "utkarshpatwa393-sys",
    url: "https://github.com/utkarshpatwa393-sys",
    icon: "github",
    category: "Development",
    description: "Open source repositories, project codebases, and development history.",
    color: "#e50914",
    status: "Active Repo Sync",
    isPrimary: true,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    username: "utkarsh-patwa-7b6b84381",
    url: "https://www.linkedin.com/in/utkarsh-patwa-7b6b84381/",
    icon: "linkedin",
    category: "Professional",
    description: "Professional network, academic journey updates, and career connections.",
    color: "#0a66c2",
    status: "Connected",
    isPrimary: true,
  },
  {
    id: "leetcode",
    name: "LeetCode",
    username: "Utkarsh_Patwa2025",
    url: "https://leetcode.com/u/Utkarsh_Patwa2025/",
    icon: "leetcode",
    category: "Competitive Programming",
    description: "Algorithmic challenges, Data Structures, and problem solving practice.",
    color: "#ffa116",
    status: "Active Arena",
    isPrimary: true,
  },
  {
    id: "codechef",
    name: "CodeChef",
    username: "utkarsh_patwa",
    url: "https://www.codechef.com/users/utkarsh_patwa",
    icon: "codechef",
    category: "Competitive Programming",
    description: "Contest participation, rating battles, and algorithm benchmarks.",
    color: "#5b4638",
    status: "Active Arena",
    isPrimary: true,
  },
  {
    id: "codeforces",
    name: "Codeforces",
    username: "UTKARSHPATWA2026",
    url: "https://codeforces.com/profile/UTKARSHPATWA2026",
    icon: "codeforces",
    category: "Competitive Programming",
    description: "Fast-paced competitive contests, rating history, and contest ladder.",
    color: "#1f8acb",
    status: "Active Arena",
    isPrimary: true,
  },
  {
    id: "instagram",
    name: "Instagram",
    username: "", // Placeholder - easily replaceable
    url: "", // Placeholder: Add your Instagram URL here
    icon: "instagram",
    category: "Social",
    description: "Personal and creative updates behind the screen.",
    color: "#e1306c",
    status: "Configurable Slot",
    isPrimary: false,
  },
];

export const getSocialLink = (id) => socialLinks.find((item) => item.id === id);
