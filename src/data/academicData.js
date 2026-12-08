// Centralized Academic Records & Performance Data
// Exact, un-fabricated data points for charts and timeline

export const academicData = {
  achievements: [
    {
      title: "B.Tech Computer Science & Engineering (AI/ML)",
      score: "Undergrad",
      unit: "",
      year: "2023 - 2027",
      status: "Active",
      type: "undergrad",
      detail: "Pursuing specialized degree at Mirai School of Technology & AKTU.",
    },
    {
      title: "Production Software Platforms",
      score: 5,
      unit: "+",
      year: "2024 - 2026",
      status: "Deployed",
      type: "systems",
      detail: "Architected high-throughput real-time video buffer pipelines (RAAHI) and modern full-stack platforms.",
    },
    {
      title: "Big Tech Open Source Arsenal",
      score: 20,
      unit: "PRs",
      year: "2024 - 2026",
      status: "Merged",
      type: "open-source",
      detail: "20 merged pull requests across Meta, Apple, Microsoft, Adobe, AWS, NVIDIA, Google, PostHog & Mattermost.",
    },
    {
      title: "Algorithmic Problem Solving",
      score: 250,
      unit: "+",
      year: "2024 - 2026",
      status: "Active",
      type: "dsa",
      detail: "Over 250 problems solved across LeetCode, Codeforces and competitive coding arenas.",
    },
  ],

  // Coursework and engineering domain distribution
  domainProficiency: [
    { domain: "DSA & C++", theory: 92, implementation: 96 },
    { domain: "Full-Stack Web", theory: 88, implementation: 95 },
    { domain: "AI / ML Core", theory: 85, implementation: 88 },
    { domain: "System Design", theory: 84, implementation: 89 },
    { domain: "Databases & SQL", theory: 86, implementation: 91 },
  ],

  // Detailed Journey Milestones
  timelineEvents: [
    {
      id: "production-apps",
      stage: "STAGE 01",
      title: "Full-Stack & Intelligent Systems",
      subtitle: "Production Engineering",
      score: "5+ Live Systems",
      category: "Engineering",
      icon: "cpu",
      description: "Engineered scalable real-time systems including RAAHI 30 FPS video buffer and e-commerce platforms.",
      highlight: "5+ Deployed Platforms",
      accent: "fire",
    },
    {
      id: "btech-mirai",
      stage: "STAGE 02",
      title: "B.Tech CSE (AI/ML) Inception",
      subtitle: "Mirai School of Technology & AKTU",
      score: "Undergrad",
      category: "Higher Education",
      icon: "cpu",
      description: "Immersed into Computer Science, C, C++, Data Structures, and modern Web technologies.",
      highlight: "Undergrad (2023 - 2027)",
      accent: "purple",
    },
    {
      id: "open-source-bigtech",
      stage: "STAGE 03",
      title: "Big Tech Open Source Engineering",
      subtitle: "Meta, Apple, Microsoft, Adobe, AWS, NVIDIA, Google, PostHog, Mattermost",
      score: "20 Merged PRs",
      category: "Global Engineering",
      icon: "award",
      description: "Upstream contributions to core developer tooling, TypeScript schema engines, AI observability, and build systems.",
      highlight: "20 Merged Pull Requests",
      accent: "cyan",
    },
  ],
};
