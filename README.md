# UTKARSH PATWA // DIGITAL REALM & COMMAND CENTER
### Official Domain: [utkarshpatwa.online](https://utkarshpatwa.online)

An ultra-premium, dark cinematic interactive developer portfolio, game HUD, and war-room built with **React 19**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Recharts**, and **Web Audio API**.


---

## ⚔️ Visual Theme & Atmosphere
- **Core Aesthetic**: Dark Cinematic Horror / Dark Fantasy / Supernatural Technology Command Center.
- **Color Palette**: Obsidian Black (`#030305`), Deep Charcoal (`#0a070e`), Blood-Red (`#e50914`), Vivid Crimson (`#ff1e27`), Deep Blood Wine (`#8a0303`), Muted Silver.
- **Living Background**: 6-layer procedural canvas rendering dynamic fog drift, floating supernatural embers with mouse collision, cybernetic rune grids, and ambient radial torchlight.
- **Snake Cursor**: Multi-segmented glowing particle snake cursor with velocity inertia and contextual hover reactions (expands on buttons, rings on links, intensifies over cards). Fully toggleable and auto-disabled on touch devices.
- **Procedural Sound Engine**: Web Audio API ambient drone and tactical HUD click/unlock/keystroke sound effects (Default: OFF, toggleable anytime in the navbar).

---

## 🧭 Architecture & Sections

```
src/
├── config/
│   └── apiConfig.js             # Central API endpoints & sync settings
├── data/
│   ├── profile.js               # Name, bio, academic affiliations, RPG radar attributes
│   ├── academicData.js          # SGPA records (AKTU & Mirai), 10th/12th/JEE Main benchmarks
│   ├── skills.js                # Tech arsenal, constellation data, Currently Learning tracker
│   ├── projects.js              # Project showcase, 3D tilt specifications, repository links
│   ├── achievements.js          # Vault records with verified badges and classified slots
│   ├── socialLinks.js           # Exact URLs for GitHub, LinkedIn, LeetCode, CodeChef, Codeforces
│   └── codingStats.js           # Fallback metrics & activity heatmap matrix
├── hooks/
│   ├── useMousePosition.js      # Smooth mouse position & velocity tracking
│   ├── useScrollProgress.js     # Active section detector and scroll progress
│   ├── useReducedMotion.js      # Accessibility prefers-reduced-motion detector
│   ├── useSoundEffects.js       # Synthesized procedural Web Audio system
│   └── useLiveCodingStats.js    # Multi-platform live API synchronizer with safe fallbacks
├── services/
│   ├── githubService.js         # Safe GitHub REST API fetcher with localStorage caching
│   ├── leetcodeService.js       # Safe LeetCode API stats fetcher
│   ├── codeforcesService.js     # Official Codeforces API user info fetcher
│   └── codechefService.js       # CodeChef profile verification architecture
├── components/
│   ├── common/
│   │   ├── BrandIcons.jsx       # Pixel-perfect SVG brand marks (GitHub, LeetCode, etc.)
│   │   ├── CardTilt.jsx         # 3D interactive gyroscope tilt with light glare
│   │   ├── EasterEggModal.jsx   # Secret developer override protocol (type "red" or "matrix")
│   │   ├── LivingBackground.jsx # Multi-layered canvas fog & ember physics engine
│   │   ├── SectionHeading.jsx   # Cinematic HUD section headers
│   │   ├── SnakeCursor.jsx      # Multi-segment glowing snake cursor
│   │   └── SoundControl.jsx     # Audio switch with live animated visualizer bars
│   ├── layout/
│   │   ├── LoadingScreen.jsx    # OS Bootloader ("INITIALIZING UTKARSH OS...")
│   │   ├── Navbar.jsx           # Floating glassmorphic HUD navigation
│   │   └── Footer.jsx           # Live Indian Standard Time (IST) clock & circuit lines
│   └── sections/
│       ├── Hero.jsx             # Heartbeat singularity reveal, blood-red typography
│       ├── AboutProfile.jsx     # Player Profile RPG HUD & Developer Attribute Radar
│       ├── JourneyTimeline.jsx  # Vertical glowing milestone timeline
│       ├── AcademicDashboard.jsx# SGPA progression area charts & board comparison bars
│       ├── SkillsArsenal.jsx    # Interactive constellation & Currently Learning tracker
│       ├── ProjectsForge.jsx    # 3D tilt cards with specification modal preview
│       ├── CodingArena.jsx      # The Arena & Coder's War Room with verified profiles
│       ├── AchievementsVault.jsx# Cryptographically sealed vault with unlock animation
│       ├── CommandCenter.jsx    # Live tactical radar, ECG monitor & interactive CLI
│       └── TransmitMessage.jsx  # Validated encrypted communication array
```

---

## 🛠️ Centralized Data Configuration

To update any personal information, simply edit the corresponding file in `src/data/`:
1. **Bio & Status**: [profile.js](file:///Users/utkarshpatwa/Desktop/PortFolio-PERSONAL/src/data/profile.js)
2. **Social & Arena Links**: [socialLinks.js](file:///Users/utkarshpatwa/Desktop/PortFolio-PERSONAL/src/data/socialLinks.js)
3. **Academic Scores & SGPA**: [academicData.js](file:///Users/utkarshpatwa/Desktop/PortFolio-PERSONAL/src/data/academicData.js)
4. **Skills & Currently Learning**: [skills.js](file:///Users/utkarshpatwa/Desktop/PortFolio-PERSONAL/src/data/skills.js)
5. **Projects**: [projects.js](file:///Users/utkarshpatwa/Desktop/PortFolio-PERSONAL/src/data/projects.js)
6. **Achievements**: [achievements.js](file:///Users/utkarshpatwa/Desktop/PortFolio-PERSONAL/src/data/achievements.js)

---

## ⌨️ Command Center Terminal Directives

In the interactive terminal at Section 09, try typing:
- `help` — List all available CLI directives
- `whoami` — Display operator profile and status
- `skills` — Output full technical arsenal
- `projects` — Inspect forged repositories
- `stats` — Output verified academic & competitive scores
- `contact` — Output communication frequencies
- `matrix` or `red` — Trigger crimson overdrive protocol
- `sudo` — Request developer root clearance
- `clear` — Purge terminal history

---

## 🚀 Running Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build production bundle
npm run build

# Preview production build
npm run preview
```
