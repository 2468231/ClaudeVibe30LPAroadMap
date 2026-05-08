import { useState } from "react";

const sections = [
  {
    id: "dsa",
    emoji: "🧠",
    title: "DSA & Problem Solving",
    color: "#FF6B35",
    content: [
      {
        heading: "Phase 1 — Foundation (Months 1–2)",
        items: [
          "Arrays & Strings: prefix sums, sliding window, two pointers, kadane's, sorting tricks",
          "Linked Lists: reversal, cycle detection (Floyd's), merge, clone with random pointer",
          "Stacks & Queues: monotonic stack, next greater element, LRU using deque",
          "Recursion & Backtracking: subsets, permutations, N-queens, sudoku solver",
          "Binary Search: on answer, rotated arrays, search in 2D matrix",
          "Solve 150–200 LeetCode Easy/Medium in these topics before moving on",
        ],
      },
      {
        heading: "Phase 2 — Intermediate (Months 3–4)",
        items: [
          "Trees: BFS/DFS, diameter, LCA, zigzag, path sum, flatten, serialize/deserialize",
          "Binary Search Trees: validate, kth smallest, recover BST",
          "Heaps & Priority Queues: top-K elements, merge K lists, median stream",
          "Graphs: BFS/DFS, cycle detection, Dijkstra's, Bellman-Ford, Topological Sort, Union-Find",
          "Dynamic Programming: Knapsack, LCS, LIS, matrix DP, interval DP, digit DP",
          "Target: 100–150 Medium problems, start touching Hards (aim for 30–50 Hards total)",
        ],
      },
      {
        heading: "Phase 3 — Advanced (Months 5–6)",
        items: [
          "Tries: word search, prefix autocomplete, XOR problems",
          "Segment Trees & Fenwick Trees: range queries, point updates (important for SDE-2 but good to know)",
          "Greedy: interval scheduling, activity selection, jump game patterns",
          "Bit Manipulation: XOR tricks, counting bits, subsets using bitmask",
          "Advanced Graphs: Kruskal's, Prim's, SCC, bridges & articulation points",
          "Key patterns: Sliding window, Two pointers, Fast-slow pointers, Merge intervals, Cyclic sort, BFS on matrix, 0/1 BFS, Backtracking template",
        ],
      },
      {
        heading: "LeetCode Strategy — The Numbers Game",
        items: [
          "Total target: 350–450 problems (Easy: 100, Medium: 250, Hard: 50–80)",
          "Don't solve randomly — follow topic-wise order for the first 250 problems",
          "After 250: switch to company-wise lists (Google, Amazon, Microsoft on LC Premium or GFG)",
          "Medium problems are the CORE of every FAANG interview — master them",
          "Hard problems: only after you can solve 70%+ Mediums in under 25 minutes",
          "Competitive Programming: NOT mandatory for product companies, but Codeforces Div 2 (A–C) builds speed; LeetCode contests weekly are sufficient",
          "Revision system: Tag unsolved problems, revisit every 2 weeks, maintain a notes doc for each pattern",
        ],
      },
      {
        heading: "Interview Coding Patterns (Must Know)",
        items: [
          "Sliding Window (variable & fixed): max substring, anagram detection",
          "Two Pointers: 3Sum, trapping rain water, container with most water",
          "Island/Matrix BFS: number of islands, word ladder, shortest path in maze",
          "Tree path problems: path sum, lowest common ancestor",
          "DP on strings: edit distance, wildcard matching, palindrome partitioning",
          "Monotonic stack: largest rectangle in histogram, stock span",
          "Interval merge & scheduling: meeting rooms, job sequencing",
          "Backtracking template: result[], choose, explore, unchoose",
        ],
      },
    ],
  },
  {
    id: "mern",
    emoji: "💻",
    title: "MERN Stack Roadmap",
    color: "#00D4AA",
    content: [
      {
        heading: "Frontend — React (Production Level)",
        items: [
          "Core React: JSX, hooks (useState, useEffect, useRef, useMemo, useCallback, useContext), custom hooks",
          "State Management: Redux Toolkit (RTK Query for API calls), Zustand for lightweight state — know both",
          "Performance: React.memo, code splitting (React.lazy + Suspense), virtualization (react-window)",
          "Routing: React Router v6 — nested routes, protected routes, dynamic routes, loaders",
          "Form handling: React Hook Form + Zod for validation",
          "UI: Tailwind CSS + Radix UI or shadcn/ui — build design systems from scratch too",
          "Testing: Jest + React Testing Library — write unit and integration tests",
          "TypeScript: MANDATORY — type everything, generics, utility types, discriminated unions",
          "Build tools: Vite, Webpack basics, module bundling concepts",
          "Next.js: SSR, SSG, ISR, App Router, Server Components — essential for product companies",
        ],
      },
      {
        heading: "Backend — Node.js + Express (Production Level)",
        items: [
          "Node.js core: Event loop, streams, buffers, fs/path modules, worker threads basics",
          "Express.js: Middleware architecture, error handling middleware, router modularization",
          "REST API design: proper status codes, versioning (/api/v1), HATEOAS basics",
          "Database: MongoDB with Mongoose (indexes, aggregation pipeline, transactions) + SQL (PostgreSQL with Prisma/Sequelize)",
          "Caching: Redis — session storage, rate limiting, caching expensive queries",
          "Message Queues: BullMQ or RabbitMQ basics — async job processing",
          "File uploads: Multer + AWS S3 or Cloudinary integration",
          "Email: Nodemailer + SendGrid/Resend",
          "Real-time: Socket.io — rooms, namespaces, broadcasting",
          "API validation: Zod or Joi for request validation on every endpoint",
        ],
      },
      {
        heading: "Authentication & Security",
        items: [
          "JWT: access + refresh token rotation strategy, short-lived access tokens (15 min), httpOnly cookies for refresh",
          "OAuth 2.0: Google/GitHub login via Passport.js or NextAuth.js",
          "Password security: bcrypt hashing, salting rounds",
          "OWASP Top 10: SQL injection, XSS, CSRF protection (csurf or SameSite cookies), IDOR prevention",
          "Rate limiting: express-rate-limit + Redis sliding window",
          "Helmet.js: security headers (CSP, X-Frame-Options, HSTS)",
          "Input sanitization: DOMPurify on frontend, sanitize-html on backend",
          "API keys: proper rotation, scoping, never in frontend code",
          "HTTPS everywhere, secure cookie flags, CORS configuration",
          "Role-based access control (RBAC): implement from scratch in one project",
        ],
      },
      {
        heading: "Scalable Backend Architecture",
        items: [
          "Layered architecture: Routes → Controllers → Services → Repository → Database (separation of concerns)",
          "Microservices basics: when to split, inter-service communication (REST or gRPC), API Gateway pattern",
          "Database design: normalization, indexing strategy, query optimization, connection pooling (pgBouncer for PG)",
          "Horizontal scaling: stateless servers, load balancing concepts (Nginx round-robin, sticky sessions)",
          "CDN: Cloudflare for static assets, edge caching strategies",
          "Containerization: Docker — Dockerfile, docker-compose for local dev, multi-stage builds",
          "CI/CD: GitHub Actions — lint, test, build, deploy pipeline",
          "Cloud: AWS basics (EC2, S3, RDS, Lambda, CloudFront) or GCP/Azure — get one certification",
          "Monitoring: logging with Winston/Pino, APM with Datadog or New Relic basics, health check endpoints",
          "API documentation: Swagger/OpenAPI spec — auto-generate from code",
        ],
      },
      {
        heading: "Production-Level Skills",
        items: [
          "Environment management: .env files, dotenv, never commit secrets, use secrets manager in prod",
          "Error tracking: Sentry integration — error boundaries on frontend, uncaught exceptions on backend",
          "Database migrations: Flyway / Prisma migrate — version controlled schema changes",
          "Feature flags: LaunchDarkly or simple DB-based flags",
          "Graceful shutdown: handle SIGTERM, drain connections before exiting",
          "Load testing: k6 or Artillery — know how your API behaves under 10x traffic",
          "Web performance: Core Web Vitals, Lighthouse score > 90, lazy loading, image optimization",
          "Accessibility (a11y): WCAG 2.1 basics — important for MNCs",
          "GraphQL basics: Apollo Server, resolvers, queries vs mutations — good to know for Adobe/Razorpay",
        ],
      },
    ],
  },
  {
    id: "cs",
    emoji: "📚",
    title: "Core CS Subjects",
    color: "#7B61FF",
    content: [
      {
        heading: "DBMS — What Interviewers Ask",
        items: [
          "ACID properties with real examples (what breaks atomicity? what is dirty read?)",
          "Normalization: 1NF to BCNF with examples, when to denormalize (and why in NoSQL)",
          "Indexing: B-tree vs B+ tree, clustered vs non-clustered, composite index order matters",
          "SQL: joins (inner/left/right/full), subqueries, window functions (ROW_NUMBER, RANK, LAG/LEAD), CTEs",
          "Transactions: isolation levels (read uncommitted → serializable), deadlocks, two-phase locking",
          "CAP theorem: Consistency vs Availability tradeoff in distributed systems",
          "NoSQL: when to use MongoDB vs Redis vs Cassandra, eventual consistency",
          "Favorite interview questions: Find Nth highest salary, duplicate rows, running total, employees earning more than manager",
        ],
      },
      {
        heading: "Operating Systems — What Interviewers Ask",
        items: [
          "Process vs Thread: context switching cost, shared memory in threads, PCB structure",
          "Scheduling algorithms: FCFS, SJF, Round Robin, Priority — be able to draw Gantt charts",
          "Synchronization: race condition, mutex, semaphore (counting vs binary), monitors",
          "Deadlock: necessary conditions (CHON), prevention vs avoidance (Banker's algorithm), detection",
          "Memory management: paging vs segmentation, page replacement (LRU, FIFO, Optimal), TLB, thrashing",
          "Virtual memory: demand paging, page fault handling, copy-on-write",
          "File systems: inode, directory structure, journaling, FAT vs ext4",
          "IPC: pipes, message queues, shared memory, signals — relate to Node.js child_process",
        ],
      },
      {
        heading: "Computer Networks — What Interviewers Ask",
        items: [
          "OSI vs TCP/IP model: which layer does HTTP/DNS/TLS live in?",
          "TCP vs UDP: 3-way handshake, congestion control (slow start, AIMD), connection teardown (4-way)",
          "HTTP deep dive: HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC), keep-alive, pipelining, multiplexing",
          "HTTPS & TLS: certificate chain, handshake, symmetric vs asymmetric encryption",
          "DNS: recursive vs iterative resolution, TTL, A/AAAA/CNAME/MX records, CDN CNAME flattening",
          "REST vs WebSocket vs SSE vs gRPC: when to use which — give system design examples",
          "Cookies vs localStorage vs sessionStorage: security implications (httpOnly, secure, SameSite)",
          "Load balancing: L4 vs L7, round-robin, consistent hashing (important for distributed caching)",
          "CORS: preflight requests, why it exists, how to configure correctly",
        ],
      },
      {
        heading: "OOPs — What Interviewers Ask",
        items: [
          "4 pillars with real-world analogies AND code examples in JS/Java/Python",
          "Abstraction: hiding implementation, using interfaces/abstract classes",
          "Encapsulation: private fields, getters/setters, data hiding — relate to JS closures",
          "Inheritance: IS-A relationship, super() calls, method overriding, diamond problem (multiple inheritance)",
          "Polymorphism: compile-time (overloading) vs runtime (overriding), dynamic dispatch",
          "SOLID principles: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion — give a code refactoring example for each",
          "Design Patterns (most asked): Singleton, Factory, Observer, Strategy, Decorator, Proxy, Adapter",
          "In JavaScript specifically: prototype chain, class syntax vs prototype, mixins, composition over inheritance",
        ],
      },
    ],
  },
  {
    id: "projects",
    emoji: "🚀",
    title: "Projects That Stand Out",
    color: "#F59E0B",
    content: [
      {
        heading: "Tier 1 Projects (FAANG-level Resume)",
        items: [
          "Distributed URL Shortener: custom aliases, analytics dashboard, rate limiting, Redis caching, geo-routing — deploy with Docker + Nginx",
          "Real-time Collaborative Code Editor: Socket.io rooms, operational transformation (or CRDT basics), syntax highlighting, live cursor, code execution via Judge0 API",
          "Full-Stack E-commerce with Microservices: product service, order service, payment service (Razorpay/Stripe), inventory management, email notifications via BullMQ",
          "AI-Powered Resume Analyzer: PDF upload, Claude/OpenAI API for analysis, ATS score, skill gap analysis, PDF report generation — this literally gets you interviews",
          "System Design Visualizer: interactive diagrams explaining load balancing, caching, CAP theorem — shows depth of knowledge, gets GitHub stars",
        ],
      },
      {
        heading: "AI + MERN Project Ideas (High Impact in 2026)",
        items: [
          "AI Code Reviewer: GitHub webhook → analyze PR diff → post AI review comments → show dashboard of code quality trends",
          "Smart Interview Prep Platform: AI generates questions based on JD, records audio answer, transcribes, gives feedback — uses Web Speech API + LLM",
          "RAG-based Documentation Chat: upload any PDF/docs, chunk + embed with pgvector/Pinecone, query with Claude/OpenAI, stream response — used in every startup now",
          "AI-Powered SaaS Boilerplate: Auth + billing (Stripe) + AI feature + dashboard + admin panel — shows you can build production SaaS",
          "Developer Portfolio with AI: AI chatbot that answers questions about you using your resume as context — memorable and unique",
        ],
      },
      {
        heading: "How to Structure GitHub Repositories",
        items: [
          "README.md: project banner image, tech stack badges, live demo link, features list, architecture diagram (draw.io or Excalidraw), local setup instructions, API docs link",
          "Folder structure: follow industry conventions (src/controllers, src/services, src/routes), not random files in root",
          "Environment: .env.example committed (never .env), document every environment variable",
          "Code quality: ESLint + Prettier configured, Husky pre-commit hooks, no console.log in production code",
          "Testing: at least 10–15 unit tests, CI badge showing tests pass",
          "Commits: conventional commits (feat:, fix:, chore:) — shows professionalism",
          "Issues & PRs: use GitHub Issues for feature tracking, show you work like a team even solo",
          "Deploy: every project MUST have a live link (Vercel for frontend, Railway/Render for backend, Supabase for DB)",
        ],
      },
      {
        heading: "What Makes a Project Interview-Ready",
        items: [
          "Can you explain every line of code? Interviewers WILL drill into your project",
          "Does it solve a real problem? Not another todo app, not another clone without a twist",
          "Did you handle edge cases? What happens when the server crashes? How do you handle retries?",
          "Does it have observability? Logging, error tracking, health endpoints",
          "Can you draw the architecture? Be ready to whiteboard your own project's design",
          "Is there a technical blog/article about it? Dev.to or Medium article doubles your reach",
          "GitHub stars matter but aren't everything — quality over quantity always",
        ],
      },
    ],
  },
  {
    id: "resume",
    emoji: "📄",
    title: "Resume Building",
    color: "#EC4899",
    content: [
      {
        heading: "How Top Fresher Resumes Look",
        items: [
          "1 page STRICTLY — no exceptions for freshers, use every inch wisely",
          "Clean single-column or two-column layout with good whitespace — Jake's Resume template on Overleaf is gold",
          "No photos, no graphics, no pie charts of skills — these confuse ATS",
          "Font: 10–12pt, professional (Calibri, Garamond, Computer Modern) — nothing flashy",
          "Order: Contact → Summary (optional) → Skills → Experience/Internships → Projects → Education → Achievements",
          "Quantify EVERYTHING: 'Reduced API response time by 40%' beats 'Improved performance'",
          "GitHub and LinkedIn profile links — both must be active and professional",
        ],
      },
      {
        heading: "Skills Section",
        items: [
          "Languages: JavaScript (TypeScript), Python, Java, C++ — list only what you can be interviewed on",
          "Frontend: React.js, Next.js, Redux Toolkit, Tailwind CSS, HTML5, CSS3",
          "Backend: Node.js, Express.js, REST APIs, GraphQL (if you know it)",
          "Databases: MongoDB, PostgreSQL, Redis, MySQL",
          "DevOps & Tools: Docker, Git, GitHub Actions, AWS (S3/EC2), Linux",
          "CS Concepts: DSA, System Design, OOPs, DBMS, OS, Computer Networks",
          "DO NOT list: MS Office, Photoshop, Canva, languages you barely know",
        ],
      },
      {
        heading: "Projects Section (Most Important for Freshers)",
        items: [
          "Format: Project Name | Tech Stack | Live Link | GitHub Link",
          "3–4 bullet points per project: what it does, key technical challenge solved, scale/impact",
          "Use action verbs: Built, Designed, Implemented, Optimized, Architected, Integrated",
          "Example: 'Built a real-time collaborative editor using Socket.io supporting 500+ concurrent users with operational transformation for conflict resolution'",
          "Never say 'I made a website for...' — always lead with the technical achievement",
          "Include metrics even if estimated: 'Handles 1000 req/sec', 'Lighthouse score 95+', '40% reduction in load time'",
        ],
      },
      {
        heading: "ATS Optimization & Common Mistakes",
        items: [
          "ATS tip: use keywords from the job description — 'React.js' not just 'React', 'Node.js' not just 'Node'",
          "Submit as PDF unless specifically asked for Word",
          "No tables, no text boxes, no columns in some formats — parse test your resume on Resume Worded",
          "Common mistake 1: Listing skills you can't back up in interviews — instant red flag",
          "Common mistake 2: Generic bullet points with no numbers ('Worked on features')",
          "Common mistake 3: GPA below 7.0 hidden badly — if it's below 7, boost your projects section",
          "Common mistake 4: Job description mismatch — tailor your resume per company, not one-size-fits-all",
          "Common mistake 5: Bad GitHub — if it's on your resume, the interviewer WILL check it",
        ],
      },
    ],
  },
  {
    id: "offcampus",
    emoji: "🎯",
    title: "Off-Campus Strategy",
    color: "#06B6D4",
    content: [
      {
        heading: "How to Apply Effectively",
        items: [
          "Job boards to use daily: LinkedIn (set alert for 'Software Engineer' 'SDE' 'Fresher' 'New Grad'), Naukri, Instahyre, AngelList/Wellfound (for startups), company career pages directly",
          "Apply within 24–48 hours of a posting — referrals aside, early applicants are seen first",
          "Target companies in waves: Tier 1 (Google, Microsoft, Amazon) + Tier 2 (Adobe, PayPal, Walmart) + Tier 3 (Razorpay, PhonePe, Flipkart) simultaneously",
          "Keep a spreadsheet: company, role, applied date, status, referral contact, next step",
          "Track opening cycles: most MNCs open off-campus drives Aug–Nov and Jan–Mar — plan around this",
          "Apply to 50–100 companies, expect 5–10 OAs, 2–5 interviews — numbers game is real",
        ],
      },
      {
        heading: "Referral Strategy (Game Changer)",
        items: [
          "A referral can skip resume screening completely — it's not unfair, it's how hiring works",
          "Find alumni from your college at target companies on LinkedIn — search '[Your College] [Company]'",
          "Message template: Be specific about the role, show you've done your research, keep it under 100 words, don't beg — show value",
          "Referral ask template: 'Hi [Name], I'm a final-year CSE student from [College]. I've been working on [relevant project/skill]. I see you're at [Company] — would you be open to a quick chat about the team culture? If my profile fits, I'd be grateful for a referral for [Role Link].'",
          "Attend hackathons, open source meetups, company tech talks — in-person connections convert better",
          "LinkedIn connections: connect with 5–10 engineers at target companies per week, engage with their posts first before DMing",
        ],
      },
      {
        heading: "LinkedIn Optimization",
        items: [
          "Headline: 'Full Stack Developer | MERN Stack | DSA | Building [Project Name]' — not 'Looking for opportunities'",
          "Profile photo: professional, good lighting, smiling — matters more than you think",
          "About section: tell your story in 3 sentences — what you build, what you're passionate about, what you're looking for",
          "Featured section: pin your best project, a coding achievement, or a technical article",
          "Post content: share your project progress, learnings, contest results — consistency builds visibility",
          "500+ connections target: connect with seniors, engineers, recruiters in your target companies",
          "Get 3+ skill endorsements for React, Node.js, DSA from professors or project collaborators",
          "Turn on 'Open to Work' (visible to recruiters only initially) with specific role titles and locations",
        ],
      },
      {
        heading: "OA (Online Assessment) Preparation",
        items: [
          "Most OAs are 2 DSA problems in 60–90 minutes — medium difficulty is the baseline",
          "Practice on HackerRank, HackerEarth, CodeSignal — different platforms have different UIs",
          "Time management: spend max 15 min on problem 1, if stuck, switch — a half-solved problem 2 beats zero on both",
          "Test cases: always test edge cases manually (empty input, single element, MAX values)",
          "Some OAs have MCQs on CS concepts (OS, DBMS, Networks, aptitude) — revise these",
          "Proctored OAs: clean desk, stable internet, camera test beforehand — don't get disqualified for technical issues",
          "Post-OA: the bar is usually top 30–50% proceed — consistent practice > cramming",
        ],
      },
    ],
  },
  {
    id: "interviews",
    emoji: "🎤",
    title: "Interview Preparation",
    color: "#10B981",
    content: [
      {
        heading: "Coding Rounds",
        items: [
          "Think out loud ALWAYS — interviewers want to see your problem-solving process, not just the answer",
          "Before coding: clarify input/output, ask about constraints, discuss approach, get a nod before coding",
          "Start with brute force, state its complexity, then optimize — never jump to optimal without explanation",
          "Write clean code: meaningful variable names, helper functions, comments on non-obvious logic",
          "Time/Space complexity for EVERY solution — if you can't state this, it hurts you significantly",
          "Test your solution with the example, then an edge case, then a large case while talking",
          "If you're stuck: think about similar problems, try a smaller example, think about what data structure fits, ask for a hint gracefully",
        ],
      },
      {
        heading: "Machine Coding Rounds (Very Important for Product Companies)",
        items: [
          "90–120 minute round: build a working feature/mini-application with clean, extensible code",
          "Common machine coding problems: design a parking lot, design a food delivery system, build a rate limiter, design a meeting scheduler, implement an in-memory key-value store with TTL",
          "Key evaluation criteria: code readability, proper OOP design, extensibility (can you add features easily?), error handling, edge cases, no hardcoding",
          "Structure: Requirements gathering (5 min) → Design classes/interfaces (10 min) → Implement core (60 min) → Add extras + test (20 min)",
          "Practice resources: HelloInterview machine coding, Scaler machine coding problems, GitHub repos with low-level design problems",
          "Use SOLID principles, design patterns where appropriate — don't over-engineer, don't under-engineer",
        ],
      },
      {
        heading: "System Design Basics for Freshers",
        items: [
          "Freshers aren't expected to design Twitter from scratch — but you MUST show awareness",
          "Framework: Requirements → Capacity estimation → High-level design → Deep dive 1–2 components → Bottlenecks",
          "Must know: Load balancers, CDN, Caching (Redis), Databases (SQL vs NoSQL choice), Message queues, API Gateway",
          "Practice: Design a URL shortener, design a notification system, design a file upload service — these are beginner-friendly",
          "Resources: Grokking the System Design Interview, Alex Xu's 'System Design Interview' book, ByteByteGo YouTube",
          "For SDE-1 interviews: deep dive on DB design, API design, and basic scaling is sufficient",
          "Key numbers to memorize: L1 cache ~1ns, L2 ~10ns, RAM ~100ns, SSD ~100μs, Network ~10ms, HDD ~10ms",
        ],
      },
      {
        heading: "HR & Behavioral Interviews",
        items: [
          "STAR method for every answer: Situation, Task, Action, Result — prepare 8–10 stories",
          "Must prepare: 'Tell me about yourself' (90 sec pitch), 'Why this company?', 'Greatest challenge', 'Conflict with teammate', 'Failure and learnings', 'Leadership example'",
          "For 'Why [Company]': research their tech blog, recent product launches, engineering culture — show genuine interest",
          "Amazon: 14 Leadership Principles — every question maps to one, study them, prepare stories for each",
          "Google: Googleyness questions — collaboration, ambiguity, cognitive ability",
          "Salary negotiation: NEVER give a number first, always say 'I'm open to a competitive offer based on the role' — negotiate after written offer",
          "Questions to ask: 'What does the onboarding process look like?', 'What does a typical sprint look like?', 'What's the biggest technical challenge the team faces right now?'",
        ],
      },
    ],
  },
  {
    id: "schedule",
    emoji: "📅",
    title: "Daily Schedule & Routine",
    color: "#8B5CF6",
    content: [
      {
        heading: "Year 1 — Building Foundation (Months 1–6)",
        items: [
          "DSA: 2.5 hours/day — 1 new topic (theory + 3 problems) + 1 revision problem from earlier topic",
          "MERN Development: 2 hours/day — build one feature a day, no tutorial hell after month 2",
          "CS subjects: 45 minutes/day — rotate DBMS/OS/CN/OOPs, one topic per week deep dive",
          "Weekend: 4–5 hours DSA (contest + problem set) + 3 hours project work",
          "Month 1–2 goal: 100 LC problems + basic MERN CRUD app running locally",
          "Month 3–4 goal: 200 LC problems + 1 full-stack project deployed with authentication",
          "Month 5–6 goal: 300 LC problems + 2 projects with real features + CS subjects 70% done",
        ],
      },
      {
        heading: "Year 1 — Building Depth (Months 7–12)",
        items: [
          "DSA: 2 hours/day — company-specific lists, timed practice (25 min per medium), weekly contests",
          "Development: 2.5 hours/day — build the AI + MERN project, focus on production features",
          "System design: 30 min/day — read one article or watch one video (ByteByteGo is great)",
          "Resume & LinkedIn: 2 hours/week — update regularly, write one project post per month",
          "OA practice: 2 sessions/week on HackerRank/LeetCode contest mode",
          "Month 7–9 goal: 350 LC problems + 2–3 strong projects + start applying to companies",
          "Month 10–12 goal: 400+ LC problems + mock interviews weekly + active interview pipeline",
        ],
      },
      {
        heading: "Sample Daily Schedule",
        items: [
          "6:00–6:30 AM: Wake up, review yesterday's DSA notes (flashcards or notes app)",
          "6:30–9:00 AM: DSA focused session — 2 new problems + revise 1 old (no phone, full focus)",
          "9:00–9:30 AM: Breakfast + college/class prep",
          "College hours: attend important classes, use free periods for CS subject reading",
          "2:00–4:00 PM: MERN development — build a feature, watch one tutorial max 30 min then code",
          "4:00–4:45 PM: CS subjects — DBMS/OS/CN reading + make notes",
          "5:00–6:00 PM: LinkedIn, job search, applications, networking",
          "8:00–9:00 PM: Review, system design reading, or mock interview prep",
          "Rest: sleep 7–8 hours, burnout is REAL and will slow you down significantly",
        ],
      },
      {
        heading: "Year 2 — Interview Mode (if applicable)",
        items: [
          "Shift to 80% interview prep, 20% development",
          "DSA: 1.5 hours/day — only revision, timed problem solving, mock interviews",
          "Weekly mock interviews: Pramp, Interviewing.io, peer mock with college friends",
          "Apply to 5–10 companies per week, track meticulously",
          "If no calls in 3 weeks: revise resume, get it reviewed, check LinkedIn visibility settings",
          "Mental health: rejection is normal, even 700-rated coders get rejected — it's about fit + timing",
          "Target: crack one company in Tier 2 as safety, keep shooting for Tier 1",
        ],
      },
    ],
  },
  {
    id: "companies",
    emoji: "🏢",
    title: "Company-Specific Guidance",
    color: "#F97316",
    content: [
      {
        heading: "Google (30–50 LPA for SDE-1)",
        items: [
          "Process: OA (Kickstart style) → 4–5 interviews (2 coding + 1 Googleyness + 1 system design for SDE-2)",
          "DSA bar: Highest of all. Must solve hard problems, graph/DP/tree problems dominate",
          "Focus: Code quality, efficiency, alternative approaches — they'll ask 'can you do better?'",
          "Googleyness: Collaboration, ambiguity tolerance, intellectual humility — they care deeply",
          "Prep: LeetCode Google tag (Premium), Kick Start archives, Foobar challenges if invited",
          "Reality: Off-campus for freshers is EXTREMELY hard at Google India. Target new grad program or referral heavily",
        ],
      },
      {
        heading: "Microsoft (25–40 LPA for FTE)",
        items: [
          "Process: OA → 4–5 rounds (3 coding + 1 hiring manager + 1 as-appropriate)",
          "DSA: Medium-Hard, focus on Arrays, Strings, Trees, DP",
          "Design: Low-level design round common — design a parking lot, Tic-Tac-Toe, elevator system",
          "Cultural fit: Growth mindset is Satya's legacy — show how you learn from failure",
          "Prep: LeetCode Microsoft tag, machine coding practice on LLD problems",
          "Positive: More accessible off-campus than Google, strong MSFT India presence in Hyderabad/Bangalore",
        ],
      },
      {
        heading: "Amazon (20–35 LPA)",
        items: [
          "Process: OA (2 DSA + work simulation MCQ) → Virtual interview loops (3–5 rounds)",
          "DSA: Medium difficulty, speed matters — 2 problems in 70 min",
          "Leadership Principles: CRITICAL — every behavioral question maps to an LP. Study all 16 LPs with stories",
          "Bar raiser round: Extra round to maintain Amazon's hiring bar — can be any type",
          "Prep: LeetCode Amazon tag, LP stories for each of 16 principles written out",
          "Amazon is the most accessible Tier-1 for freshers off-campus — highest volume of hiring",
        ],
      },
      {
        heading: "Adobe, PayPal, Walmart Global Tech (18–30 LPA)",
        items: [
          "Adobe: Strong focus on data structures, OOP, and creative problem solving. Machine coding round important. Focus on clean code",
          "PayPal: FinTech focus — security knowledge matters, REST API design, basic system design. Node.js/Java backend strong",
          "Walmart Global Tech: Walmart Labs has strong engineering culture. Focus on scalability, DB design, distributed systems basics",
          "All three: More accessible than FAANG, good work-life balance reputation, strong for MERN/full-stack developers",
          "Common pattern: OA → Technical phone screen → 2–3 onsite/virtual rounds",
          "GraphQL, microservices, cloud knowledge gives you edge in all three",
        ],
      },
      {
        heading: "Razorpay & PhonePe (20–40 LPA)",
        items: [
          "These are arguably harder to crack than Amazon — very high engineering bar, small teams",
          "Razorpay: Focus on payments domain knowledge, distributed systems, high availability, low latency APIs. They ask about idempotency, retry logic, exactly-once delivery",
          "PhonePe: UPI internals, high scale (300M+ users), strong Go/Java/Node backend focus, Kafka, gRPC",
          "Both: DSA bar is high (similar to Google), machine coding round, system design even for freshers",
          "Differentiate: Build a payment-related project (Razorpay/Stripe integration, wallet system) — shows domain interest",
          "Culture: Fast-paced, high ownership, expects you to handle production systems early — exciting but intense",
        ],
      },
    ],
  },
  {
    id: "reality",
    emoji: "⚡",
    title: "Reality Check & What Separates Top Candidates",
    color: "#EF4444",
    content: [
      {
        heading: "What Separates 30 LPA Candidates from Average",
        items: [
          "Depth over breadth: 30 LPA candidates know 3–4 things EXTREMELY well, not 15 things superficially",
          "They can discuss tradeoffs: not 'I used MongoDB' but 'I chose MongoDB over PostgreSQL because the data is unstructured and we needed horizontal scaling, though we lose ACID guarantees which we mitigated with...'",
          "They've built real things: 2–3 projects with genuine technical depth, not 5 tutorials copy-pasted",
          "Communication: They explain complex things simply. Interviewers hire people they want to work with daily",
          "Curiosity: They've read engineering blogs (Uber, Netflix, Razorpay) and can reference real architecture decisions",
          "Consistency: They solved problems for 12+ months consistently. No cramming. The compound effect is real.",
          "They handle ambiguity: when the interviewer gives an unclear problem, they clarify intelligently rather than freezing",
        ],
      },
      {
        heading: "Common Mistakes Students Make",
        items: [
          "Tutorial hell: Watching 10 MERN tutorials but never building something original — breaks your learning loop",
          "Grinding without patterns: Solving 500 random LeetCode problems without learning patterns won't help much",
          "Skipping CS fundamentals: 'I'll learn OS later' — OS/DBMS questions eliminate candidates in the first 5 minutes",
          "Fake resume skills: Listing technologies you'll struggle to explain at basic level — interviewers WILL test everything",
          "Ignoring the application funnel: Being great at DSA but never applying, or applying once and waiting — volume matters",
          "Not preparing behavioral: Bombing Amazon LP questions after passing coding rounds — heartbreaking waste",
          "CGPA obsession OR CGPA neglect: Some companies shortlist <7.5 CGPA, but your projects can compensate above 7.0",
          "Comparison anxiety: Seeing peers placed for 60 LPA on LinkedIn. That's 0.1% of outcomes — social media isn't reality",
        ],
      },
      {
        heading: "What Companies Actually Expect in 2026",
        items: [
          "AI-aware engineers: You don't need to build LLMs, but you must know how to USE AI tools (Copilot, Claude, GPT) effectively",
          "Faster shipping with quality: Companies want engineers who can move fast without breaking things — tests, CI/CD, monitoring",
          "System awareness: Even freshers are expected to know why their choice of DB/cache/queue matters",
          "TypeScript by default: JavaScript without TypeScript is increasingly a yellow flag in frontend interviews",
          "Open source presence: Even 1–2 good PRs to a real open source project significantly differentiates you",
          "Communication in English: Global teams, remote collaboration — written and verbal communication matters enormously",
          "Ownership mindset: Companies want people who say 'I'll figure it out' not 'that's not my task'",
          "The 2026 reality: The bar has risen because everyone has AI help. Your judgment, depth, and problem-solving differentiate you",
        ],
      },
      {
        heading: "The Honest Timeline",
        items: [
          "Month 1–3: Foundation phase. Progress feels slow. Push through. Everyone feels this way.",
          "Month 4–6: Things start clicking. Problems you couldn't solve become solvable. Stay consistent.",
          "Month 7–9: You're in the top 25% of applicants. Start applying. Get rejected. Learn from it.",
          "Month 10–12: With 350+ LC, 2 strong projects, and CS fundamentals solid — you're a competitive candidate",
          "Month 12–18: This is realistic for a 30 LPA offer with consistent effort",
          "Fast track: If you're already coding (college projects, internships), compress this to 8–10 months",
          "No shortcut: Anyone promising 30 LPA in 3 months of prep without prior base is lying to you",
          "Final truth: The students who crack these companies are NOT smarter — they're more consistent, more deliberate, and more patient. You can do this.",
        ],
      },
    ],
  },
];

export default function Roadmap() {
  const [active, setActive] = useState("dsa");
  const [openItems, setOpenItems] = useState({});

  const toggleItem = (key) => {
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const activeSection = sections.find((s) => s.id === active);

  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", minHeight: "100vh", background: "#0a0a0f", color: "#e8e4d9" }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0a0a0f 0%, #111128 50%, #0a0a0f 100%)",
        borderBottom: "1px solid #1e1e3a",
        padding: "2.5rem 1.5rem 2rem",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(ellipse at 20% 50%, rgba(123,97,255,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(0,212,170,0.06) 0%, transparent 60%)",
          pointerEvents: "none",
        }} />
        <div style={{ position: "relative" }}>
          <div style={{ fontSize: "0.7rem", letterSpacing: "0.3em", color: "#7B61FF", textTransform: "uppercase", marginBottom: "0.75rem", fontFamily: "monospace" }}>
            Complete Fresher Roadmap · India · 2026
          </div>
          <h1 style={{ fontSize: "clamp(1.6rem, 4vw, 2.5rem)", fontWeight: "normal", margin: "0 0 0.5rem", letterSpacing: "-0.02em", color: "#f0ece1" }}>
            From Student to <span style={{ color: "#00D4AA" }}>30 LPA Engineer</span>
          </h1>
          <p style={{ color: "#7a7a9a", fontSize: "0.95rem", margin: 0, fontStyle: "italic" }}>
            Google · Microsoft · Amazon · Adobe · Razorpay · PhonePe · PayPal · Walmart
          </p>
        </div>
      </div>

      <div style={{ display: "flex", maxWidth: "1100px", margin: "0 auto", gap: 0 }}>
        {/* Sidebar */}
        <div style={{
          width: "230px", flexShrink: 0,
          borderRight: "1px solid #1e1e3a",
          minHeight: "calc(100vh - 140px)",
          padding: "1.5rem 0",
          position: "sticky", top: 0, height: "fit-content",
        }}>
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              style={{
                width: "100%", textAlign: "left",
                padding: "0.7rem 1.25rem",
                background: active === s.id ? `${s.color}12` : "transparent",
                border: "none", borderLeft: active === s.id ? `2px solid ${s.color}` : "2px solid transparent",
                color: active === s.id ? s.color : "#6a6a8a",
                cursor: "pointer", fontSize: "0.82rem",
                fontFamily: "Georgia, serif",
                letterSpacing: "0.01em",
                transition: "all 0.15s ease",
                display: "flex", alignItems: "center", gap: "0.6rem",
              }}
            >
              <span style={{ fontSize: "1rem" }}>{s.emoji}</span>
              <span style={{ lineHeight: 1.3 }}>{s.title}</span>
            </button>
          ))}
          <div style={{ margin: "1.5rem 1.25rem 0", padding: "1rem", background: "#0f0f1e", borderRadius: "6px", border: "1px solid #1e1e3a" }}>
            <div style={{ fontSize: "0.65rem", color: "#7B61FF", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "0.5rem", fontFamily: "monospace" }}>Target</div>
            <div style={{ fontSize: "1.4rem", color: "#00D4AA", fontWeight: "bold", marginBottom: "0.2rem" }}>30+ LPA</div>
            <div style={{ fontSize: "0.7rem", color: "#5a5a7a" }}>Off-campus fresher</div>
          </div>
        </div>

        {/* Main content */}
        <div style={{ flex: 1, padding: "2rem 2rem 3rem", minWidth: 0 }}>
          <div style={{ marginBottom: "1.75rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ fontSize: "1.75rem" }}>{activeSection.emoji}</span>
            <div>
              <h2 style={{ margin: 0, fontSize: "1.4rem", fontWeight: "normal", color: activeSection.color, letterSpacing: "-0.01em" }}>{activeSection.title}</h2>
              <div style={{ height: "1px", background: `linear-gradient(90deg, ${activeSection.color}40, transparent)`, marginTop: "0.4rem", width: "200px" }} />
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {activeSection.content.map((block, bi) => {
              const key = `${active}-${bi}`;
              const isOpen = openItems[key] !== false; // default open
              return (
                <div key={bi} style={{
                  background: "#0d0d1a",
                  border: "1px solid #1e1e3a",
                  borderRadius: "8px",
                  overflow: "hidden",
                }}>
                  <button
                    onClick={() => toggleItem(key)}
                    style={{
                      width: "100%", textAlign: "left",
                      padding: "1rem 1.25rem",
                      background: "transparent", border: "none",
                      color: "#e8e4d9", cursor: "pointer",
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                      gap: "1rem",
                    }}
                  >
                    <span style={{
                      fontSize: "0.88rem", fontWeight: "bold",
                      color: activeSection.color,
                      letterSpacing: "0.02em",
                      textTransform: "uppercase",
                      fontFamily: "monospace",
                    }}>
                      {block.heading}
                    </span>
                    <span style={{ color: "#3a3a5a", fontSize: "0.9rem", flexShrink: 0 }}>
                      {isOpen ? "▲" : "▼"}
                    </span>
                  </button>
                  {isOpen && (
                    <div style={{ padding: "0 1.25rem 1.25rem" }}>
                      {block.items.map((item, ii) => (
                        <div key={ii} style={{
                          display: "flex", gap: "0.75rem",
                          padding: "0.55rem 0",
                          borderTop: ii === 0 ? "none" : "1px solid #15152a",
                          alignItems: "flex-start",
                        }}>
                          <span style={{
                            color: activeSection.color, flexShrink: 0,
                            fontSize: "0.65rem", marginTop: "0.35rem",
                            opacity: 0.7,
                          }}>◆</span>
                          <span style={{ fontSize: "0.875rem", lineHeight: 1.6, color: "#c8c4b8" }}>
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Footer nav */}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid #1e1e3a" }}>
            {(() => {
              const idx = sections.findIndex(s => s.id === active);
              const prev = sections[idx - 1];
              const next = sections[idx + 1];
              return (
                <>
                  {prev ? (
                    <button onClick={() => setActive(prev.id)} style={{
                      background: "transparent", border: "1px solid #2a2a45",
                      color: "#6a6a8a", padding: "0.5rem 1rem",
                      borderRadius: "4px", cursor: "pointer",
                      fontSize: "0.8rem", fontFamily: "Georgia, serif",
                      display: "flex", alignItems: "center", gap: "0.4rem",
                    }}>
                      ← {prev.emoji} {prev.title}
                    </button>
                  ) : <div />}
                  {next ? (
                    <button onClick={() => setActive(next.id)} style={{
                      background: "transparent", border: `1px solid ${activeSection.color}50`,
                      color: activeSection.color, padding: "0.5rem 1rem",
                      borderRadius: "4px", cursor: "pointer",
                      fontSize: "0.8rem", fontFamily: "Georgia, serif",
                      display: "flex", alignItems: "center", gap: "0.4rem",
                    }}>
                      {next.emoji} {next.title} →
                    </button>
                  ) : <div />}
                </>
              );
            })()}
          </div>
        </div>
      </div>
    </div>
  );
}
