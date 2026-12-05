export const identity = {
  brand: "6SSB",
  name: "Sabith",
  role: "Full-Stack Developer & Technologist",
  tagline:
    "Building full-stack web systems, exploring AI & security, and crafting interactive digital experiences.",
  locationNote: "Available for remote freelance & technical collaboration",
  statusLabel: "Open to Projects",
  email: "iam6ssb@gmail.com",
  githubUrl: "https://github.com/6SSB",
  instagramUrl: "https://www.instagram.com/6ssb_sabith/",
  gunsLolUrl: "https://guns.lol/6ssb",
  discordHandle: "6ssb_sabith",
  discordUrl: "https://discord.com/users/",
};

export const navSections = [
  { id: "home", index: "01", label: "Home", icon: "Home" },
  { id: "skills", index: "02", label: "My Skills", icon: "Cpu" },
  { id: "works", index: "03", label: "My Works", icon: "Layers" },
  { id: "opinions", index: "04", label: "My Opinions", icon: "FileText" },
  { id: "support", index: "05", label: "Support Me", icon: "HeartHandshake" },
  { id: "contact", index: "06", label: "Contact Me", icon: "Mail" },
];

export const interestPillars = [
  {
    id: "fullstack",
    title: "Full-Stack Web",
    detail:
      "Designing responsive React interfaces backed by structured Python & Django APIs.",
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    detail:
      "Experimenting with practical AI tooling, Model Context Protocol servers, and ML concepts.",
  },
  {
    id: "backend",
    title: "Backend & Servers",
    detail:
      "Learning reliable API architecture, PostgreSQL data modelling, and cloud deployment.",
  },
  {
    id: "security",
    title: "Cyber & Web Security",
    detail:
      "Building with input validation, safe auth flows, and security awareness from day one.",
  },
  {
    id: "community",
    title: "Community Tech",
    detail:
      "Creating tools, hubs, and web experiences that bring online communities together.",
  },
  {
    id: "gaming",
    title: "Gaming & Game Dev",
    detail:
      "Drawing inspiration from game systems, interactive feedback, and real-time mechanics.",
  },
];

export const skillCategories = [
  {
    id: "languages",
    title: "Programming Languages",
    icon: "Code2",
    summary: "Core languages I write and problem-solve with regularly.",
    items: [
      { name: "JavaScript (ES6+)", level: "Core Stack" },
      { name: "Python", level: "Core Stack" },
      { name: "HTML5", level: "Core Stack" },
      { name: "CSS3", level: "Core Stack" },
      { name: "SQL", level: "Working With" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    icon: "Layout",
    summary: "Interactive, responsive UI architecture and motion design.",
    items: [
      { name: "React.js (JSX)", level: "Core Stack" },
      { name: "Vite", level: "Core Stack" },
      { name: "Framer Motion", level: "Building With" },
      { name: "Lucide React", level: "Core Stack" },
      { name: "Responsive CSS & Glass UI", level: "Core Stack" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    icon: "Server",
    summary: "API design, server-side logic, and application management.",
    items: [
      { name: "Django", level: "Building With" },
      { name: "Django REST Framework", level: "Building With" },
      { name: "REST API Architecture", level: "Building With" },
      { name: "Server Management Basics", level: "Exploring" },
      { name: "Web Security Fundamentals", level: "Exploring" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    icon: "Database",
    summary: "Relational schema design and cloud database hosting.",
    items: [
      { name: "PostgreSQL", level: "Building With" },
      { name: "Neon PostgreSQL", level: "Cloud Hosting" },
      { name: "Relational Data Modelling", level: "Building With" },
    ],
  },
  {
    id: "ai",
    title: "AI & Machine Learning",
    icon: "BrainCircuit",
    summary: "Connecting software systems with modern AI capabilities.",
    items: [
      { name: "Model Context Protocol (MCP)", level: "Experimenting" },
      { name: "AI & ML Concepts", level: "Learning" },
      { name: "LLM Tool Integration", level: "Experimenting" },
    ],
  },
  {
    id: "tools",
    title: "Developer Tools & Deployment",
    icon: "Wrench",
    summary: "Workflow, version control, and production hosting tools.",
    items: [
      { name: "Visual Studio Code", level: "Daily Driver" },
      { name: "Git & GitHub", level: "Daily Driver" },
      { name: "npm", level: "Daily Driver" },
      { name: "Vercel (Frontend)", level: "Deployment" },
      { name: "Render (Backend)", level: "Deployment" },
    ],
  },
];

export const projects = [
  {
    id: "redline-automotive",
    number: "01",
    name: "Redline Automotive",
    category: "Community Marketplace",
    status: "In Progress",
    description:
      "A gaming-community marketplace concept with seller roles, structured vehicle listings, and an automotive-inspired interface.",
    highlights: [
      "Role-aware marketplace layout built for community trading.",
      "Clean card system and responsive browsing flows.",
    ],
    tech: ["React", "Vite", "CSS3", "UI/UX"],
    liveUrl: null,
    repoUrl: null,
    availabilityNote: "Active UI prototype — repository link coming soon",
  },
  {
    id: "mini-rpg",
    number: "02",
    name: "Mini RPG",
    category: "Full-Stack Learning Project",
    status: "In Progress",
    description:
      "A game-inspired web project exploring how a reactive React interface communicates with a Python, Django REST Framework, and PostgreSQL backend.",
    highlights: [
      "Turn-based mechanics and character state modeling.",
      "Frontend-to-API integration practice with persistent storage.",
    ],
    tech: ["React", "Django", "DRF", "PostgreSQL"],
    liveUrl: null,
    repoUrl: null,
    availabilityNote: "In progress — API & UI iteration",
  },
  {
    id: "maplemc",
    number: "03",
    name: "MapleMC",
    category: "Minecraft Server Project",
    status: "Offline",
    description:
      "A dedicated project built for a Minecraft multiplayer server—focused on server identity, community structure, and player experience.",
    highlights: [
      "Server branding, community hub, and player-focused setup.",
      "Hands-on experience with game server management.",
    ],
    tech: ["Minecraft Server", "Server Management", "Community"],
    liveUrl: null,
    repoUrl: null,
    availabilityNote: "Currently offline",
  },
  {
    id: "online-spamming-chat",
    number: "04",
    name: "Online Spamming Chat",
    category: "Real-Time Chat Experiment",
    status: "In Progress",
    description:
      "An experimental online chat web project exploring rapid real-time message streams, room responsiveness, and rate-handling behavior.",
    highlights: [
      "Live message feed UI and high-throughput chat flow testing.",
      "Exploring message throttling, validation, and real-time updates.",
    ],
    tech: ["React", "JavaScript", "Real-Time UI", "Backend"],
    liveUrl: null,
    repoUrl: null,
    availabilityNote: "Currently in progress",
  },
  {
    id: "first-mcp-server",
    number: "05",
    name: "First MCP Server",
    category: "AI Tooling Experiment",
    status: "Experiment",
    description:
      "An exploration of the Model Context Protocol in Python to understand how structured tools connect AI assistants with application capabilities.",
    highlights: [
      "Custom tool definitions and schema experimentation.",
      "Hands-on study of safe AI-to-software bridges.",
    ],
    tech: ["Python", "MCP", "AI Tooling"],
    liveUrl: null,
    repoUrl: null,
    availabilityNote: "Local research & tooling experiment",
  },
  {
    id: "6ssb-portfolio",
    number: "06",
    name: "6SSB Portfolio",
    category: "Personal Identity & Frontend",
    status: "Active",
    description:
      "This portfolio experience — engineered in React and Vite with a custom blue-glass expandable sidebar, pointer-reactive 3D logo, and Framer Motion choreography.",
    highlights: [
      "Modular component architecture with custom CSS design tokens.",
      "Zero external UI frameworks; tailored dark glassmorphism and motion.",
    ],
    tech: ["React", "Vite", "Framer Motion", "Lucide React"],
    liveUrl: "#home",
    repoUrl: "https://github.com/6SSB",
    availabilityNote: "Live interactive portfolio",
  },
];

export const alanWalkerTracks = [
  {
    id: "faded",
    title: "Faded",
    artist: "Alan Walker",
    youtubeId: "60ItHLz5WEA",
    spotifyUrl: "https://open.spotify.com/track/7gHsobMqlqZbdh8pA1nI9A",
  },
  {
    id: "on-my-way",
    title: "On My Way",
    artist: "Alan Walker, Sabrina Carpenter & Farruko",
    youtubeId: "dhYOPzcsbGM",
    spotifyUrl: "https://open.spotify.com/track/4n7jnSxVLd8QioibtTDBDq",
  },
  {
    id: "alone",
    title: "Alone",
    artist: "Alan Walker",
    youtubeId: "1-xGerv5FOk",
    spotifyUrl: "https://open.spotify.com/track/0hVqT9vQk0b05T4T683L7x",
  },
];

export const opinions = [
  {
    id: "build-to-learn",
    date: "Engineering",
    readTime: "3 min read",
    title: "Why Building Real Systems Beats Endless Tutorials",
    excerpt:
      "Tutorials give you syntax, but building an actual product—even a small one—forces you to solve state, layout, edge cases, and architecture.",
    paragraphs: [
      "Early on, it is tempting to watch hours of walkthroughs and feel productive. The moment you close the video and open an empty Vite project, reality sets in: real engineering happens when nothing tells you what the next line should be.",
      "That is why I lean into projects like Mini RPG and Redline Automotive. When a layout breaks on mobile or an API contract feels awkward, you learn far more fixing one genuine bottleneck than copying ten perfect examples.",
      "Every project does not need to be massive. It just needs to be yours—complete with decisions you had to reason through yourself.",
    ],
    tags: ["Learning", "Full-Stack", "Craft"],
  },
  {
    id: "ai-fundamentals",
    date: "AI & Future",
    readTime: "4 min read",
    title: "AI Is an Amplifier, Not a Replacement for Fundamentals",
    excerpt:
      "Modern AI tools accelerate boilerplate and exploration, yet understanding systems, data models, and security remains the real differentiator.",
    paragraphs: [
      "Experimenting with AI tooling and the Model Context Protocol made one thing very clear to me: AI is extraordinarily good at connecting patterns, and noticeably weak when requirements are ambiguous or architecture is sloppy.",
      "If you understand how React renders, how Django serializes requests, and why PostgreSQL constraints matter, AI makes you significantly faster. Without those foundations, you only generate bugs faster.",
      "The future belongs to developers who treat AI as a sharp instrument inside a well-understood engineering workflow.",
    ],
    tags: ["AI / ML", "MCP", "Fundamentals"],
  },
  {
    id: "security-day-one",
    date: "Security",
    readTime: "3 min read",
    title: "Thinking About Web Security From the First Line",
    excerpt:
      "Security is not a final checklist before deployment; it starts with validation, least privilege, and honest backend boundaries.",
    paragraphs: [
      "One habit I intentionally practice is separating what lives safely in the browser from what belongs on a server. A frontend portfolio should never pretend to validate secrets or fake server persistence.",
      "As I move toward connecting Django REST Framework and Neon PostgreSQL backends, security habits—strict input validation, safe CORS policies, environment isolation, and clean error handling—belong in the foundation, not patched on later.",
      "Good software feels effortless on the surface because the boundaries underneath are disciplined.",
    ],
    tags: ["Web Security", "Backend", "Architecture"],
  },
  {
    id: "gaming-and-ui",
    date: "Interactive Design",
    readTime: "3 min read",
    title: "What Gaming Teaches About Responsive Interfaces",
    excerpt:
      "Games obsess over feedback, clarity under motion, and atmosphere—lessons that elevate modern web interfaces beyond static pages.",
    paragraphs: [
      "Great games communicate state instantly: a subtle cursor response, clear contrast, crisp audio-visual feedback, and zero confusion about where you are in the world.",
      "Bringing that mindset to web interfaces means using motion purposefully rather than decorating every box. A sidebar that shifts smoothly, a 3D emblem that responds to your pointer, and a fast loader set a mood before a visitor reads a single paragraph.",
      "Community tech and game-inspired projects keep me focused on how software actually feels to use.",
    ],
    tags: ["Gaming", "Motion", "Community"],
  },
];

export const supportTracks = [
  {
    id: "freelance",
    title: "Freelance Web Development",
    badge: "Available",
    description:
      "Need a fast, custom-designed website, landing page, or interactive React frontend? I build clean, responsive interfaces tailored to your brand.",
    deliverables: [
      "Custom React + Vite responsive builds",
      "Modern dark UI, motion, and visual polish",
      "Clean code ready for Vercel deployment",
    ],
    ctaLabel: "Discuss a Website",
    topicValue: "Freelance Web Project",
  },
  {
    id: "fullstack-collab",
    title: "Paid Development & APIs",
    badge: "Open",
    description:
      "Looking for help building a full-stack application with React on the frontend and Python / Django REST Framework + PostgreSQL on the backend.",
    deliverables: [
      "Structured REST APIs & database schemas",
      "Frontend integration & form validation",
      "Transparent milestones & honest scope",
    ],
    ctaLabel: "Start a Project Brief",
    topicValue: "Full-Stack / API Work",
  },
  {
    id: "community",
    title: "Support Community Tech",
    badge: "Community",
    description:
      "I enjoy contributing to gaming communities, experimental AI tools, and open learning builds. Collaborators, feedback, and project sponsorships are always welcome.",
    deliverables: [
      "Community tools & gaming web concepts",
      "Co-building experiments & open feedback",
      "Direct sponsorship or resource support",
    ],
    ctaLabel: "Support or Collaborate",
    topicValue: "Community Support / Collab",
  },
];

export const collaborationSteps = [
  {
    step: "01",
    title: "Share Your Idea",
    detail: "Send a brief overview of what you need, your timeline, and goals.",
  },
  {
    step: "02",
    title: "Clear Scope",
    detail: "We align honestly on stack, features, deliverables, and pricing.",
  },
  {
    step: "03",
    title: "Build & Iterate",
    detail: "Iterative previews so you see real progress before final handoff.",
  },
];
