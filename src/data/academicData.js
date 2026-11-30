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
      title: "JEE Main",
      score: 90.0,
      unit: "%",
      year: "National Entrance",
      status: "Qualified",
      type: "national",
      detail: "Scored 90th percentile in the premier national engineering competitive exam.",
    },
    {
      title: "Big Tech Open Source Arsenal",
      score: 17,
      unit: "PRs",
      year: "2024 - 2026",
      status: "Merged",
      type: "open-source",
      detail: "17 merged pull requests across Meta, Apple, Adobe, AWS, NVIDIA, Microsoft & Google.",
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
      id: "jee-main",
      stage: "STAGE 01",
      title: "JEE Main Examination",
      subtitle: "National Competitive Benchmark",
      score: "90 Percentile",
      category: "Competitive",
      icon: "target",
      description: "Secured 90th percentile across India in one of the most competitive STEM tests.",
      highlight: "90% Percentile",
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
      subtitle: "Meta, Apple, Adobe, AWS, NVIDIA, Google",
      score: "17 Merged PRs",
      category: "Global Engineering",
      icon: "award",
      description: "Upstream contributions to core developer tooling, runtime engines, and build systems.",
      highlight: "17 Merged Pull Requests",
      accent: "cyan",
    },
  ],
};
