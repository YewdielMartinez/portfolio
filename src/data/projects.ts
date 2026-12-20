// Configuración de Proyectos
// Agrega o modifica tus proyectos aquí

export type ProjectKind = "web" | "mobile" | "backend" | "library" | "ai";

export interface Project {
  title: string;
  description: string;
  image: string;
  /** Extra screenshots shown in the archive pile; `image` stays the cover. */
  images?: string[];
  /** Keep landscape gallery captures at their natural aspect ratio instead of 16:9 / 4:3 mockup cropping. */
  naturalShots?: boolean;
  tags: string[];
  /** Archive filters this project appears under */
  kinds?: ProjectKind[];
  link: string;
  gridSize: "small" | "medium" | "large" | "wide";
  detailedDescription?: string;
  features?: string[];
  github?: string;
  demo?: string;
  /** npm package page */
  npm?: string;
  /** Install command shown in the project dialog */
  install?: string;
  year?: string;
  role?: string;
  video?: string;
}

export interface Projects {
  en: Project[];
  es: Project[];
}

export const projects: Projects = {
  en: [
    // 00 — Dronte
    {
      title: "Dronte",
      description:
        "Fast native Windows database manager built in Rust and GPUI for MySQL/MariaDB, PostgreSQL, SQL Server and SQLite: data grid, SQL editor, structure editor and ER diagrams in one local-first app.",
      image: "/projects/Dronte.png",
      images: [
        "/projects/DronteTable.png",
        "/projects/DronteQuery.png",
        "/projects/DronteStructure.png",
        "/projects/DronteDiagram.png",
      ],
      naturalShots: true,
      tags: ["Rust", "GPUI", "Windows", "SQL", "MCP", "Motion Kit GPUI"],
      kinds: ["backend", "ai"],
      link: "https://dronte-landing.vercel.app/",
      gridSize: "wide",
      detailedDescription:
        "Dronte is a lightweight, keyboard-friendly database client in the spirit of HeidiSQL, written in Rust with GPUI and my own Motion Kit GPUI library. It connects to MySQL/MariaDB, PostgreSQL, SQL Server and SQLite, opens in about 200 ms, uses ~78 MB of private memory and 0% CPU while idle, and has no account, cloud or telemetry. A cached schema tree feeds Data, Structure, Query and Diagram tabs with a Ctrl+P palette; the grid handles 100,000+ rows with per-column filters, conditional formatting and selection totals, and edits are kept as pending changes whose generated SQL you review before applying. The SQL editor has autocomplete, formatting, history and name suggestions on errors; the structure editor previews every ALTER; and the ER diagram supports auto layout, focus on N hops and SVG export. Production connections are always visible and open read-only, reconnects never replay a write, and sensitive columns are masked. It pairs with the Selachi terminal: agents can fix, explain or convert queries with preview and undo, rows can be sent to a chat, and `dronte --mcp` exposes structure and bounded reads to AI agents. The workspace is split into 18 crates (drivers, SQL splitter, grid, editor, export, ER, HeidiSQL import, MCP and Selachi bridge), with every change gated against a performance baseline.",
      features: [
        "Native Rust + GPUI app for MySQL/MariaDB, PostgreSQL, SQL Server and SQLite: ~195 ms to first frame, ~78 MB RAM and 0% idle CPU",
        "Virtualized grid for 100,000+ rows with per-column filters, conditional formatting, row-as-form view and copy as IN (...), JSON, Markdown or INSERT",
        "Pending-changes editing and ALTER previews: nothing is written until you review the generated SQL",
        "SQL editor with autocomplete, formatting, history, saved queries and name suggestions on errors; export to CSV, JSON, Excel, SQL and more",
        "ER diagrams with auto layout, focus on N hops, saved positions and SVG export; HeidiSQL session import without reading passwords",
        "Selachi bridge and read-only MCP server (1,000 rows, 10 s) so AI agents can inspect schemas, with production guards and masked sensitive columns",
      ],
      github: "https://github.com/YewdielMartinez/dronte",
      demo: "https://dronte-landing.vercel.app/",
      year: "2026",
      role: "Creator & Developer",
    },
    // 00 — Motion Kit GPUI
    {
      title: "Motion Kit GPUI",
      description:
        "Native Rust UI library for GPUI bringing the Motion Kit design language to desktop apps: tokens, 3 themes, 67 pixel-art icons, components, dockable panels and a Storybook-style gallery.",
      image: "/projects/MotionKitGpui.png",
      images: [
        "/projects/MotionKitGpuiColores.png",
        "/projects/MotionKitGpuiIconos.png",
        "/projects/MotionKitGpuiButtons.png",
        "/projects/MotionKitGpuiTextField.png",
        "/projects/MotionKitGpuiSelect.png",
        "/projects/MotionKitGpuiPaneles.png",
      ],
      naturalShots: true,
      tags: ["Rust", "GPUI", "Design System", "Windows", "UI Library", "Open Source"],
      kinds: ["library"],
      link: "#",
      gridSize: "wide",
      detailedDescription:
        "Motion Kit GPUI brings the Motion Kit design language to native Rust desktop apps built with GPUI (Zed's GPU-accelerated UI framework). Extracted from Selachi and maintained as a standalone MIT-licensed workspace, it separates zones by tonal surfaces instead of divider lines, uses floating rounded cards, gray pill active states, and a calibrated dual-blue system (#00AAFF for signal, #005EEB for primary actions), with zero idle animations for 0% idle CPU. The workspace is split into four crates: mk_theme (dark, light and OLED tokens, automatic accent derivation, embedded DM Sans and Geist Mono fonts, 4 px spacing and motion curves), mk_icons (52 crisp 16×16 pixel-art UI icons plus 15 file-type icons with an embedded AssetSource and SVG rule tests), mk_ui (buttons, pills, IME-ready TextField and TextArea, Select, Checkbox, RadioGroup, Toggle, Slider, SegmentedControl, Popover, Tooltip, VirtualList, Card, DitherMeter, Spinner, DropZone, selectable text, keyboard focus rings, layout audit probes and test-support helpers) and mk_panels (PanelProvider, TabModel and PanelRegistry contracts). It ships with a patched fork of gpui 0.2.2 (on-demand frame clock, lazy path textures and flex text-measurement fixes) and mk-gallery, an interactive explorer app in English and Spanish with live theme/accent switching and compiler-verified code snippets.",
      features: [
        "Four modular Rust crates: mk_theme, mk_icons, mk_ui and mk_panels, extracted from Selachi for any GPUI app",
        "Light, dark and OLED design tokens with automatic accent derivation, embedded DM Sans & Geist Mono fonts and 4 px grid",
        "67 crisp 16×16 pixel-art SVG icons (52 UI + 15 file types) shipped as an embedded AssetSource with automated SVG rule tests",
        "20+ interactive components (Button, TextField/TextArea with IME, Select, VirtualList, Popover, DitherMeter, DropZone…) plus keyboard focus rings and test-support",
        "Patched gpui 0.2.2 fork with an on-demand frame clock (0% idle CPU), lazy path textures and flex text-measurement fixes",
        "mk-gallery explorer app in ES/EN with live theme & accent switching, keyboard navigation and compiler-checked copyable code snippets",
      ],
      github: "https://github.com/YewdielMartinez/motion-kit-gpui",
      year: "2026",
      role: "Creator & Maintainer",
    },
    // 01 — Selachi
    {
      title: "Selachi",
      description:
        "Personal native Windows terminal built in Rust and GPUI for working with AI agents: tracks token spend, git and PR status, agent chat threads, and gated agent-to-agent delegation.",
      image: "/projects/Selachi.png",
      images: [
        "/projects/SelachiLanding.png",
        "/projects/SelachiChat.png",
        "/projects/SelachiMapaAgentes.png",
        "/projects/SelachiUso.png",
        "/projects/SelachiGit.png",
        "/projects/SelachiRendimiento.png",
      ],
      naturalShots: true,
      tags: ["Rust", "GPUI", "Windows", "ConPTY", "MCP", "AI Agents"],
      kinds: ["ai"],
      link: "https://selachi-landing.vercel.app/",
      gridSize: "wide",
      detailedDescription:
        "Selachi is a personal project I built for my own daily workflow and needs: a native, lightweight Windows terminal written in Rust and GPUI designed specifically for working with AI coding agents. It pairs real ConPTY shells (PowerShell, cmd, Git Bash, WSL) with the panels I used to keep scattered across separate tools. It reads the local logs and databases of Claude Code, Codex, OpenCode and Antigravity — without sending data to any server — to show billable tokens, estimated cost per session, day, week and branch, 5-hour and 7-day limits, and exhaustion forecasts. Alongside the terminal, you can chat with Claude Code, Codex, OpenCode, Gemini and Antigravity in threads using each CLI's own session (no API keys), review git changes, checkpoints, worktrees and PR/CI checks via gh, inspect files and diffs in a built-in viewer, and clean up orphaned processes and port zombies tracked through Windows Job Objects. Through a stdio MCP server and CLI (selachi-agent), one agent can delegate subtasks to another inside isolated git worktrees with permission ceilings, concurrency/depth/timeout caps, daily token budgets, secret redaction, a live Subagent Map and human approval before any command runs or diff is applied. Built with a patched GPUI frame clock and lazy path textures, its own benchmark suite measures ~86 MB of idle private RAM and ~236 ms cold startup on Windows. Open-source (MIT) with a per-user Windows installer and a docs site built with Astro and Motion Kit.",
      features: [
        "Native Rust + GPUI Windows terminal over ConPTY: ~86 MB private RAM at idle and ~236 ms startup (measured against Windows Terminal and Warp)",
        "Local token and cost telemetry by session, day, week and branch, with 5h/7d rate limits and exhaustion forecasts — zero external servers",
        "Unified terminal and chat threads for Claude Code, Codex, OpenCode, Gemini and Antigravity using each CLI's session, plus a chat ↔ terminal bridge",
        "Agent-to-agent delegation harness via stdio MCP (8 tools) and selachi-agent CLI, with permission ceilings, worktree isolation, TOML profiles, Subagent Map and user approvals",
        "Built-in Git panel (stage, commit, inline diffs, checkpoints, worktrees, PR & CI checks via gh) and Windows Job Object process manager for orphans and port zombies",
        "Read-only code/diff viewer with downloadable grammar plugins, 5 live layout presets, Ctrl+K command palette, OSC 133 command blocks and secret redaction",
      ],
      github: "https://github.com/YewdielMartinez/selachi",
      demo: "https://selachi-landing.vercel.app/",
      year: "2026",
      role: "Creator & Developer (Personal project)",
    },
    // 02 — SIA-SEMUJERES
    {
      title: "SIA-SEMUJERES",
      description:
        "First place at the 2nd FIM-UAS 2026 Hackathon: it links a woman's call for help from a mobile app with the case management of Ahome's Women's Secretariat.",
      image: "/projects/SiaSemujeres.jpeg",
      images: [
        "/projects/SiaSemujeresLanding.png",
        "/projects/SiaSemujeresApp.png",
        "/projects/SiaSemujeresTablero.png",
        "/projects/SiaSemujeresEstadisticas.png",
      ],
      tags: ["React", "TypeScript", "Supabase", "PostgreSQL", "Kotlin", "Jetpack Compose", "Motion Kit"],
      kinds: ["web", "backend", "mobile"],
      link: "https://sia-semujeres.vercel.app/",
      gridSize: "wide",
      detailedDescription:
        "Built in five days with a team of six for the 2nd FIM-UAS 2026 Hackathon, together with the Women's Secretariat of Ahome (SEMUJERES), where it won first place. It covers two of the challenge's axes: prevention and care, and internal case management. In an Android app written in Kotlin and Jetpack Compose, a woman sends a discreet alert by holding a help button for two seconds, with a countdown to cancel, a quick exit that hides the screen, a violence meter and an offline directory. On the web panel, built with React 19, TypeScript, Tailwind and Motion Kit, staff from social work, psychology and the legal area receive those alerts in a priority queue and work from a single case file: aggressor data, private documents, protection orders, referrals, follow-up notes per area, a clinical history that can be dictated by voice, an appointment calendar with an urgency list, and monthly and yearly reports. Supabase is the whole backend: PostgreSQL 17 with row-level security for seven roles, RPCs, private storage with signed URLs, Realtime and an immutable audit log. It runs only on synthetic data, as the contest required.",
      features: [
        "Android app: 2-second help button with countdown, quick exit with FLAG_SECURE, violence meter and offline directory",
        "Alert queue by priority that rises to high when the person has an active protection order",
        "Single case file with automatic folio, CURP search, duplicate detection and archiving instead of deletion",
        "Seven roles enforced in PostgreSQL with 181 row-level security policies and an immutable audit log",
        "Clinical history filled by voice dictation, agenda with urgency list, and monthly and yearly reports",
        "77 SQL migrations covered by 1,232 pgTAP assertions",
      ],
      github: "https://github.com/YewdielMartinez/violet-code",
      demo: "https://sia-semujeres.vercel.app/",
      year: "2026",
      role: "Full-Stack Developer (team of 6)",
    },
    // 03 — Cogniflow
    {
      title: "Cogniflow",
      description:
        "Personal RAG platform: bring in PDFs, contracts and manuals, ask in plain language and get answers cited down to the file and page.",
      image: "/projects/Cogniflow.jpeg",
      images: ["/projects/CogniflowInicio.png", "/projects/CogniflowCitas.png"],
      tags: ["C#", ".NET", "Python", "LangChain", "LangGraph", "SQL Server", "React"],
      kinds: ["web", "backend", "ai"],
      link: "https://cogniflow-landing-sepia.vercel.app/#como-funciona",
      gridSize: "wide",
      detailedDescription:
        "Cogniflow is the RAG platform I built for my own documents. It gathers PDFs, Word files, contracts, policies and manuals into collections, and answers questions with citations that lead back to the exact file, page and passage. A React and Motion Kit app talks to an ASP.NET Core 9 gateway with SQL Server, which handles JWT authentication, organizations, roles, originals and metadata. A Python service with LangChain and LangGraph runs ingestion and routes each question to retrieval, a structured query, a comparison or a summary, using hybrid search over Chroma and BM25 and streaming the answer with its sources. It works with OpenAI, Azure OpenAI, Groq or Ollama and runs on a single PC for personal use, while keeping each organization's data isolated. Azure Pipelines runs the test suites and a retrieval-quality gate before building and testing the full stack.",
      features: [
        "Streamed answers with citations back to the file, page and source passage",
        "LangGraph router: retrieval, structured query, comparison or summary for each question",
        "Hybrid search with Chroma and BM25, with extracted metadata you can correct and keep across reindexing",
        "ASP.NET Core 9 gateway with SQL Server, JWT, roles and isolated organizations",
        "Works with OpenAI, Azure OpenAI, Groq or Ollama, and runs on your own PC",
        "Azure Pipelines with test suites and an 85 % retrieval-quality gate",
      ],
      demo: "https://cogniflow-landing-sepia.vercel.app/#como-funciona",
      year: "2026",
      role: "Creator & Full-Stack Developer",
    },
    // 04 — MiniPOS
    {
      title: "MiniPOS",
      description:
        "A small but complete point of sale built to teach Domain-Driven Design and Clean Architecture, with a real .NET API and a React frontend.",
      image: "/projects/MiniPOS.jpeg",
      images: ["/projects/MiniPOSCatalogo.png", "/projects/MiniPOSDominio.png"],
      tags: ["C#", ".NET", "DDD", "Clean Architecture", "React", "TypeScript", "EF Core"],
      kinds: ["web", "backend"],
      link: "https://minipos-ddd.vercel.app/#/dashboard",
      gridSize: "wide",
      detailedDescription:
        "MiniPOS is a teaching project: a café point of sale small enough to read end to end and complete enough to show Domain-Driven Design and Clean Architecture working for real. The .NET 9 backend is split into Domain, Application, Infrastructure and Api projects whose dependencies point inward, so the compiler enforces the rule. Aggregates, value objects and domain events hold the business rules, while commands and queries orchestrate them over EF Core and SQLite. In the React 19 frontend you build orders, charge them and cancel them while domain events arrive live, and a rules lab fires nine business rules at the real API to show the status, code and message of each response. The app also includes a 15–20 minute talk on DDD as a built-in slide deck with speaker notes.",
      features: [
        "Domain project with aggregates, value objects, domain services and events, free of external packages",
        "Commands and queries with pipeline behaviors, FluentValidation and ProblemDetails with stable error codes",
        "Rules lab that runs 9 business rules against the live API, concurrent writes included",
        "Live view of the domain events dispatched after each transaction",
        "61 automated tests: 41 unit and 20 integration, covering concurrency and migrations",
        "Built-in DDD talk: 22 slides with speaker notes, printable to PDF",
      ],
      demo: "https://minipos-ddd.vercel.app/#/dashboard",
      year: "2026",
      role: "Creator & Full-Stack Developer",
    },
    // 05 — Yeed
    {
      title: "Yeed",
      description:
        "A collaborative library where Software Engineering students share and rate learning resources, and get recommendations on what to study next.",
      image: "/projects/Yeed.png",
      images: [
        "/projects/YeedLanding.png",
        "/projects/YeedBiblioteca.png",
        "/projects/YeedParaTi.png",
        "/projects/YeedArquitectura.png",
      ],
      tags: ["React", "TypeScript", "Motion Kit", "Express", "Node.js", "AWS", "PostgreSQL"],
      kinds: ["web", "backend"],
      link: "https://d31wijlhugjzy2.cloudfront.net/",
      gridSize: "wide",
      detailedDescription:
        "Software Engineering students also learn on their own, but the resources are scattered and not all of them help. Yeed gathers documents, videos, audio, images and Markdown in one library, lets students rate them from 1 to 5 and recommends what to study next from their topics of interest and their ratings. The topics they follow weigh the most, and every rating adds to or takes away from the topics of that resource, so the list changes as they rate and each suggestion says why it was made. The frontend is built with React 19, TypeScript and Motion Kit, in English and Spanish with light and dark themes; until the API is connected, accounts, ratings and resources are kept in the browser as test data. The Express API runs in a container on EC2 instances in an Auto Scaling group across two availability zones, behind an Application Load Balancer, while CloudFront serves the site from a private S3 bucket and RDS PostgreSQL sits in private subnets, all defined in CloudFormation. Built by a team of two for the Cloud Computing course.",
      features: [
        "Recommendations from topics of interest and ratings, each with the reason it was suggested",
        "Library of documents, videos, audio, images and Markdown with search, filters and sorting by rating or comments",
        "1 to 5 ratings, comments, saved resources, public profiles and resource sharing",
        "AWS in CloudFormation: CloudFront with private S3, ALB, EC2 Auto Scaling across two zones and RDS PostgreSQL in private subnets",
        "Express API as a container image in ECR, with its logs in CloudWatch",
        "14-table PostgreSQL model with foreign keys and CHECK constraints that reject invalid data",
      ],
      github: "https://github.com/PricedTuna/yeed",
      demo: "https://d31wijlhugjzy2.cloudfront.net/",
      year: "2026",
      role: "Co-creator & Full-Stack Developer",
    },
    // 06 — ARES
    {
      title: "ARES",
      description:
        "Intelligent multi-agent system for emergency management: ambulances, fire units and patrols plan routes across a city with BFS, DFS, Dijkstra and A*.",
      image: "/projects/ARES.png",
      images: ["/projects/AresDashboard.png"],
      tags: ["Python", "FastAPI", "React", "TypeScript", "AI", "Motion Kit"],
      kinds: ["web", "backend", "ai"],
      link: "https://ares-emergencias.vercel.app/",
      gridSize: "wide",
      detailedDescription:
        "ARES is an Artificial Intelligence team project that simulates an emergency operations center. Six rational agents — two ambulances, two fire units and two patrols — move across a 30 × 23 urban grid while a coordinator assigns each incident by specialty, priority with aging and route cost. Routes are computed in Python with BFS, DFS, Dijkstra and A* behind a Strategy pattern, and replanned when streets get blocked. The engine runs on FastAPI with a clean layered architecture, and the React + TypeScript interface is built on Motion Kit: dock navigation, menus, multi-step dialogs, toasts, animated counters and selectable themes. The app compares the four algorithms by steps, cost, expanded nodes and compute time, and exports the results to CSV.",
      features: [
        "Six agents (ambulances, fire units, patrols) dispatched by specialty, priority and route cost",
        "BFS, DFS, Dijkstra and A* in Python behind a Strategy pattern, with dynamic replanning around blocked streets",
        "Live SVG city map with start, pause, step and 1×/2×/4× speeds, plus three reproducible scenarios",
        "Algorithm comparison by steps, cost, expanded nodes and compute time, exported to CSV",
        "React + TypeScript interface built on Motion Kit: dock, menus, step dialogs, toasts and themes",
        "23 Python tests and 14 Playwright browser tests; frontend on Vercel, API on Render with Docker",
      ],
      demo: "https://ares-emergencias.vercel.app/",
      github: "https://github.com/YewdielMartinez/ares-emergencias",
      year: "2026",
      role: "Full-Stack Developer (team project)",
    },
    // 07 — Foodero
    {
      title: "Foodero",
      description:
        "React Native app for restaurants: table management, home delivery, product catalog, reports, cash drawer, Mercado Pago subscriptions, and printer integration.",
      image: "/projects/Foodero.jpeg",
      tags: ["React Native", "C#", "PostgreSQL", "Docker", "Tailwind CSS"],
      kinds: ["mobile", "backend"],
      link: "#",
      gridSize: "wide",
      detailedDescription:
        "Foodero is a full-featured restaurant management app built with React Native. I contributed to the UI implementation based on an existing design. The app covers the full operational lifecycle of a restaurant: table management, in-house and delivery sales, product and add-on registration, end-of-day cash drawer closing, subscription billing via Mercado Pago, user role management, and thermal printer integration for receipts.",
      features: [
        "Table management and order tracking",
        "Home delivery and in-house sales flow",
        "Product, complement, and add-on registration",
        "Sales reports and cash drawer closing",
        "Subscription sales with Mercado Pago integration",
        "User management with role-based access",
        "Thermal printer integration for receipts",
      ],
      year: "2024",
      role: "Mobile Developer (UI Implementation)",
    },
    // 08 — PuntoZero Web Hotel
    {
      title: "PuntoZero Web Hotel",
      description:
        "Internal system for hotels to register check-ins and check-outs of tools and equipment across departments.",
      image: "/projects/WebHotel.jpeg",
      tags: ["React", "C#", "Tailwind CSS"],
      kinds: ["web", "backend"],
      link: "#",
      gridSize: "medium",
      detailedDescription:
        "An internal management system developed for hotel operations, tracking the check-in and check-out of tools and equipment across departments. Built with a React frontend, a C# backend, and a clean Tailwind CSS interface designed for daily use by hotel staff.",
      features: [
        "Tool and equipment check-in / check-out tracking",
        "Department-level inventory overview",
        "Staff assignment and activity log",
        "Search and filter by tool, department, or date",
        "Fast, clean interface optimized for daily use",
      ],
      year: "2025",
      role: "Full-Stack Developer",
    },
    // 09 — LOON (formerly TRON)
    {
      title: "LOON",
      description:
        "LLM-Optimized Object Notation: an open-source npm library that serializes JSON, CSV, XML and YAML into a token-efficient format for LLM pipelines.",
      image: "/projects/LOON.jpeg",
      tags: ["TypeScript", "Node.js", "npm", "LLM"],
      kinds: ["library", "ai"],
      link: "https://www.npmjs.com/package/loon-core",
      gridSize: "wide",
      detailedDescription:
        "LOON (LLM-Optimized Object Notation) is a serialization library published on npm as loon-core. It turns structured data — JSON, CSV, XML, YAML and nested trees — into a compact, losslessly reversible format that cuts the tokens spent in LLM prompts and data pipelines. In a real 1,000-row retrieval session it used 64% fewer tokens than JSON and 47% fewer than TOON. It ships with a documentation site and an interactive playground.",
      features: [
        "Three modes: full for storage and transfer, llm for direct model reading, compact for small objects",
        "Lossless round-trip back to the original JSON",
        "Up to ~78% fewer tokens than JSON",
        "Bridges for JSON, CSV, XML, YAML and nested trees",
        "Prompt-cache friendly sessions and a CLI with --stats",
      ],
      demo: "https://tron-landing-page.vercel.app/",
      npm: "https://www.npmjs.com/package/loon-core",
      install: "npm i loon-core",
      year: "2026",
      role: "Creator & Maintainer",
    },
    // 10 — Motion Kit
    {
      title: "Motion Kit",
      description:
        "Motion toolkit published on npm: GSAP recipes, accessible components, 19 themes and optional WebGL effects for vanilla, Astro and React.",
      image: "/projects/MotionKit.jpeg",
      tags: ["TypeScript", "GSAP", "React", "Astro", "npm", "WebGL"],
      kinds: ["library"],
      link: "https://motion-kit-playground.vercel.app/",
      gridSize: "wide",
      detailedDescription:
        "Motion Kit is the animation toolkit behind this portfolio, published on npm as @yewdiel21/motion-kit. Every piece is a framework-agnostic GSAP factory that behaves the same in plain HTML and Astro (data-mk attributes + autoInit), in React and Next.js (hooks and components) and as custom elements. It ships 40 recipes — spring cards, a curved inertia carousel, elastic words, a stretching footer, sortable lists, parallax, marquees and GPU effects such as particle text and liquid image blends — plus 10 accessible components (morphing dialogs, menus, toasts, chat, navigation, steps), CSS controls, 19 themes with light, dark and system modes, and a palette generator. A CLI copies any piece into a project as editable code, and a Claude Code skill applies them on request. Every piece has vanilla and React demos in the public playground.",
      features: [
        "40 motion recipes and 10 accessible components (dialog, menu, toast, chat, navigation…)",
        "Same behaviour in vanilla/Astro (data-mk + autoInit), React/Next.js hooks and custom elements",
        "19 themes with 37 colour roles, light/dark/system modes and a palette generator",
        "Optional WebGL effects with HTML fallback: particle text, liquid blend, matcap, film grain",
        "CLI that copies recipes into any project as editable code, plus a Claude Code skill",
        "Respects prefers-reduced-motion; tested with Vitest and screenshot checks at 1440 and 390 px",
      ],
      demo: "https://motion-kit-playground.vercel.app/",
      github: "https://github.com/YewdielMartinez/motion-kit",
      npm: "https://www.npmjs.com/package/@yewdiel21/motion-kit",
      install: "npm install @yewdiel21/motion-kit gsap",
      year: "2026",
      role: "Creator & Maintainer",
    },
    // 11 — Kayro
    {
      title: "Kayro",
      description:
        "An open-source workspace combining Notion and Obsidian. Create notes, markdown, canvas, kanban, and calendar with bidirectional linking for collaborative work. (In Progress)",
      image: "/projects/Kayro.jpeg",
      images: ["/projects/kayrocap.png"],
      tags: ["Open Source", "Workspace", "Markdown", "In Progress"],
      kinds: ["web"],
      link: "https://kayro-omega.vercel.app/",
      gridSize: "wide",
      detailedDescription:
        "Kayro is an open-source collaborative workspace that merges the best of Notion and Obsidian. It allows you to create notes, write in Markdown, build interactive canvases, insert files, and organize with Kanban boards and calendars. Everything is interconnected using bidirectional linking like Obsidian, providing a powerful, relation-driven environment focused on seamless collaborative work. Currently in development.",
      features: [
        "Markdown-based note taking",
        "Interactive canvas and file attachments",
        "Kanban boards and calendar integration",
        "Bidirectional linking between notes",
        "Open-source and collaborative-focused",
      ],
      demo: "https://kayro-omega.vercel.app/",
      year: "2026",
      role: "Full-Stack Developer",
    },
    // 12 — MedicLife Landing
    {
      title: "MedicLife Landing",
      description:
        "Marketing landing page for the NewMedicLife clinic system. UI/UX focused with GSAP animations, React, and Tailwind.",
      image: "/projects/MedicLife.jpeg",
      tags: ["React", "Tailwind", "GSAP", "UI/UX"],
      kinds: ["web"],
      link: "https://mediclife.vercel.app/",
      gridSize: "wide",
      detailedDescription:
        "A polished marketing landing page built for the NewMedicLife clinic management system. The project focused heavily on UI/UX design principles — clear hierarchy, progressive disclosure, and smooth GSAP-driven scroll animations — to communicate the product's value to medical professionals and clinic administrators.",
      features: [
        "GSAP scroll-triggered entrance animations",
        "Responsive layout optimized for desktop and mobile",
        "UI/UX-first design with clear visual hierarchy",
        "Feature sections, pricing, and CTA blocks",
        "Deployed on Vercel for fast global delivery",
      ],
      demo: "https://mediclife.vercel.app/",
      year: "2025",
      role: "Frontend Developer",
    },
    // 13 — NewMedicLife
    {
      title: "NewMedicLife",
      description:
        "Complete redesign of Medic Life — modernized UI and improved user experience for clinic management.",
      image: "/projects/MedicLife.jpeg",
      images: ["/projects/NewMedicLifecap.png"],
      tags: ["React", "TypeScript", "Tailwind", "MySQL"],
      kinds: ["web"],
      link: "#",
      gridSize: "medium",
      detailedDescription:
        "NewMedicLife is a full redesign of the original Medic Life clinic management system. The project focuses on a modern, intuitive interface that improves the experience for doctors, receptionists, and administrators while keeping all the core features of the original system.",
      features: [
        "Modernized clinic dashboard",
        "Improved appointment scheduling UX",
        "Responsive design for desktop and tablet",
        "Enhanced patient and doctor management",
        "Clean and accessible UI",
      ],
      github: "https://github.com/PricedTuna/newMedicLife",
      year: "2025",
      role: "Full-Stack Developer",
      video: "https://res.cloudinary.com/dp8yf8nxi/video/upload/q_auto,f_mp4/v1773789455/2026-03-17_16-04-07_qrui2b.mp4",
    },
    // 14 — Watchlt
    {
      title: "Watchlt",
      description:
        "Movie comparison app inspired by Apple liquid glass design. Built with React, Firebase, Tailwind, and deployed on Vercel.",
      image: "/projects/WatchLt.jpeg",
      images: ["/projects/WatchLtCap.png"],
      tags: ["React", "Firebase", "Tailwind", "Vercel"],
      kinds: ["web"],
      link: "https://watchlt.vercel.app/dashboard",
      gridSize: "wide",
      detailedDescription:
        "Watchlt is a movie comparison web app that allows users to explore, rate, and compare films in an elegant interface inspired by Apple's liquid glass aesthetic. Developed as a school project, it focuses on design detail and real-time Firebase interactions.",
      features: [
        "Movie comparison system",
        "Dynamic search and filter",
        "Firebase authentication and database",
        "Responsive liquid-glass UI",
        "Deployed on Vercel for global performance",
      ],
      github: "https://github.com/YewdielMartinez/watchlt",
      year: "2025",
      role: "Frontend Developer",
    },
    // 15 — EcoSend
    {
      title: "EcoSend",
      description:
        "24-hour hackathon project that optimizes package delivery logistics with a focus on sustainability.",
      image: "/projects/Ecosend.jpeg",
      tags: ["React", "Firebase", "Tailwind", "Hackathon"],
      kinds: ["web"],
      link: "https://ecoflow-losmochis.vercel.app/",
      gridSize: "wide",
      detailedDescription:
        "Built in 24 hours during a hackathon, EcoSend is a full web solution for managing internal and external delivery logistics with environmental awareness. It connects businesses with drivers optimizing routes to reduce CO₂ emissions.",
      features: [
        "Full delivery management system",
        "Eco-friendly route optimization",
        "Driver and company dashboards",
        "Real-time Firebase synchronization",
        "Responsive UI for web and mobile",
      ],
      github: "https://github.com/YewdielMartinez/ecoflow-losmochis",
      demo: "https://ecoflow-losmochis.vercel.app/",
      year: "2025",
      role: "Frontend Developer",
    },
    // 16 — Medic Life
    {
      title: "Medic Life",
      description:
        "Clinic management system for doctors, patients, and appointments.",
      image: "/projects/MedicLife.jpeg",
      tags: ["PHP", "MySQL", "HTML", "CSS"],
      kinds: ["web", "backend"],
      link: "#",
      gridSize: "small",
      detailedDescription:
        "Medic Life is a complete system for managing clinics. It includes modules for doctors, patients, appointments, and administrative tasks — designed to optimize clinical workflows and record management.",
      features: [
        "Doctor and patient management",
        "Appointment scheduling system",
        "Consultation records and reports",
        "User roles and permissions",
        "Database-driven architecture (MySQL)",
      ],
      github: "https://github.com/PricedTuna/newMedicLife",
      year: "2024",
      role: "Full-Stack Developer",
    },
    // 17 — Venta en Ruta app
    {
      title: "Venta en Ruta app",
      description:
        "Private React Native app for route-based sales, focused on real-time product distribution.",
      image: "/projects/Venta en Ruta.jpeg",
      images: ["/projects/AppMovil.png"],
      tags: ["React Native", "Tailwind", "Mobile"],
      kinds: ["mobile"],
      link: "#",
      gridSize: "medium",
      detailedDescription:
        "A private mobile application for sales on the go, developed for PuntoZeroweb. The app helps manage product routes, clients, and transactions efficiently. The repository is private for confidentiality reasons.",
      features: [
        "Offline-first mobile experience",
        "Route and client tracking",
        "Real-time updates",
        "Responsive mobile UI with Tailwind",
      ],
      year: "2025",
      role: "Mobile Developer",
    },
    // 18 — PuntoZeroweb POS
    {
      title: "PuntoZeroweb POS",
      description:
        "Full-featured web point-of-sale system built at PuntoZeroweb. Handles sales, inventory, and reporting across multiple branches.",
      image: "/projects/PuntoZeroWeb.jpeg",
      tags: ["PHP", "MySQL", "Docker", "HTML", "CSS"],
      kinds: ["web", "backend"],
      link: "#",
      gridSize: "wide",
      detailedDescription:
        "A comprehensive web-based point-of-sale system developed internally at PuntoZeroweb. Built with PHP and MySQL for the backend and containerized with Docker for consistent deployment across environments. Handles real-time sales transactions, inventory tracking, and reporting across multiple store branches.",
      features: [
        "Real-time sales and transaction processing",
        "Inventory tracking with low-stock alerts",
        "Multi-branch reporting and analytics dashboard",
        "Docker-containerized for consistent deployments",
        "Role-based access for cashiers and administrators",
      ],
      year: "2025",
      role: "Full-Stack Developer",
    },
    // 19 — PuntoZeroweb Landing
    {
      title: "PuntoZeroweb Landing",
      description:
        "Marketing landing page for the PuntoZeroweb POS system, presenting its features to potential clients.",
      image: "/projects/Puntozerolandingcap.png",
      tags: ["HTML", "CSS", "JavaScript"],
      kinds: ["web"],
      link: "#",
      gridSize: "small",
      detailedDescription:
        "A marketing landing page designed and built for the PuntoZeroweb point-of-sale system. The goal was to communicate the system's value to potential business clients through a professional, responsive layout with clear feature sections and a strong call-to-action flow.",
      features: [
        "Feature and benefit sections with visual hierarchy",
        "Responsive layout for all screen sizes",
        "Optimized for fast static delivery",
        "Clear call-to-action flow for lead generation",
      ],
      year: "2025",
      role: "Frontend Developer",
    },
    // 20 — PuntoZero Facturación en Línea
    {
      title: "PuntoZero Online Billing",
      description:
        "Collaborative online invoicing platform — contributed frontend development and UI implementation for digital invoice management.",
      image: "/projects/PZWEBFacturacion.jpeg",
      images: ["/projects/Facturacionenlinea1.png", "/projects/Facturacion en linea 2.png"],
      tags: ["React", "TypeScript", "MySQL"],
      kinds: ["web"],
      link: "#",
      gridSize: "medium",
      detailedDescription:
        "A collaborative project for an online billing and invoicing platform. I contributed to the frontend development and UI implementation, building the interface for generating, managing, and tracking invoices digitally for businesses.",
      features: [
        "Digital invoice generation and management",
        "Client and product catalog",
        "Invoice status tracking and history",
        "Clean and intuitive billing interface",
      ],
      year: "2025",
      role: "Frontend Developer (Collaborative)",
    },
  ],

  es: [
    // 00 — Dronte
    {
      title: "Dronte",
      description:
        "Gestor de bases de datos nativo y rápido para Windows hecho en Rust y GPUI para MySQL/MariaDB, PostgreSQL, SQL Server y SQLite: grilla de datos, editor SQL, editor de estructura y diagramas ER en una sola app local.",
      image: "/projects/Dronte.png",
      images: [
        "/projects/DronteTable.png",
        "/projects/DronteQuery.png",
        "/projects/DronteStructure.png",
        "/projects/DronteDiagram.png",
      ],
      naturalShots: true,
      tags: ["Rust", "GPUI", "Windows", "SQL", "MCP", "Motion Kit GPUI"],
      kinds: ["backend", "ai"],
      link: "https://dronte-landing.vercel.app/",
      gridSize: "wide",
      detailedDescription:
        "Dronte es un cliente de bases de datos ligero y pensado para el teclado, al estilo de HeidiSQL, escrito en Rust con GPUI y mi propia librería Motion Kit GPUI. Se conecta a MySQL/MariaDB, PostgreSQL, SQL Server y SQLite, abre en unos 200 ms, usa ~78 MB de memoria privada y 0 % de CPU en reposo, y no tiene cuentas, nube ni telemetría. Un árbol con el esquema en caché alimenta las pestañas de Datos, Estructura, Consulta y Diagrama, con paleta Ctrl+P; la grilla maneja más de 100 000 filas con filtros por columna, formato condicional y totales de selección, y las ediciones quedan como cambios pendientes cuyo SQL generado revisas antes de aplicarlo. El editor SQL tiene autocompletado, formato, historial y sugerencias de nombres ante errores; el editor de estructura muestra cada ALTER antes de ejecutarlo; y el diagrama ER ofrece acomodo automático, foco a N saltos y exportación a SVG. Las conexiones de producción siempre son visibles y abren en solo lectura, las reconexiones nunca repiten una escritura y las columnas sensibles se enmascaran. Se integra con la terminal Selachi: los agentes pueden corregir, explicar o convertir consultas con vista previa y deshacer, se pueden enviar filas a un chat y `dronte --mcp` expone estructura y lecturas acotadas a agentes de IA. El workspace está dividido en 18 crates (drivers, separador SQL, grilla, editor, exportación, ER, importación de HeidiSQL, MCP y puente con Selachi), y cada cambio se valida contra una línea base de rendimiento.",
      features: [
        "App nativa en Rust + GPUI para MySQL/MariaDB, PostgreSQL, SQL Server y SQLite: ~195 ms al primer frame, ~78 MB de RAM y 0 % de CPU en reposo",
        "Grilla virtualizada para más de 100 000 filas con filtros por columna, formato condicional, vista de fila como formulario y copia como IN (...), JSON, Markdown o INSERT",
        "Edición con cambios pendientes y vista previa de ALTER: nada se escribe hasta revisar el SQL generado",
        "Editor SQL con autocompletado, formato, historial, consultas guardadas y sugerencias de nombres; exportación a CSV, JSON, Excel, SQL y más",
        "Diagramas ER con acomodo automático, foco a N saltos, posiciones guardadas y exportación SVG; importa sesiones de HeidiSQL sin leer contraseñas",
        "Puente con Selachi y servidor MCP de solo lectura (1 000 filas, 10 s) para que agentes de IA inspeccionen esquemas, con protección de producción y columnas sensibles enmascaradas",
      ],
      github: "https://github.com/YewdielMartinez/dronte",
      demo: "https://dronte-landing.vercel.app/",
      year: "2026",
      role: "Creador y desarrollador",
    },
    // 00 — Motion Kit GPUI
    {
      title: "Motion Kit GPUI",
      description:
        "Librería nativa de UI en Rust para GPUI con la línea de diseño de Motion Kit: tokens, 3 temas, 67 iconos pixel art, componentes, paneles acoplables y galería interactiva.",
      image: "/projects/MotionKitGpui.png",
      images: [
        "/projects/MotionKitGpuiColores.png",
        "/projects/MotionKitGpuiIconos.png",
        "/projects/MotionKitGpuiButtons.png",
        "/projects/MotionKitGpuiTextField.png",
        "/projects/MotionKitGpuiSelect.png",
        "/projects/MotionKitGpuiPaneles.png",
      ],
      naturalShots: true,
      tags: ["Rust", "GPUI", "Sistema de diseño", "Windows", "Librería UI", "Open Source"],
      kinds: ["library"],
      link: "#",
      gridSize: "wide",
      detailedDescription:
        "Motion Kit GPUI lleva la línea de diseño de Motion Kit a aplicaciones de escritorio nativas en Rust construidas con GPUI (el framework acelerado por GPU de Zed). Extraída de Selachi y mantenida como biblioteca independiente bajo licencia MIT, separa las zonas por tono en lugar de líneas divisorias, usa tarjetas redondeadas flotantes, píldoras grises para el estado activo y un sistema de dos azules (#00AAFF para señal y #005EEB para acciones principales), sin animaciones en reposo para mantener 0 % de CPU. El workspace se divide en cuatro crates: mk_theme (tokens oscuro, claro y OLED, derivación automática del acento, fuentes DM Sans y Geist Mono embebidas, espaciado de 4 px y curvas de movimiento), mk_icons (52 iconos pixel art de 16×16 más 15 de tipo de archivo con AssetSource embebido y pruebas de reglas SVG), mk_ui (botones, pills, TextField y TextArea con IME, Select, Checkbox, RadioGroup, Toggle, Slider, SegmentedControl, Popover, Tooltip, VirtualList, Card, DitherMeter, Spinner, DropZone, texto seleccionable, foco de teclado, sonda de auditoría de maquetación y utilidades de test) y mk_panels (contratos PanelProvider, TabModel y PanelRegistry). Incluye un fork parcheado de gpui 0.2.2 (reloj de frames bajo demanda, texturas de paths perezosas y corrección de medición de texto en filas flex) y mk-gallery, una app exploradora en español e inglés con cambio de tema y acento en vivo y fragmentos de código verificados por el compilador.",
      features: [
        "Cuatro crates modulares en Rust: mk_theme, mk_icons, mk_ui y mk_panels, extraídas de Selachi para cualquier app GPUI",
        "Tokens para modo claro, oscuro y OLED con derivación automática del acento, fuentes DM Sans y Geist Mono embebidas y rejilla de 4 px",
        "67 iconos SVG pixel art de 16×16 sin antialias (52 de UI y 15 de tipo de archivo) en un AssetSource embebido con tests de reglas SVG",
        "Más de 20 componentes interactivos (Button, TextField/TextArea con IME, Select, VirtualList, Popover, DitherMeter, DropZone…), foco de teclado y feature test-support",
        "Fork parcheado de gpui 0.2.2 con reloj de frames bajo demanda (0 % de CPU en reposo), texturas de paths perezosas y corrección de medición de texto en filas flex",
        "App exploradora mk-gallery en español e inglés con cambio de tema y acento en vivo, navegación por teclado y fragmentos de código verificados por el compilador",
      ],
      github: "https://github.com/YewdielMartinez/motion-kit-gpui",
      year: "2026",
      role: "Creador y mantenedor",
    },
    // 01 — Selachi
    {
      title: "Selachi",
      description:
        "Proyecto personal: terminal nativa y ligera para Windows en Rust y GPUI hecha para trabajar con agentes de IA; muestra gasto de tokens, estado de git y PR, chat con agentes y delegación controlada.",
      image: "/projects/Selachi.png",
      images: [
        "/projects/SelachiLanding.png",
        "/projects/SelachiChat.png",
        "/projects/SelachiMapaAgentes.png",
        "/projects/SelachiUso.png",
        "/projects/SelachiGit.png",
        "/projects/SelachiRendimiento.png",
      ],
      naturalShots: true,
      tags: ["Rust", "GPUI", "Windows", "ConPTY", "MCP", "Agentes de IA"],
      kinds: ["ai"],
      link: "https://selachi-landing.vercel.app/",
      gridSize: "wide",
      detailedDescription:
        "Selachi es un proyecto personal que construí para mi propio uso y necesidades diarias: una terminal nativa y ligera para Windows escrita en Rust y GPUI, diseñada para trabajar con agentes de IA. Combina shells reales sobre ConPTY (PowerShell, cmd, Git Bash, WSL) con los paneles que normalmente tenía repartidos entre distintas herramientas. Lee los registros y bases de datos locales de Claude Code, Codex, OpenCode y Antigravity — sin enviar nada a ningún servidor — para mostrar tokens facturables, coste estimado por sesión, día, semana y rama, límites de 5 horas y 7 días, y pronósticos de agotamiento. Además de la terminal, permite chatear en hilos con Claude Code, Codex, OpenCode, Gemini y Antigravity usando la sesión de cada CLI (sin pedir claves de API), gestionar git, checkpoints, worktrees y checks de PR/CI con gh, revisar código y diffs en un visor integrado, y detectar procesos huérfanos o zombis de puerto mediante Job Objects de Windows. A través de un servidor MCP por stdio y el CLI selachi-agent, un agente puede delegar subtareas en otro dentro de worktrees aislados, con techo de permisos, límites de profundidad, concurrencia, tiempo y presupuesto diario de tokens, redacción de secretos, un Mapa de subagentes en vivo y tu aprobación antes de ejecutar comandos o aplicar cambios. Con un parche propio en GPUI para reloj de frames bajo demanda y texturas perezosas, su propio harness de benchmarks mide ~86 MB de RAM privada en reposo y ~236 ms de arranque en Windows. Es software libre (MIT), cuenta con instalador por usuario y sitio de documentación hecho con Astro y Motion Kit.",
      features: [
        "Terminal nativa en Rust + GPUI sobre ConPTY para Windows: ~86 MB de RAM privada en reposo y ~236 ms de arranque (medida frente a Windows Terminal y Warp)",
        "Telemetría local de tokens y coste por sesión, día, semana y rama, con límites de 5 h / 7 días y pronóstico de agotamiento, sin enviar datos a servidores",
        "Terminal y chat en hilos para Claude Code, Codex, OpenCode, Gemini y Antigravity con la sesión de cada CLI y puente chat ↔ terminal",
        "Harness de delegación entre agentes por servidor MCP stdio (8 herramientas) y CLI selachi-agent, con límites, aislamiento en worktrees, perfiles TOML, Mapa de subagentes y aprobaciones",
        "Panel de Git integrado (stage, commit, diffs en línea, checkpoints, worktrees, estado de PR y CI con gh) y gestor de procesos con Job Objects de Windows para huérfanos y zombis de puerto",
        "Visor de código y diffs con plugins de gramática, 5 presets de layout en vivo, paleta de comandos Ctrl+K, bloques OSC 133 y redacción de secretos",
      ],
      github: "https://github.com/YewdielMartinez/selachi",
      demo: "https://selachi-landing.vercel.app/",
      year: "2026",
      role: "Creador y desarrollador (proyecto personal)",
    },
    // 02 — SIA-SEMUJERES
    {
      title: "SIA-SEMUJERES",
      description:
        "Primer lugar en el 2do Hackathon FIM-UAS 2026: conecta la solicitud de auxilio de una mujer desde una app móvil con la gestión de casos de la Secretaría de las Mujeres de Ahome.",
      image: "/projects/SiaSemujeres.jpeg",
      images: [
        "/projects/SiaSemujeresLanding.png",
        "/projects/SiaSemujeresApp.png",
        "/projects/SiaSemujeresTablero.png",
        "/projects/SiaSemujeresEstadisticas.png",
      ],
      tags: ["React", "TypeScript", "Supabase", "PostgreSQL", "Kotlin", "Jetpack Compose", "Motion Kit"],
      kinds: ["web", "backend", "mobile"],
      link: "https://sia-semujeres.vercel.app/",
      gridSize: "wide",
      detailedDescription:
        "Lo construimos en cinco días, en un equipo de seis, para el 2do Hackathon FIM-UAS 2026 en vinculación con la Secretaría de las Mujeres de Ahome (SEMUJERES), donde ganó el primer lugar. Cubre dos ejes del reto: prevención y atención a la violencia, y gestión interna de casos. En una app Android con Kotlin y Jetpack Compose, la usuaria envía una alerta discreta manteniendo presionado el botón de ayuda dos segundos, con cuenta regresiva para cancelar, salida rápida que oculta la pantalla, violentómetro y directorio offline. En el panel web, hecho con React 19, TypeScript, Tailwind y Motion Kit, el personal de trabajo social, psicología y jurídico recibe esas alertas en una cola por prioridad y trabaja sobre un expediente único: datos de la persona agresora, documentos privados, órdenes de protección, canalizaciones, notas de seguimiento por área, historial clínico que se puede dictar por voz, agenda con lista de urgencias e informes mensuales y anuales. Supabase es todo el backend: PostgreSQL 17 con seguridad a nivel de fila para siete roles, RPCs, almacenamiento privado con URLs firmadas, Realtime y bitácora inmutable. Funciona solo con datos sintéticos, como pedía la convocatoria.",
      features: [
        "App Android: botón de ayuda de 2 segundos con cuenta regresiva, salida rápida con FLAG_SECURE, violentómetro y directorio offline",
        "Cola de alertas por prioridad, que sube a alta si la persona tiene una orden de protección vigente",
        "Expediente único con folio automático, búsqueda por CURP, detección de duplicados y archivado en lugar de borrado",
        "Siete roles aplicados en PostgreSQL con 181 políticas de seguridad a nivel de fila y bitácora inmutable",
        "Historial clínico por dictado de voz, agenda con lista de urgencias e informes mensuales y anuales",
        "77 migraciones SQL cubiertas por 1,232 aserciones pgTAP",
      ],
      github: "https://github.com/YewdielMartinez/violet-code",
      demo: "https://sia-semujeres.vercel.app/",
      year: "2026",
      role: "Desarrollador full-stack (equipo de 6)",
    },
    // 03 — Cogniflow
    {
      title: "Cogniflow",
      description:
        "Plataforma RAG personal: reúne PDFs, contratos y manuales, pregunta en lenguaje natural y recibe respuestas citadas con archivo y página.",
      image: "/projects/Cogniflow.jpeg",
      images: ["/projects/CogniflowInicio.png", "/projects/CogniflowCitas.png"],
      tags: ["C#", ".NET", "Python", "LangChain", "LangGraph", "SQL Server", "React"],
      kinds: ["web", "backend", "ai"],
      link: "https://cogniflow-landing-sepia.vercel.app/#como-funciona",
      gridSize: "wide",
      detailedDescription:
        "Cogniflow es la plataforma RAG que construí para mis propios documentos. Reúne PDFs, archivos Word, contratos, políticas y manuales en colecciones, y responde preguntas con citas que llevan al archivo, la página y el pasaje exactos. Una app en React y Motion Kit se comunica con un gateway en ASP.NET Core 9 con SQL Server, que gestiona la autenticación con JWT, organizaciones, roles, originales y metadatos. Un servicio en Python con LangChain y LangGraph ejecuta la ingesta y dirige cada pregunta a recuperación, consulta estructurada, comparación o resumen, con búsqueda híbrida sobre Chroma y BM25 y respuestas en streaming junto con sus fuentes. Funciona con OpenAI, Azure OpenAI, Groq u Ollama y corre en una sola PC para uso personal, manteniendo aislados los datos de cada organización. Azure Pipelines ejecuta las suites de pruebas y un umbral de calidad de recuperación antes de construir y probar el stack completo.",
      features: [
        "Respuestas en streaming con citas al archivo, la página y el pasaje de origen",
        "Router con LangGraph: recuperación, consulta estructurada, comparación o resumen según la pregunta",
        "Búsqueda híbrida con Chroma y BM25, con metadatos extraídos que puedes corregir y conservar al reindexar",
        "Gateway en ASP.NET Core 9 con SQL Server, JWT, roles y organizaciones aisladas",
        "Funciona con OpenAI, Azure OpenAI, Groq u Ollama, y corre en tu propia PC",
        "Azure Pipelines con suites de pruebas y un umbral de calidad de recuperación del 85 %",
      ],
      demo: "https://cogniflow-landing-sepia.vercel.app/#como-funciona",
      year: "2026",
      role: "Creador y desarrollador full-stack",
    },
    // 04 — MiniPOS
    {
      title: "MiniPOS",
      description:
        "Punto de venta pequeño pero completo, hecho para enseñar Domain-Driven Design y Clean Architecture con una API .NET real y un frontend en React.",
      image: "/projects/MiniPOS.jpeg",
      images: ["/projects/MiniPOSCatalogo.png", "/projects/MiniPOSDominio.png"],
      tags: ["C#", ".NET", "DDD", "Clean Architecture", "React", "TypeScript", "EF Core"],
      kinds: ["web", "backend"],
      link: "https://minipos-ddd.vercel.app/#/dashboard",
      gridSize: "wide",
      detailedDescription:
        "MiniPOS es un proyecto para enseñar: un punto de venta de cafetería lo bastante pequeño para leerlo de punta a punta y lo bastante completo para ver Domain-Driven Design y Clean Architecture funcionando de verdad. El backend en .NET 9 se divide en los proyectos Domain, Application, Infrastructure y Api, con dependencias que apuntan hacia adentro, así que el compilador hace cumplir la regla. Los aggregates, value objects y domain events contienen las reglas de negocio, y los commands y queries las orquestan sobre EF Core y SQLite. En el frontend con React 19 armas pedidos, los cobras y los cancelas mientras los domain events llegan en vivo, y un laboratorio lanza nueve reglas de negocio contra la API real para mostrar el status, el código y el mensaje de cada respuesta. La app incluye además una charla de 15 a 20 minutos sobre DDD, como presentación integrada con notas del orador.",
      features: [
        "Proyecto Domain con aggregates, value objects, domain services y eventos, sin paquetes externos",
        "Commands y queries con behaviors de pipeline, FluentValidation y ProblemDetails con códigos de error estables",
        "Laboratorio que ejecuta 9 reglas de negocio contra la API real, incluidas escrituras concurrentes",
        "Vista en vivo de los domain events despachados tras cada transacción",
        "61 pruebas automatizadas: 41 unitarias y 20 de integración, con concurrencia y migraciones",
        "Charla de DDD integrada: 22 diapositivas con notas del orador, imprimible a PDF",
      ],
      demo: "https://minipos-ddd.vercel.app/#/dashboard",
      year: "2026",
      role: "Creador y desarrollador full-stack",
    },
    // 05 — Yeed
    {
      title: "Yeed",
      description:
        "Biblioteca colaborativa donde estudiantes de Ingeniería de Software comparten y califican recursos, y reciben recomendaciones de qué estudiar después.",
      image: "/projects/Yeed.png",
      images: [
        "/projects/YeedLanding.png",
        "/projects/YeedBiblioteca.png",
        "/projects/YeedParaTi.png",
        "/projects/YeedArquitectura.png",
      ],
      tags: ["React", "TypeScript", "Motion Kit", "Express", "Node.js", "AWS", "PostgreSQL"],
      kinds: ["web", "backend"],
      link: "https://d31wijlhugjzy2.cloudfront.net/",
      gridSize: "wide",
      detailedDescription:
        "Quienes estudian Ingeniería de Software aprenden también por su cuenta, pero los recursos están dispersos y no siempre les sirven. Yeed reúne documentos, videos, audio, imágenes y Markdown en una sola biblioteca, deja que los estudiantes los califiquen del 1 al 5 y recomienda qué estudiar según sus temas de interés y sus calificaciones. Los temas que siguen pesan más, y cada calificación suma o resta a los temas de ese recurso, así que la lista cambia a medida que califican y cada sugerencia dice por qué aparece. El frontend está hecho con React 19, TypeScript y Motion Kit, en español e inglés y con tema claro y oscuro; mientras se conecta la API, las cuentas, calificaciones y recursos se guardan en el navegador como datos de prueba. La API en Express corre en un contenedor sobre instancias EC2 de un grupo de escalamiento en dos zonas de disponibilidad, detrás de un Application Load Balancer; CloudFront sirve el sitio desde un bucket S3 privado y RDS PostgreSQL vive en subredes privadas, todo definido en CloudFormation. Lo construimos en un equipo de dos para la materia de Cómputo en la Nube.",
      features: [
        "Recomendaciones según temas de interés y calificaciones, cada una con el motivo por el que aparece",
        "Biblioteca de documentos, videos, audio, imágenes y Markdown con búsqueda, filtros y orden por calificación o comentarios",
        "Calificaciones del 1 al 5, comentarios, guardados, perfiles públicos y recursos compartidos",
        "AWS en CloudFormation: CloudFront con S3 privado, ALB, EC2 Auto Scaling en dos zonas y RDS PostgreSQL en subredes privadas",
        "API en Express como imagen de contenedor en ECR, con sus registros en CloudWatch",
        "Modelo de 14 tablas en PostgreSQL con llaves foráneas y restricciones CHECK que rechazan datos inválidos",
      ],
      github: "https://github.com/PricedTuna/yeed",
      demo: "https://d31wijlhugjzy2.cloudfront.net/",
      year: "2026",
      role: "Cocreador y desarrollador full-stack",
    },
    // 06 — ARES
    {
      title: "ARES",
      description:
        "Sistema multiagente inteligente para la gestión de emergencias: ambulancias, bomberos y patrullas calculan rutas en una ciudad con BFS, DFS, Dijkstra y A*.",
      image: "/projects/ARES.png",
      images: ["/projects/AresDashboard.png"],
      tags: ["Python", "FastAPI", "React", "TypeScript", "IA", "Motion Kit"],
      kinds: ["web", "backend", "ai"],
      link: "https://ares-emergencias.vercel.app/",
      gridSize: "wide",
      detailedDescription:
        "ARES es un proyecto en equipo de Inteligencia Artificial que simula un centro de operaciones de emergencias. Seis agentes racionales — dos ambulancias, dos unidades de bomberos y dos patrullas — se desplazan por una cuadrícula urbana de 30 × 23 mientras un coordinador asigna cada incidente por especialidad, prioridad con envejecimiento y costo de ruta. Las rutas se calculan en Python con BFS, DFS, Dijkstra y A* mediante el patrón Strategy, y se replanifican cuando se bloquean calles. El motor corre sobre FastAPI con una arquitectura por capas, y la interfaz en React + TypeScript está construida con Motion Kit: navegación tipo dock, menús, diálogos por pasos, toasts, contadores animados y temas seleccionables. La aplicación compara los cuatro algoritmos por pasos, costo, nodos expandidos y tiempo de cómputo, y exporta los resultados a CSV.",
      features: [
        "Seis agentes (ambulancias, bomberos, patrullas) asignados por especialidad, prioridad y costo de ruta",
        "BFS, DFS, Dijkstra y A* en Python con patrón Strategy y replanificación ante calles bloqueadas",
        "Mapa urbano SVG en vivo con inicio, pausa, avance por paso y velocidades 1×/2×/4×, más tres escenarios reproducibles",
        "Comparación de algoritmos por pasos, costo, nodos expandidos y tiempo de cómputo, con exportación CSV",
        "Interfaz React + TypeScript construida con Motion Kit: dock, menús, diálogos por pasos, toasts y temas",
        "23 pruebas en Python y 14 pruebas de navegador con Playwright; frontend en Vercel y API en Render con Docker",
      ],
      demo: "https://ares-emergencias.vercel.app/",
      github: "https://github.com/YewdielMartinez/ares-emergencias",
      year: "2026",
      role: "Desarrollador Full-Stack (proyecto en equipo)",
    },
    // 07 — Foodero
    {
      title: "Foodero",
      description:
        "App de gestión para restaurantes: mesas, domicilios, catálogo de productos, reportes, corte de caja, suscripciones con Mercado Pago e impresora.",
      image: "/projects/Foodero.jpeg",
      tags: ["React Native", "C#", "PostgreSQL", "Docker", "Tailwind CSS"],
      kinds: ["mobile", "backend"],
      link: "#",
      gridSize: "wide",
      detailedDescription:
        "Foodero es una app completa de gestión para restaurantes construida con React Native. Contribuí en la implementación del diseño. Cubre el ciclo operativo completo: manejo de mesas, ventas en local y a domicilio, registro de productos, complementos y adicionales, corte de caja, facturación de suscripciones con Mercado Pago, gestión de usuarios por rol e integración con impresora térmica para recibos.",
      features: [
        "Manejo de mesas y seguimiento de pedidos",
        "Flujo de ventas en local y a domicilio",
        "Registro de productos, complementos y adicionales",
        "Reportes de ventas y corte de caja",
        "Venta de suscripciones con Mercado Pago",
        "Gestión de usuarios con control de acceso por rol",
        "Integración con impresora térmica para recibos",
      ],
      year: "2024",
      role: "Desarrollador Móvil (Implementación UI)",
    },
    // 08 — PuntoZero Web Hotel
    {
      title: "PuntoZero Web Hotel",
      description:
        "Sistema interno para hoteles que registra entradas y salidas de herramientas y equipos por departamento.",
      image: "/projects/WebHotel.jpeg",
      tags: ["React", "C#", "Tailwind CSS"],
      kinds: ["web", "backend"],
      link: "#",
      gridSize: "medium",
      detailedDescription:
        "Sistema de gestión interna desarrollado para operaciones hoteleras, que permite registrar la entrada y salida de herramientas y equipos entre departamentos. Construido con React en el frontend, C# en el backend y una interfaz limpia en Tailwind CSS optimizada para el uso diario del personal.",
      features: [
        "Registro de entrada y salida de herramientas por departamento",
        "Vista general del inventario por área",
        "Bitácora de asignaciones y actividad del personal",
        "Búsqueda y filtrado por herramienta, departamento o fecha",
        "Interfaz rápida y clara para uso diario",
      ],
      year: "2025",
      role: "Desarrollador Full-Stack",
    },
    // 09 — LOON (antes TRON)
    {
      title: "LOON",
      description:
        "LLM-Optimized Object Notation: librería open-source en npm que serializa JSON, CSV, XML y YAML a un formato eficiente en tokens para flujos con LLM.",
      image: "/projects/LOON.jpeg",
      tags: ["TypeScript", "Node.js", "npm", "LLM"],
      kinds: ["library", "ai"],
      link: "https://www.npmjs.com/package/loon-core",
      gridSize: "wide",
      detailedDescription:
        "LOON (LLM-Optimized Object Notation) es una librería de serialización publicada en npm como loon-core. Convierte datos estructurados — JSON, CSV, XML, YAML y árboles anidados — en un formato compacto y reversible sin pérdidas que reduce los tokens en prompts y pipelines de datos con LLM. En una sesión real de 1,000 filas usó 64% menos tokens que JSON y 47% menos que TOON. Incluye un sitio de documentación con playground interactivo.",
      features: [
        "Tres modos: full para almacenamiento y transferencia, llm para lectura directa del modelo, compact para objetos pequeños",
        "Ida y vuelta sin pérdidas al JSON original",
        "Hasta ~78% menos tokens que JSON",
        "Puentes para JSON, CSV, XML, YAML y árboles anidados",
        "Sesiones compatibles con caché de prompts y CLI con --stats",
      ],
      demo: "https://tron-landing-page.vercel.app/",
      npm: "https://www.npmjs.com/package/loon-core",
      install: "npm i loon-core",
      year: "2026",
      role: "Creador y mantenedor",
    },
    // 10 — Motion Kit
    {
      title: "Motion Kit",
      description:
        "Kit de animación publicado en npm: recetas GSAP, componentes accesibles, 19 temas y efectos WebGL opcionales para vanilla, Astro y React.",
      image: "/projects/MotionKit.jpeg",
      tags: ["TypeScript", "GSAP", "React", "Astro", "npm", "WebGL"],
      kinds: ["library"],
      link: "https://motion-kit-playground.vercel.app/",
      gridSize: "wide",
      detailedDescription:
        "Motion Kit es el kit de animación detrás de este portfolio, publicado en npm como @yewdiel21/motion-kit. Cada pieza es una factory GSAP independiente del framework que se comporta igual en HTML y Astro (atributos data-mk + autoInit), en React y Next.js (hooks y componentes) y como custom elements. Incluye 40 recetas — tarjetas con resorte, carrusel curvo con inercia, palabras elásticas, footer que se estira, listas reordenables, parallax, marquesinas y efectos en GPU como texto de partículas y mezclas líquidas de imágenes —, 10 componentes accesibles (diálogos que nacen del botón, menús, toasts, chat, navegación, pasos), controles CSS, 19 temas con modos claro, oscuro y sistema, y un generador de paletas. Un CLI copia cualquier pieza a un proyecto como código editable y una skill de Claude Code las aplica a pedido. Cada pieza tiene demos vanilla y React en el playground público.",
      features: [
        "40 recetas de movimiento y 10 componentes accesibles (diálogo, menú, toast, chat, navegación…)",
        "Mismo comportamiento en vanilla/Astro (data-mk + autoInit), hooks de React/Next.js y custom elements",
        "19 temas con 37 roles de color, modos claro/oscuro/sistema y generador de paletas",
        "Efectos WebGL opcionales con respaldo HTML: texto de partículas, mezcla líquida, matcap, grano",
        "CLI que copia recetas a cualquier proyecto como código editable, más una skill de Claude Code",
        "Respeta prefers-reduced-motion; probado con Vitest y capturas a 1440 y 390 px",
      ],
      demo: "https://motion-kit-playground.vercel.app/",
      github: "https://github.com/YewdielMartinez/motion-kit",
      npm: "https://www.npmjs.com/package/@yewdiel21/motion-kit",
      install: "npm install @yewdiel21/motion-kit gsap",
      year: "2026",
      role: "Creador y mantenedor",
    },
    // 11 — Kayro
    {
      title: "Kayro",
      description:
        "Un espacio de trabajo open-source que combina Notion y Obsidian. Permite crear notas, markdown, canvas, kanban y calendarios enfocados en el trabajo colaborativo. (En proceso)",
      image: "/projects/Kayro.jpeg",
      images: ["/projects/kayrocap.png"],
      tags: ["Open Source", "Workspace", "Markdown", "En proceso"],
      kinds: ["web"],
      link: "https://kayro-omega.vercel.app/",
      gridSize: "wide",
      detailedDescription:
        "Kayro es un espacio de trabajo colaborativo open-source que combina lo mejor de Notion y Obsidian. Permite crear notas, escribir en markdown, usar canvas interactivos, insertar archivos y organizar tareas con tableros Kanban y calendarios. Todo está interconectado mediante relaciones bidireccionales tipo Obsidian, ofreciendo un entorno potente enfocado en el trabajo colaborativo. Actualmente en desarrollo.",
      features: [
        "Creación de notas con soporte Markdown",
        "Canvas interactivos e inserción de archivos",
        "Integración de tableros Kanban y calendario",
        "Relaciones bidireccionales entre notas",
        "Enfoque colaborativo y de código abierto",
      ],
      demo: "https://kayro-omega.vercel.app/",
      year: "2026",
      role: "Desarrollador Full-Stack",
    },
    // 12 — MedicLife Landing
    {
      title: "MedicLife Landing",
      description:
        "Landing page de marketing para el sistema de clínicas NewMedicLife. Enfocada en UI/UX con animaciones GSAP, React y Tailwind.",
      image: "/projects/MedicLife.jpeg",
      tags: ["React", "Tailwind", "GSAP", "UI/UX"],
      kinds: ["web"],
      link: "https://mediclife.vercel.app/",
      gridSize: "wide",
      detailedDescription:
        "Landing page de marketing construida para el sistema de gestión de clínicas NewMedicLife. El proyecto se enfocó en principios de UI/UX — jerarquía visual clara, divulgación progresiva y animaciones fluidas con GSAP — para comunicar el valor del producto a profesionales médicos y administradores de clínicas.",
      features: [
        "Animaciones de entrada con GSAP y ScrollTrigger",
        "Diseño responsivo para escritorio y móvil",
        "Diseño UI/UX con jerarquía visual clara",
        "Secciones de funcionalidades, precios y llamadas a la acción",
        "Desplegada en Vercel para entrega global rápida",
      ],
      demo: "https://mediclife.vercel.app/",
      year: "2025",
      role: "Desarrollador Frontend",
    },
    // 13 — NewMedicLife
    {
      title: "NewMedicLife",
      description:
        "Rediseño completo de Medic Life — interfaz modernizada y mejor experiencia de usuario para clínicas.",
      image: "/projects/MedicLife.jpeg",
      images: ["/projects/NewMedicLifecap.png"],
      tags: ["React", "TypeScript", "Tailwind", "MySQL"],
      kinds: ["web"],
      link: "#",
      gridSize: "medium",
      detailedDescription:
        "NewMedicLife es un rediseño completo del sistema original Medic Life. El proyecto se centra en una interfaz moderna e intuitiva que mejora la experiencia de médicos, recepcionistas y administradores, manteniendo todas las funciones esenciales del sistema original.",
      features: [
        "Dashboard clínico modernizado",
        "UX mejorada para agendar citas",
        "Diseño responsivo para escritorio y tablet",
        "Gestión mejorada de pacientes y médicos",
        "Interfaz limpia y accesible",
      ],
      github: "https://github.com/PricedTuna/newMedicLife",
      year: "2025",
      role: "Desarrollador Full-Stack",
      video: "https://res.cloudinary.com/dp8yf8nxi/video/upload/q_auto,f_mp4/v1773789455/2026-03-17_16-04-07_qrui2b.mp4",
    },
    // 14 — Watchlt
    {
      title: "Watchlt",
      description:
        'Aplicación de comparación de películas inspirada en el diseño "liquid glass" de Apple. Desarrollada con React, Firebase, Tailwind y desplegada en Vercel.',
      image: "/projects/WatchLt.jpeg",
      images: ["/projects/WatchLtCap.png"],
      tags: ["React", "Firebase", "Tailwind", "Vercel"],
      kinds: ["web"],
      link: "https://watchlt.vercel.app/dashboard",
      gridSize: "wide",
      detailedDescription:
        "Watchlt es una aplicación web para comparar películas que permite explorar, calificar y comparar filmes dentro de una interfaz moderna inspirada en el estilo liquid glass de Apple. Proyecto académico enfocado en diseño y funcionalidad en tiempo real con Firebase.",
      features: [
        "Comparador de películas",
        "Búsqueda y filtrado dinámico",
        "Autenticación y base de datos con Firebase",
        "Interfaz responsiva con diseño liquid glass",
        "Despliegue optimizado en Vercel",
      ],
      github: "https://github.com/YewdielMartinez/watchlt",
      year: "2024",
      role: "Desarrollador Frontend",
    },
    // 15 — EcoSend
    {
      title: "EcoSend",
      description:
        "Proyecto desarrollado en un hackatón de 24 h que optimiza la logística de envíos con enfoque sostenible.",
      image: "/projects/Ecosend.jpeg",
      tags: ["React", "Firebase", "Tailwind", "Hackathon"],
      kinds: ["web"],
      link: "https://ecoflow-losmochis.vercel.app/",
      gridSize: "wide",
      detailedDescription:
        "Construido en un hackatón de 24 horas, EcoSend resuelve la gestión de envíos y repartos, promoviendo rutas eficientes y sostenibles. Permite a negocios administrar repartidores internos o conectar con externos para reducir emisiones.",
      features: [
        "Gestión completa de envíos y repartidores",
        "Optimización ecológica de rutas",
        "Panel de control para empresas y repartidores",
        "Sincronización en tiempo real con Firebase",
        "Interfaz responsiva y moderna",
      ],
      github: "https://github.com/YewdielMartinez/ecoflow-losmochis",
      demo: "https://ecoflow-losmochis.vercel.app/",
      year: "2024",
      role: "Desarrollador Frontend",
    },
    // 16 — Medic Life
    {
      title: "Medic Life",
      description:
        "Sistema de gestión de consultorios médicos con control de pacientes, citas y médicos.",
      image: "/projects/MedicLife.jpeg",
      tags: ["PHP", "MySQL", "HTML", "CSS"],
      kinds: ["web", "backend"],
      link: "https://github.com/PricedTuna/newMedicLife",
      gridSize: "small",
      detailedDescription:
        "Medic Life es un sistema integral de gestión para consultorios médicos. Permite administrar doctores, pacientes, citas y consultas, agilizando la gestión administrativa y clínica.",
      features: [
        "Gestión de médicos y pacientes",
        "Agenda de citas médicas",
        "Historial de consultas",
        "Roles de usuario y permisos",
        "Interfaz clara y funcional",
      ],
      github: "https://github.com/PricedTuna/newMedicLife",
      year: "2024",
      role: "Desarrollador Full-Stack",
    },
    // 17 — Venta en Ruta app
    {
      title: "Venta en Ruta app",
      description:
        "App móvil privada para ventas en ruta desarrollada con React Native y Tailwind.",
      image: "/projects/Venta en Ruta.jpeg",
      images: ["/projects/AppMovil.png"],
      tags: ["React Native", "Tailwind", "Mobile"],
      kinds: ["mobile"],
      link: "#",
      gridSize: "medium",
      detailedDescription:
        "Aplicación móvil privada de PuntoZeroweb para gestionar ventas y rutas de distribución. Incluye seguimiento de clientes y productos. El repositorio no está disponible públicamente por confidencialidad.",
      features: [
        "Gestión de rutas y clientes",
        "Actualización en tiempo real",
        "Interfaz moderna con Tailwind",
        "Optimizada para uso offline",
      ],
      year: "2025",
      role: "Desarrollador Móvil",
    },
    // 18 — PuntoZeroweb POS
    {
      title: "PuntoZeroweb POS",
      description:
        "Sistema de punto de venta web desarrollado en PuntoZeroweb. Maneja ventas, inventario y reportes en múltiples sucursales.",
      image: "/projects/PuntoZeroWeb.jpeg",
      tags: ["PHP", "MySQL", "Docker", "HTML", "CSS"],
      kinds: ["web", "backend"],
      link: "#",
      gridSize: "wide",
      detailedDescription:
        "Sistema integral de punto de venta web desarrollado internamente en PuntoZeroweb. Construido con PHP y MySQL en el backend y contenerizado con Docker para despliegues consistentes. Gestiona transacciones de venta en tiempo real, control de inventario y reportes por sucursal.",
      features: [
        "Procesamiento de ventas y transacciones en tiempo real",
        "Control de inventario con alertas de stock bajo",
        "Panel de reportes por sucursal",
        "Contenerizado con Docker para despliegues uniformes",
        "Acceso por roles: cajeros y administradores",
      ],
      year: "2025",
      role: "Desarrollador Full-Stack",
    },
    // 19 — PuntoZeroweb Landing
    {
      title: "PuntoZeroweb Landing",
      description:
        "Landing page de marketing para el sistema POS de PuntoZeroweb, presentando sus funcionalidades a clientes potenciales.",
      image: "/projects/Puntozerolandingcap.png",
      tags: ["HTML", "CSS", "JavaScript"],
      kinds: ["web"],
      link: "#",
      gridSize: "small",
      detailedDescription:
        "Landing page de marketing diseñada y desarrollada para el sistema de punto de venta de PuntoZeroweb. El objetivo fue comunicar el valor del sistema a clientes empresariales potenciales mediante un diseño profesional y responsivo con secciones de características y un flujo de llamada a la acción claro.",
      features: [
        "Secciones de funcionalidades y beneficios con jerarquía visual",
        "Diseño responsivo para todos los dispositivos",
        "Optimizada para carga rápida",
        "Flujo de llamada a la acción para captación de clientes",
      ],
      year: "2025",
      role: "Desarrollador Frontend",
    },
    // 20 — PuntoZero Facturación en Línea
    {
      title: "PuntoZero Facturación en Línea",
      description:
        "Plataforma colaborativa de facturación online — aporté en el desarrollo frontend e implementación de la interfaz para gestión de facturas digitales.",
      image: "/projects/PZWEBFacturacion.jpeg",
      images: ["/projects/Facturacionenlinea1.png", "/projects/Facturacion en linea 2.png"],
      tags: ["React", "TypeScript", "MySQL"],
      kinds: ["web"],
      link: "#",
      gridSize: "medium",
      detailedDescription:
        "Proyecto colaborativo de una plataforma de facturación en línea. Contribuí en el desarrollo frontend e implementación de la interfaz, construyendo el sistema para generar, gestionar y dar seguimiento a facturas digitales para empresas.",
      features: [
        "Generación y gestión de facturas digitales",
        "Catálogo de clientes y productos",
        "Seguimiento del estado de facturas e historial",
        "Interfaz de facturación limpia e intuitiva",
      ],
      year: "2025",
      role: "Desarrollador Frontend (Colaborativo)",
    },
  ],
};
