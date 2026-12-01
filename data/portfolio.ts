import type { PortfolioContent } from './types';

/**
 * Typed personal content inventory for Mohd Junaid.
 * Sourced from `docs/Mohd_Junaid_Resume_2026.pdf`, public GitHub repositories
 * (`https://github.com/mohd-junaid-05`), and live deployed applications.
 * Fields without public verification URLs (e.g. credential links, personal photos,
 * and public redacted resume PDF) remain explicitly marked `tbd`.
 */
export const portfolioContent: PortfolioContent = {
  identity: {
    firstName: 'Mohd',
    lastName: 'Junaid',
    fullName: 'Mohd Junaid',
    monogram: 'MJ',
    handle: {
      value: 'MOHD-JUNAID-05',
      status: 'verified',
    },
    eyebrow: {
      value: 'Full-Stack · AI Engineering · Hyderabad',
      status: 'verified',
    },
    lede: {
      value: 'Building full-stack products,',
      status: 'verified',
    },
    ledeEmphasis: 'grounded AI, and dev tools.',
    now: {
      value: 'B.Tech CSE · President, NEXUS Club',
      status: 'verified',
    },
    stackSummary: {
      value: 'Next.js · TypeScript · React · Supabase · Gemini',
      status: 'verified',
    },
    availability: {
      value: 'Open to full-stack & AI internships',
      status: 'verified',
    },
    location: 'Hyderabad, Telangana, India',
  },
  openingTapes: {
    trackA: [
      'Next.js 16',
      'TypeScript',
      'React 19',
      'Node.js',
      'Python',
      'Supabase',
      'Gemini API',
      'Docker',
    ],
    trackB: [
      'Mohd Junaid',
      'Full-Stack Developer',
      'AI Engineering',
      'NEXUS Coding Club',
      'SCET Hyderabad',
    ],
  },
  projects: [
    {
      index: '01',
      slug: 'repnex',
      name: 'Repnex',
      featured: true,
      role: { value: 'Creator & Full-Stack Engineer', status: 'verified' },
      badge: { value: 'AST Code Graph', status: 'verified' },
      summary: {
        value:
          'Parses public TypeScript and JavaScript repos with ts-morph into real dependency graphs, blast-radius math, and grounded AI explanations.',
        status: 'verified',
      },
      stack: [
        'Next.js 16',
        'TypeScript',
        'ts-morph',
        'React Flow',
        'Supabase',
        'Clerk',
        'LangSmith',
      ],
      stackStatus: 'verified',
      coverImage: '/projects/repnex.png',
      coverAlt: 'Repnex live application showing AST codebase dependency graph explorer interface',
      repoUrl: {
        value: 'https://github.com/mohd-junaid-05/Repnex',
        status: 'verified',
      },
      demoUrl: {
        value: 'https://repnex.vercel.app',
        status: 'verified',
      },
      caseStudyStatus: 'draft',
      caseStudy: {
        category: 'AST Code Graph',
        tagline:
          'Inspect public TypeScript and JS repos with ts-morph to render real dependency graphs and blast-radius math.',
        statusLabel: 'Live',
        recognition: 'AST Code Graph',
        problem:
          'Teams shipping with AI coding agents merge code no human has read. Past 30–100 files, developers lose the mental model as re-exports, circular dependencies, and dead code accumulate.',
        solution:
          'Every box and every line comes from really parsing the code. Repnex inspects public TypeScript and JavaScript GitHub repositories with ts-morph, computes pure-arithmetic blast radius and cycles, and uses LangSmith-traced AI only to explain what the parser proved.',
        cutSubtitle: 'What I built as Creator & Full-Stack Engineer',
        highlights: [
          'Built the decoupled ts-morph AST parser (walker + extractor) with pluggable Next.js, NestJS, Express, and React adapters to extract ESM, dynamic, and CommonJS edges.',
          'Implemented pure graph-math blast-radius analysis, cycle detection, and an interactive React Flow + Dagre canvas with collapsible directory panels.',
          'Secured multi-tenant Postgres storage with Supabase Row-Level Security (JWT org_id claims), Clerk auth, realtime SSE progress, and LangSmith-traced cached AI explanations.',
        ],
        flowTitle: 'From repo to AST graph',
        flowSteps: [
          { number: '01', label: 'Ingest', detail: 'Fetch public GitHub archive' },
          { number: '02', label: 'Parse', detail: 'Extract AST edges via ts-morph' },
          { number: '03', label: 'Adapt', detail: 'Detect Next, Nest, Express, React' },
          { number: '04', label: 'Explore', detail: 'React Flow + Dagre blast radius' },
          { number: '05', label: 'Explain', detail: 'LangSmith-traced grounded AI' },
        ],
        gallery: [
          {
            id: 'repnex-shot-01',
            image: '/projects/repnex/graph.webp',
            alt: 'Repnex AST dependency graph and repository structure overview',
            caption: 'AST dependency graph & structure view',
          },
          {
            id: 'repnex-shot-02',
            image: '/projects/repnex/ai-explanation.webp',
            alt: 'Repnex grounded AI explanation panel detailing auth middleware and dependency flow',
            caption: 'Grounded AI explanation panel',
          },
        ],
        outcome: 'Zero hallucinated edges—every dependency comes from real AST syntax.',
        note: 'Synchronized from docs/projects/repnex/summary.md.',
        seoTitle: 'Repnex — AST Codebase Dependency Graph Explorer',
        seoDescription:
          'Case study for Repnex: parsing public TypeScript/JavaScript repositories with ts-morph into interactive React Flow dependency graphs and LangSmith-traced AI explanations.',
      },
    },
    {
      index: '02',
      slug: 'roomify',
      name: 'Roomify',
      featured: true,
      role: { value: 'Creator & AI Pipeline Engineer', status: 'verified' },
      badge: { value: 'AI 3D Render', status: 'verified' },
      summary: {
        value:
          'Turns 2D architectural floor plans into top-down 3D renders via Gemini 2.5 Flash, with a live split-slider and PNG export.',
        status: 'verified',
      },
      stack: [
        'React 19',
        'React Router v8',
        'TypeScript',
        'Tailwind CSS v4',
        'Gemini 2.5 Flash',
        'Puter.js',
      ],
      stackStatus: 'verified',
      coverImage: '/projects/roomify.png',
      coverAlt: 'Roomify live application for converting 2D floor plans into 3D renders',
      repoUrl: {
        value: 'https://github.com/mohd-junaid-05/Roomify',
        status: 'verified',
      },
      demoUrl: {
        value: 'https://roomify-sepia-nu.vercel.app',
        status: 'verified',
      },
      caseStudyStatus: 'draft',
      caseStudy: {
        category: 'AI 3D Floor Plans',
        tagline:
          'Turn flat 2D floor plans into photorealistic top-down 3D interior renders in seconds with Gemini 2.5 Flash.',
        statusLabel: 'Live',
        recognition: 'AI 3D Render',
        problem:
          'Flat 2D architectural blueprints are hard for clients to visualize spatially without expensive CAD or 3D modeling software like Blender, 3ds Max, or SketchUp.',
        solution:
          'Roomify bridges 2D blueprints and photorealistic top-down 3D interior renders using React 19, React Router v8, and Gemini 2.5 Flash via Puter.js—preserving exact wall geometry while offering an interactive split-slider studio and PNG export.',
        cutSubtitle: 'What I built as Creator & AI Pipeline Engineer',
        highlights: [
          'Engineered strict geometry-preserving prompts for Gemini 2.5 Flash (puter.ai.txt2img) to extrude walls, strip CAD clutter, and map 2D symbols to 3D furniture.',
          'Built a zero-backend serverless stack on Puter.js handling OAuth, KV project persistence, filesystem storage, and public .puter.site CDN asset hosting.',
          'Created the interactive split-slider studio with ReactCompareSlider for side-by-side 2D vs. 3D inspection and one-click high-resolution PNG export.',
        ],
        flowTitle: 'From plan to 3D render',
        flowSteps: [
          { number: '01', label: 'Sign In', detail: 'Puter.js OAuth session' },
          { number: '02', label: 'Upload', detail: 'Ingest 2D floor plan (PNG/WebP)' },
          { number: '03', label: 'Extrude', detail: 'Gemini 2.5 Flash 3D render' },
          { number: '04', label: 'Compare', detail: 'Interactive 2D vs 3D split slider' },
          { number: '05', label: 'Export', detail: 'Save KV & download hi-res PNG' },
        ],
        gallery: [
          {
            id: 'roomify-shot-01',
            image: '/projects/roomify/comparison-slider.webp',
            alt: 'Roomify interactive before-and-after comparison slider from 2D floor plan to 3D render',
            caption: 'Before/after comparison slider',
          },
          {
            id: 'roomify-shot-02',
            image: '/projects/roomify/community-renders.webp',
            alt: 'Roomify community showcase of top-down 3D architectural renders',
            caption: 'Top-down 3D render output',
          },
        ],
        outcome: 'Photorealistic top-down 3D renders from 2D plans in seconds.',
        note: 'Synchronized from docs/projects/roomify/summary.md.',
        seoTitle: 'Roomify — AI Floor Plan to 3D Render Platform',
        seoDescription:
          'Case study for Roomify: converting 2D architectural floor plans into top-down 3D renders with Gemini 2.5 Flash, React 19, and Puter.js.',
      },
    },
    {
      index: '03',
      slug: 'ghost-ai',
      name: 'Ghost AI',
      featured: true,
      role: { value: 'Creator & Systems Architect', status: 'verified' },
      badge: { value: 'Multiplayer AI', status: 'verified' },
      summary: {
        value:
          'Describe software architecture in plain English and co-edit the AI-generated system graph live on a shared Liveblocks canvas.',
        status: 'verified',
      },
      stack: [
        'Next.js 16',
        'TypeScript',
        'Liveblocks',
        'React Flow',
        'Prisma',
        'Clerk',
        'Trigger.dev',
      ],
      stackStatus: 'verified',
      coverImage: '/projects/ghost-ai.webp',
      coverAlt: 'Ghost AI multiplayer Liveblocks system design canvas and AI Workspace',
      repoUrl: {
        value: 'https://github.com/mohd-junaid-05/ghost-ai',
        status: 'verified',
      },
      demoUrl: {
        value: null,
        status: 'tbd',
        note: 'Live deployment is currently behind Vercel SSO protection.',
      },
      caseStudyStatus: 'draft',
      caseStudy: {
        category: 'Multiplayer AI',
        tagline:
          'Describe software architecture in plain English, refine it live on a multiplayer canvas, and export a spec.',
        statusLabel: 'GitHub Live · Demo SSO',
        recognition: 'Multiplayer AI',
        problem:
          'Early-stage system design discussions get stuck between plain-English specs and static whiteboards, without real-time multiplayer sync or durable AI diagram generation.',
        solution:
          'Built from scratch on Next.js 16: teams describe software architecture in plain English, durable Trigger.dev v4 jobs map it onto a Liveblocks + React Flow multiplayer canvas, and the app generates a complete Markdown technical specification.',
        cutSubtitle: 'What I built as Creator & Systems Architect',
        highlights: [
          'Wired Liveblocks rooms, live cursors, and CRDT storage with React Flow (xyflow) supporting 6 custom SVG/CSS node shapes, NodeResizer, and inline editing.',
          'Built Prisma v7 (PostgreSQL + Accelerate) multi-user project and collaborator REST APIs with Clerk auth, batch user enrichment, and Vercel Blob artifact storage.',
          'Orchestrated asynchronous AI architecture generation with Trigger.dev v4 durable background tasks and automated Markdown spec export.',
        ],
        flowTitle: 'From prompt to canvas',
        flowSteps: [
          { number: '01', label: 'Describe', detail: 'Plain-English system spec' },
          { number: '02', label: 'Dispatch', detail: 'Durable Trigger.dev v4 job' },
          { number: '03', label: 'Map', detail: 'Generate React Flow graph' },
          { number: '04', label: 'Co-edit', detail: 'Liveblocks multiplayer sync' },
          { number: '05', label: 'Export', detail: 'Save Prisma & Markdown spec' },
        ],
        gallery: [
          {
            id: 'ghost-shot-01',
            image: '/projects/ghost-ai/canvas.webp',
            alt: 'Ghost AI multiplayer Liveblocks canvas with microservices nodes and AI Workspace spec panel',
            caption: 'Multiplayer Liveblocks canvas & AI Workspace',
          },
          {
            id: 'ghost-shot-02',
            image: '/projects/ghost-ai/templates.webp',
            alt: 'Ghost AI starter template selector for Microservices, CI/CD Pipeline, and Event-Driven System',
            caption: 'Starter architecture templates',
          },
        ],
        outcome: '22 feature units shipped in a full-stack multiplayer AI studio.',
        note: 'Synchronized from docs/projects/ghost-ai/summary.md. Live deployment is behind Vercel SSO; workspace screenshots captured locally.',
        seoTitle: 'Ghost AI — Collaborative AI System Design Workspace',
        seoDescription:
          'Case study for Ghost AI: real-time collaborative AI system design workspace using Next.js 16, Liveblocks, React Flow, Prisma, Clerk, and Trigger.dev.',
      },
    },
    {
      index: '04',
      slug: 'nigamsetu',
      name: 'NigamSetu',
      featured: true,
      role: { value: 'Creator & Civic-Tech Engineer', status: 'verified' },
      badge: { value: 'Latest · Civic AI', status: 'verified' },
      summary: {
        value:
          'Civic issue platform for Hyderabad enforcing 4-point fix proof—PostGIS GPS, timestamps, 64-bit pHash, and Gemini Vision—with SLA escalation.',
        status: 'verified',
      },
      stack: [
        'Next.js 16',
        'Supabase PostGIS',
        'Clerk RBAC',
        'Gemini Vision',
        'Leaflet',
        'Sharp pHash',
        'pdf-lib',
      ],
      stackStatus: 'verified',
      coverImage: '/projects/nigamsetu.png',
      coverAlt: 'NigamSetu live civic infrastructure verification platform for Hyderabad GHMC',
      repoUrl: {
        value: 'https://github.com/mohd-junaid-05/nigamsetu',
        status: 'verified',
      },
      demoUrl: {
        value: 'https://nigamsetu.vercel.app',
        status: 'verified',
      },
      caseStudyStatus: 'draft',
      caseStudy: {
        category: 'Civic Issue AI',
        tagline:
          'Verify civic repairs with AI evidence checks, PostGIS spatial routing, and automated statutory RTI appeals.',
        statusLabel: 'Live',
        recognition: 'Latest · Civic AI',
        problem:
          'Conventional civic portals suffer from ghost closures—issues marked resolved with recycled photos or checkbox clicks—leaving citizens without proof or easy statutory escalation.',
        solution:
          'NigamSetu enforces one golden rule: every verification comes from comparing evidence, not trusting the label. It pairs a Citizen PWA and public Leaflet map with a 4-check AI + PostGIS + pHash verification engine and automated RTI/SLA PDF appeals.',
        cutSubtitle: 'What I built as Creator & Civic-Tech Engineer',
        highlights: [
          'Built the CivicAgent engine with Gemini Vision severity scoring (Tier 1–4), PostGIS ST_DWithin + 64-bit DCT-II pHash duplicate clustering, and an NL-to-SQL assistant.',
          'Engineered the 4-check resolution gate: GPS <= 100m proximity, timestamp ordering, pHash fraud detection, and multimodal Before/After Gemini Vision scoring.',
          'Implemented the Leaflet.markercluster transparency map with offline Service Worker tile caching, Clerk ward/role RBAC, and pdf-lib statutory RTI appeal generation.',
        ],
        flowTitle: 'Life of a verified fix',
        flowSteps: [
          { number: '01', label: 'Report', detail: 'PWA camera + GPS pin' },
          { number: '02', label: 'Cluster', detail: 'PostGIS + pHash dedup' },
          { number: '03', label: 'Repair', detail: 'Contractor submits proof' },
          { number: '04', label: 'Verify', detail: '4-check GPS/pHash/Vision' },
          { number: '05', label: 'Escalate', detail: 'Verified close or PDF RTI' },
        ],
        gallery: [
          {
            id: 'nigamsetu-shot-01',
            image: '/projects/nigamsetu/geospatial-map.webp',
            alt: 'NigamSetu Leaflet geospatial ward map showing PostGIS-verified public complaint clusters',
            caption: 'Leaflet geospatial ward map',
          },
          {
            id: 'nigamsetu-shot-02',
            image: '/projects/nigamsetu/evidence-reporting.webp',
            alt: 'NigamSetu municipal defect and hazard reporting portal with photographic evidence and GPS lock',
            caption: 'Evidence-based defect reporting & GPS lock',
          },
        ],
        outcome: '4-point evidence verification before any civic ticket closes.',
        note: 'Synchronized from docs/projects/nigamsetu/summary.md.',
        seoTitle: 'NigamSetu — AI Civic Fix & Municipal Verification Platform',
        seoDescription:
          'Case study for NigamSetu: AI-verified municipal complaint and fix platform for Hyderabad (GHMC) with PostGIS proximity, 64-bit pHash, and Gemini Vision.',
      },
    },
  ],
  archiveProjects: [
    {
      id: 'nexwin-pass',
      archiveNumber: 'A1',
      title: 'NEXWIN PASS',
      shortTitle: 'NEXWIN PASS',
      fullName: 'NEXWIN Builder Pass Studio',
      description:
        'A personalized hackathon pass generator with live customization, participant lookup and social-ready exports.',
      category: 'Event Technology / Full-Stack Development',
      githubUrl: 'https://github.com/mohd-junaid-05/nexwinpass',
      liveUrl: 'https://nexwinpass.vercel.app/',
      stack: ['Next.js', 'TypeScript', 'HTML5 Canvas', 'Three.js'],
      sourceReferences: [
        'https://github.com/mohd-junaid-05/nexwinpass/blob/main/README.md',
        'https://github.com/mohd-junaid-05/nexwinpass/blob/main/lib/config.ts',
      ],
      navigationType: 'external',
      spineScale: 0.84,
    },
    {
      id: 'atomic-reader',
      archiveNumber: 'A2',
      title: 'ATOMIC READER',
      shortTitle: 'ATOMIC READER',
      fullName: 'Atomic Reader',
      description:
        'A responsive editorial website exploring habit-building principles inspired by Atomic Habits.',
      category: 'Frontend Development / Responsive Web Design',
      githubUrl: 'https://github.com/mohd-junaid-05/Atomicreader',
      stack: ['HTML5', 'CSS3', 'Bootstrap', 'Vanilla JavaScript'],
      sourceReferences: [
        'https://github.com/mohd-junaid-05/Atomicreader/blob/main/index.html',
        'https://github.com/mohd-junaid-05/Atomicreader/blob/main/landing.js',
      ],
      navigationType: 'external',
      spineScale: 0.72,
    },
    {
      id: 'fairwaygood',
      archiveNumber: 'A3',
      title: 'FAIRWAYGOOD',
      shortTitle: 'FAIRWAYGOOD',
      fullName: 'FairwayGood',
      description:
        'A golf and charity platform frontend with user dashboards, score-related workflows and charity discovery.',
      category: 'React Development / Application Frontend',
      githubUrl: 'https://github.com/mohd-junaid-05/frontend-projectHeros',
      liveUrl: 'https://frontend-project-heros.vercel.app/',
      stack: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'Axios'],
      sourceReferences: [
        'https://github.com/mohd-junaid-05/frontend-projectHeros/blob/main/index.html',
        'https://github.com/mohd-junaid-05/frontend-projectHeros/blob/main/src/App.jsx',
        'https://github.com/mohd-junaid-05/frontend-projectHeros/blob/main/package.json',
      ],
      navigationType: 'external',
      spineScale: 0.84,
    },
    {
      id: 'medcomm',
      archiveNumber: 'A4',
      title: 'MEDCOMM',
      shortTitle: 'MEDCOMM',
      fullName: 'MedComm — Medical Communication Platform',
      description:
        'An AI-powered medical image generation platform with authenticated access and image management.',
      category: 'AI Integration / Healthcare Technology',
      githubUrl: 'https://github.com/mohd-junaid-05/medComProject',
      stack: [
        'HTML',
        'Custom CSS',
        'Vanilla JavaScript',
        'Node.js',
        'Express',
        'PostgreSQL',
        'Prisma ORM',
        'JWT',
        'bcrypt',
        'OpenAI DALL-E 3',
      ],
      sourceReferences: [
        'https://github.com/mohd-junaid-05/medComProject/blob/main/README.md',
        'https://github.com/mohd-junaid-05/medComProject/blob/main/server/package.json',
      ],
      navigationType: 'external',
      spineScale: 1,
    },
  ],
  skillLayers: [
    {
      index: '00',
      name: 'Languages',
      subtitle: 'Web systems, scripting, and CS fundamentals',
      technologies: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'SQL', 'C', 'HTML5', 'CSS3'],
      usedIn: ['Repnex', 'NigamSetu', 'SCET Coursework', 'CCBP 4.0'],
      status: 'verified',
    },
    {
      index: '01',
      name: 'Interface',
      subtitle: 'Interactive canvases, UI systems, and routing',
      technologies: [
        'React 19',
        'Next.js 16',
        'React Router v8',
        'Tailwind CSS v4',
        'shadcn/ui',
        'React Flow',
        'Liveblocks',
      ],
      usedIn: ['Repnex', 'Roomify', 'Ghost AI', 'NigamSetu'],
      status: 'verified',
    },
    {
      index: '02',
      name: 'API & Data',
      subtitle: 'APIs, role-based auth, and spatial Postgres',
      technologies: [
        'Node.js',
        'Express.js',
        'REST APIs',
        'Clerk & JWT Auth',
        'RBAC',
        'PostgreSQL',
        'Supabase (RLS & PostGIS)',
        'Prisma ORM',
        'MySQL',
        'SQLite',
      ],
      usedIn: ['Repnex', 'Ghost AI', 'NigamSetu'],
      status: 'verified',
    },
    {
      index: '03',
      name: 'AI & Cloud',
      subtitle: 'Grounded LLM pipelines and serverless cloud',
      technologies: [
        'Gemini API',
        'LangSmith',
        'Grounded AI & Evals',
        'Trigger.dev',
        'OpenRouter',
        'Hugging Face',
        'Google Cloud (GKE, Cloud Run, Pub/Sub)',
        'Docker',
        'Vercel',
        'Git & GitHub',
      ],
      usedIn: ['All 4 Products', '10 Google Cloud Badges', 'NEXUS Coding Club'],
      status: 'verified',
      accentCard: true,
    },
  ],
  statementText: ['SPEC FIRST', 'GROUNDED AI', 'REAL SHIP'],
  storyPanels: [
    {
      index: '1',
      variant: 'place',
      heading: 'Hyderabad',
      body: {
        value:
          'Third-year B.Tech Computer Science Engineering student at Shadan College of Engineering and Technology (2024–2028), alongside NxtWave CCBP 4.0.',
        status: 'verified',
      },
    },
    {
      index: '2',
      variant: 'quote',
      heading: 'Spec-Driven Build',
      body: {
        value:
          'Directing AI models through structured prompting, real AST/spatial data, and critical evaluation—never blind code or hallucinated outputs.',
        status: 'verified',
      },
    },
    {
      index: '3',
      variant: 'deadline',
      heading: 'NEXUS Club',
      body: {
        value:
          'Joined NEXUS in March 2025 as a member, grew into Vice President running agile sprints and workshops, and now lead 50+ members as President.',
        status: 'verified',
      },
    },
    {
      index: '4',
      variant: 'now',
      heading: 'Now',
      body: {
        value:
          'Built and deployed full-stack AI applications across AST code analysis, 3D floor-plan rendering, multiplayer architecture, and civic verification.',
        status: 'verified',
      },
    },
    {
      index: '5',
      variant: 'motto',
      heading: 'Learn & Mentor',
      body: {
        value:
          'Helping student developers bridge core CS fundamentals, Git workflows, and modern full-stack engineering to ship live deployed software.',
        status: 'verified',
      },
    },
  ],
  offThePage: [
    {
      id: 'snap-01',
      src: '/offthepage/buildathon-stage.webp',
      width: 1200,
      height: 526,
      objectPosition: '65% center',
      caption: { value: '48-HOUR BUILDATHON', status: 'verified' },
      alt: 'Stage session during the 48-hour Gen AI Buildathon',
      status: 'verified',
    },
    {
      id: 'snap-02',
      src: '/offthepage/chessgame.webp',
      width: 1200,
      height: 675,
      caption: { value: 'NEXT MOVE MATTERS', status: 'verified' },
      alt: 'Over-the-board wooden chess game in mid-play',
      status: 'verified',
    },
    {
      id: 'snap-03',
      src: '/offthepage/expogen-nexus.webp',
      width: 635,
      height: 300,
      caption: { value: 'THE NEXUS TEAM', status: 'verified' },
      alt: 'NEXUS Club team at Expogen 1.0, Shadan College of Engineering and Technology',
      status: 'verified',
    },
    {
      id: 'snap-04',
      src: '/offthepage/setup.webp',
      width: 1200,
      height: 675,
      caption: { value: 'THE WORK DESK', status: 'verified' },
      alt: 'Dual-screen work desk running local AI models and terminal workflows',
      status: 'verified',
    },
  ],
  experiences: [
    {
      index: '01',
      title: 'President — NEXUS Club',
      organization: 'Shadan College of Engineering and Technology, Hyderabad',
      period: { value: 'Sep 2026 – Present', status: 'verified' },
      kind: 'Leadership',
      highlights: [
        'Lead the club’s team, planning, and technical events for 50+ members, setting direction and keeping projects on schedule.',
        'Conduct technical sessions and workshops on web development, Git, and AI-assisted coding.',
        'Mentor members from core fundamentals to shipping their first deployed applications.',
      ],
      tags: ['Leadership', 'Team Management', 'Mentoring', 'Workshops'],
      status: 'verified',
    },
    {
      index: '02',
      title: 'AI Specialist — Project Dinamo',
      organization: 'Handshake AI',
      period: { value: 'Jul 2026 – Sep 2026', status: 'verified' },
      kind: 'AI Evaluation & Benchmarking',
      highlights: [
        'Tested, debugged, and improved evaluation benchmarks for terminal-based LLMs and autonomous coding agents on Project Dinamo.',
        'Validated containerized CLI tasks, deterministic reference scripts, and evaluation rubrics across real-world engineering workflows.',
      ],
      tags: ['Terminal-Bench', 'LLM Evaluation', 'Docker', 'CLI Agents'],
      status: 'verified',
    },
    {
      index: '03',
      title: 'Vice President — NEXUS Club',
      organization: 'Shadan College of Engineering and Technology, Hyderabad',
      period: { value: 'Jan 2026 – Sep 2026', status: 'verified' },
      kind: 'Leadership',
      highlights: [
        'Planned and delivered coding workshops, hackathon prep sessions, and technical talks for 50+ active members.',
        'Drove team projects using agile practices—sprint planning, task breakdown, peer code review, and iterative delivery.',
      ],
      tags: ['Technical Support', 'Programming', 'Sprint Planning', 'Code Review'],
      status: 'verified',
    },
    {
      index: '04',
      title: 'Full-Stack Programme — CCBP 4.0',
      organization: 'NxtWave Disruptive Technologies, Hyderabad',
      period: { value: 'Mar 2024 – Nov 2027', status: 'verified' },
      kind: 'Structured Learning (Ongoing)',
      highlights: [
        'IIT-alumni-designed curriculum covering Python, JavaScript, React.js, Node.js, Express.js, SQL, and cloud deployment.',
      ],
      tags: ['Python', 'React.js', 'Node.js', 'SQL'],
      status: 'verified',
    },
    {
      index: '05',
      title: 'B.Tech — Computer Science Engineering',
      organization: 'Shadan College of Engineering and Technology (SCET), Hyderabad',
      period: { value: '2024 – 2028 · 3rd Year', status: 'verified' },
      kind: 'Education (NAAC A+, JNTUH)',
      highlights: [
        'Core coursework: Data Structures & Algorithms, Database Management Systems, Operating Systems, Computer Networks, and Object-Oriented Programming.',
      ],
      tags: ['DSA', 'DBMS', 'OS', 'Networks', 'OOP'],
      status: 'verified',
    },
  ],
  receipts: [
    {
      id: 'gcp-10-cloud-badges',
      index: '01',
      title: '10 Cloud Badges',
      fullName: 'Google Cloud – Learn with Communities 2026 (10 Skill Badges)',
      issuer: 'Google Cloud Skills Boost',
      credentialType: 'Skill Badges',
      issueDate: '2026',
      detail: {
        value:
          '2026 · Completed 10 skill badges covering Google Kubernetes Engine (GKE), Cloud Run, Pub/Sub, Gemini API, and Vision & Speech APIs.',
        status: 'verified',
      },
      skills: ['GKE', 'Cloud Run', 'Pub/Sub', 'Gemini API', 'Vision & Speech APIs'],
      evidenceClassification: 'VERIFICATION_PENDING',
      evidenceNote: 'Resume-backed record · Public Skills Boost profile not linked.',
      credentialUrl: {
        value: null,
        status: 'tbd',
        note: 'Public Cloud Skills Boost profile link not yet linked.',
      },
      status: 'verified',
    },
    {
      id: 'oci-ai-associate',
      index: '02',
      title: 'OCI AI Associate',
      fullName: 'Oracle Cloud Infrastructure 2025 AI Foundations Associate',
      issuer: 'Oracle University',
      credentialType: 'Professional Certification',
      issueDate: 'Sep 2025',
      detail: {
        value:
          'Sep 2025 · Certified in AI/ML foundations, OCI AI services (Speech, Vision, Document Understanding, Language), generative AI, LLM concepts, and Oracle AI Vector Search.',
        status: 'verified',
      },
      highlights: [
        'AI, machine learning, and supervised learning fundamentals',
        'OCI Speech, Vision, Document Understanding, and Language services',
        'Generative AI, large language model concepts, and model deployment',
        'Data science workflows and semantic search with Oracle AI Vector Search',
      ],
      skills: [
        'OCI AI Services',
        'Generative AI',
        'LLM Concepts',
        'Oracle AI Vector Search',
        'Supervised Learning',
      ],
      evidenceClassification: 'USER_PROVIDED_ANNOUNCEMENT',
      evidenceNote: 'LinkedIn certification announcement & resume record.',
      credentialUrl: {
        value: null,
        status: 'tbd',
        note: 'Oracle verification link not yet linked.',
      },
      status: 'verified',
    },
    {
      id: 'nxtwave-ccbp-fullstack',
      index: '03',
      title: 'CCBP 4.0 Full-Stack',
      fullName: 'NxtWave CCBP 4.0 Full-Stack Certifications',
      issuer: 'NxtWave Disruptive Technologies',
      credentialType: 'Course Certificates',
      issueDate: '2024–2026',
      detail: {
        value:
          '2024–2026 · Completed certifications in Python, Dynamic Web Applications, Databases, and Responsive & Static Websites.',
        status: 'verified',
      },
      skills: ['Python', 'Dynamic Web Apps', 'Databases', 'Responsive Web Design'],
      evidenceClassification: 'VERIFICATION_PENDING',
      evidenceNote: 'Resume-backed coursework record · Public URLs not linked.',
      credentialUrl: {
        value: null,
        status: 'tbd',
        note: 'Public NxtWave certificate URLs not yet linked.',
      },
      status: 'verified',
    },
    {
      id: 'openai-buildathon',
      index: '04',
      title: 'OpenAI Buildathon',
      fullName: 'OpenAI Buildathon — MedCom (48-Hour State-Level Buildathon)',
      issuer: 'NxtWave × OpenAI Academy × IndiaAI',
      credentialType: 'State-Level Buildathon',
      issueDate: '2026',
      detail: {
        value:
          '48-hour state-level buildathon at NIAT · Co-developed MedCom with Mohammad Mudabeer and Ashhaz Ahmed, transforming medical reports into patient-friendly summaries using OpenAI APIs, n8n automation, and conversational AI.',
        status: 'verified',
      },
      highlights: [
        '48-hour state-level buildathon at NxtWave Institute of Advanced Technologies (NIAT)',
        'Co-developed MedCom with Mohammad Mudabeer and Ashhaz Ahmed',
        'Integrated OpenAI APIs, n8n automation workflows, and a conversational chatbot interface',
      ],
      skills: ['OpenAI APIs', 'n8n Automation', 'Conversational AI', 'Rapid Prototyping'],
      evidenceClassification: 'USER_PROVIDED_ANNOUNCEMENT',
      evidenceNote: 'LinkedIn buildathon announcement & live demo record.',
      credentialUrl: {
        value: null,
        status: 'tbd',
        note: 'LinkedIn announcement & live demo record.',
      },
      status: 'verified',
    },
    {
      id: 'hackingflix-ethical-hacking',
      index: '05',
      title: 'Ethical Hacking',
      fullName: 'Ethical Hacking & Cybersecurity Workshop',
      issuer: 'HackingFlix',
      credentialType: 'Workshop Participation',
      issueDate: '2025',
      detail: {
        value: '2025 · Hands-on cybersecurity and ethical hacking workshop participation.',
        status: 'verified',
      },
      skills: ['Cybersecurity', 'Ethical Hacking'],
      evidenceClassification: 'VERIFICATION_PENDING',
      evidenceNote: 'Workshop participation record.',
      credentialUrl: {
        value: null,
        status: 'tbd',
        note: 'Workshop participation record.',
      },
      status: 'verified',
    },
    {
      id: 'nxtwave-mcp-mega-workshop',
      index: '06',
      title: 'MCP Mega Workshop',
      fullName: 'MCP Mega Workshop — Learning Path Generator Prototype',
      issuer: 'NxtWave',
      credentialType: 'Technical Workshop',
      issueDate: 'Date unconfirmed',
      detail: {
        value:
          'Explored Model Context Protocol, AI tool integration, and prompt-driven workflows using Cursor, Pipedream, and MCP servers. Built a Streamlit UI prototype for an AI-powered learning path generator.',
        status: 'verified',
      },
      highlights: [
        'Model Context Protocol fundamentals and MCP server integration',
        'Prompt-driven workflow design with Cursor IDE and Pipedream',
        'Completed Streamlit UI prototype (full MCP client automation scoped as future work)',
      ],
      skills: ['Model Context Protocol', 'MCP Servers', 'Cursor IDE', 'Pipedream', 'Streamlit'],
      evidenceClassification: 'USER_PROVIDED_ANNOUNCEMENT',
      evidenceNote: 'LinkedIn workshop announcement.',
      credentialUrl: {
        value: null,
        status: 'tbd',
        note: 'LinkedIn workshop announcement.',
      },
      status: 'verified',
    },
    {
      id: 'nxtwave-25-under-5',
      index: '07',
      title: '25 Under 5 Challenge',
      fullName: 'AI-Powered 25 Under 5 Challenge',
      issuer: 'NxtWave',
      credentialType: 'Coding Challenge Accomplishment',
      issueDate: 'Date unconfirmed',
      detail: {
        value:
          'Completed 25 coding challenges in under five minutes each, developing problem-solving speed, logical thinking, daily consistency, and AI-assisted coding skills.',
        status: 'verified',
      },
      highlights: [
        'Completed 25 time-constrained coding challenges under 5 minutes each',
        'Strengthened logical thinking, daily consistency, and AI-powered coding efficiency',
      ],
      skills: ['Problem Solving', 'Time-Constrained Coding', 'AI-Assisted Coding'],
      evidenceClassification: 'LINK_VERIFIED',
      evidenceNote: 'Verified CCBP accomplishment & participation certificates.',
      evidenceLinks: [
        {
          label: 'Accomplishment',
          url: 'https://cdn1.ccbp.in/misc/nxtcode25under5-completion/1DNFE7AK5J.png',
          verified: true,
        },
        {
          label: 'Participation',
          url: 'https://cdn1.ccbp.in/misc/nxtcode25under5-participation/UYJNZ2LJLC.png',
          verified: true,
        },
      ],
      credentialUrl: {
        value: 'https://cdn1.ccbp.in/misc/nxtcode25under5-completion/1DNFE7AK5J.png',
        status: 'verified',
      },
      status: 'verified',
    },
    {
      id: 'iip-placement-preparation',
      index: '08',
      title: 'Placement Preparation',
      fullName: 'Placement Preparation Programme',
      issuer: 'Indian Institute of Placement · Symposium IIT Mumbai',
      credentialType: 'Programme Completion',
      issueDate: '9 Oct 2024',
      detail: {
        value:
          '9 Oct 2024 · Completed a placement preparation programme focused on essential industry skills, career readiness, and understanding recruitment and placement processes.',
        status: 'verified',
      },
      highlights: [
        'Attended Placement Preparation Programme on 09-10-2024',
        'Focused on industry readiness, recruitment understanding, and career skills',
      ],
      skills: ['Career Readiness', 'Industry Skills', 'Recruitment Preparation'],
      evidenceClassification: 'CERTIFICATE_PROVIDED',
      evidenceNote: 'Certificate of completion provided (09-10-2024).',
      credentialUrl: {
        value: null,
        status: 'tbd',
        note: 'Certificate of completion provided (09-10-2024).',
      },
      status: 'verified',
    },
    {
      id: 'opswat-icip',
      index: '09',
      title: 'Critical Infrastructure Protection',
      fullName: 'Introduction to Critical Infrastructure Protection (ICIP)',
      issuer: 'OPSWAT Academy',
      credentialType: 'Course Completion',
      issueDate: 'Oct 2024',
      expirationDate: 'Oct 2025',
      detail: {
        value:
          'Oct 2024 (Expired Oct 2025) · Historical course completion — developed foundational knowledge of cybersecurity and safeguarding critical infrastructure systems.',
        status: 'verified',
      },
      highlights: [
        'Critical Infrastructure Protection (ICIP) foundational concepts',
        'Cybersecurity awareness and protection of essential systems',
        'Historical completion (issued Oct 2024, expired Oct 2025)',
      ],
      skills: ['Critical Infrastructure Protection', 'Cybersecurity Awareness'],
      evidenceClassification: 'EXPIRED_CREDENTIAL',
      evidenceNote: 'Certificate provided · Expired Oct 2025 (historical record).',
      credentialUrl: {
        value: null,
        status: 'tbd',
        note: 'Certificate provided · Expired Oct 2025 (historical record).',
      },
      status: 'verified',
    },
    {
      id: 'nxtwave-nxtcode-7-under-7',
      index: '10',
      title: 'NxtCode 7 Under 7',
      fullName: 'NxtCode — 7 Under 7 Challenge',
      issuer: 'NxtWave · CCBP 4.0 Academy',
      credentialType: 'Coding Accomplishment',
      issueDate: 'Sep 2024 (Issued 1 Oct 2024)',
      detail: {
        value:
          'Sep 2024 (Issued 1 Oct 2024) · Achieved the seven-day milestone in the NxtCode 7 Under 7 Challenge, demonstrating consistent coding practice and problem-solving.',
        status: 'verified',
      },
      highlights: [
        'Seven-day coding milestone completed in September 2024',
        'Certificate of accomplishment issued 1 October 2024',
      ],
      skills: ['Consistent Coding Practice', 'Problem Solving', 'Logical Thinking'],
      evidenceClassification: 'CERTIFICATE_PROVIDED',
      evidenceNote: 'Certificate of accomplishment & LinkedIn announcement provided.',
      credentialUrl: {
        value: null,
        status: 'tbd',
        note: 'Certificate of accomplishment & LinkedIn announcement provided.',
      },
      status: 'verified',
    },
  ],
  capabilities: [
    {
      index: '01',
      title: 'Full-stack apps',
      description:
        'Designing and shipping end-to-end Next.js, React, and TypeScript applications with PostgreSQL/Supabase Row-Level Security, Prisma ORM, and Clerk authentication.',
      proofLabels: ['Repnex', 'Ghost AI', 'NigamSetu'],
      status: 'verified',
    },
    {
      index: '02',
      title: 'Grounded AI',
      description:
        'Building verifiable AI workflows using Gemini API, LangSmith tracing, hallucination evals, content-hash caching, and durable Trigger.dev background jobs.',
      proofLabels: ['Repnex', 'Roomify', 'NigamSetu'],
      status: 'verified',
    },
    {
      index: '03',
      title: 'Real-time & geo',
      description:
        'Implementing multiplayer React Flow canvases with Liveblocks presence alongside PostGIS spatial routing, Leaflet mapping, and perceptual hash verification.',
      proofLabels: ['Ghost AI', 'NigamSetu'],
      status: 'verified',
    },
    {
      index: '04',
      title: 'Tech leadership',
      description:
        'Leading the 50+ member NEXUS Coding Club at SCET Hyderabad—facilitating Git, web, and AI workshops, sprint planning, and peer code reviews.',
      proofLabels: ['NEXUS President', 'Workshops'],
      status: 'verified',
    },
  ],
  contact: {
    prompt:
      'Open to full-stack, backend, and AI-focused internship opportunities, technical collaborations, and developer community talks.',
    email: {
      value: 'junaid03mo22@gmail.com',
      status: 'verified',
    },
    socials: [
      {
        platform: 'GitHub',
        handle: { value: 'mohd-junaid-05', status: 'verified' },
        url: {
          value: 'https://github.com/mohd-junaid-05',
          status: 'verified',
        },
      },
      {
        platform: 'LinkedIn',
        handle: { value: 'mohd-junaid-5248a3314', status: 'verified' },
        url: {
          value: 'https://www.linkedin.com/in/mohd-junaid-5248a3314/',
          status: 'verified',
        },
      },
      {
        platform: 'Resume',
        handle: { value: 'Redacted PDF TBD', status: 'tbd' },
        url: {
          value: null,
          status: 'tbd',
          note: 'Public resume PDF pending owner sign-off (source PDF contains phone number).',
        },
      },
    ],
  },
  footer: {
    volumeLabel: 'END OF VOLUME 01',
    leadershipCredit: 'President, NEXUS Coding Club · SCET Hyderabad (50+ Members)',
    stackCredit: 'Next.js 16, React 19, TypeScript, Tailwind CSS, GSAP, Lenis',
    copyrightYear: '2026',
  },
};
