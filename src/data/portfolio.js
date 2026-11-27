export const projects = [
  {
    id: 1,
    title: "PettyCash",
    subtitle: "Internal finance & approval system",
    desc: "Financial operations platform built for 3 sister companies. Automates expense claims, manager approvals, and digital payout receipts while keeping each company's financial records strictly separated.",
    link: "http://20.219.32.255",
    repo: "https://github.com/Zauwad/PettyCash",
    role: "Full-stack",
    images: [
      "/assets/PettyCash1.png",
      "/assets/PettyCash2.png",
      "/assets/PettyCash3.png",
      "/assets/PettyCash4.png",
      "/assets/PettyCash5.png",
    ],
    stack: ["React", "Django REST", "JWT", "SQLite", "Docker", "Azure VM", "GSAP"],
    difficulty:
      "Keeping financial records and approvals strictly separated across three sister companies on a shared database.",
    futurePlan:
      "Company spending analytics, automated Excel exports, and accounting software webhooks.",
    architecture: {
      category: "Multi-Tenant Business Operations System",
      highlights: [
        {
          title: "Multi-Company Privacy Shield",
          description:
            "Custom security rules ensure employees and managers only see expense records belonging to their own company, preventing confidential financial leaks.",
        },
        {
          title: "5-Step Approval State Machine",
          description:
            "Strict step-by-step workflow: Draft → Submitted → Department Head Approved → Accounts Verified → Paid. Prevents skipped reviews or unapproved payouts.",
        },
        {
          title: "Out-of-Office Backup Approvers",
          description:
            "When department heads are on leave, approval requests automatically reroute to assigned deputies so urgent company payouts never stall.",
        },
        {
          title: "Instant Digital Receipt Generation",
          description:
            "Vouchers and receipts are compiled as downloadable PDFs in the background, keeping the app fast and responsive.",
        },
        {
          title: "Cloud Production Hosting",
          description:
            "Containerized deployment running on a dedicated Azure Virtual Machine behind an Nginx web server with automatic health monitoring.",
        },
      ],
      stackLayers: [
        { layer: "User Interface", tech: "React 19, Tailwind CSS v4, DaisyUI, Zustand 5, TanStack Query v5, GSAP" },
        { layer: "Backend API", tech: "Django 4.2 LTS, Django REST Framework, atomic workflow state machine" },
        { layer: "Security & Access", tech: "Company tenant isolation, stateless JWT authentication, role permissions" },
        { layer: "Data Storage", tech: "Relational database with company-level indexing and isolation" },
        { layer: "Cloud Hosting", tech: "Docker, Nginx Reverse Proxy, Microsoft Azure VM" },
      ],
    },
    buildNotes: [
      {
        title: "Database Concurrency Under Multi-Company Load",
        takeaway:
          "During high-volume testing across all three companies, concurrent write requests caused database lock delays. Enabled Write-Ahead Logging (WAL) and tuned transaction locks to ensure instant responses.",
      },
      {
        title: "Preventing Approval Bottlenecks When Managers Are Away",
        takeaway:
          "Expense vouchers previously stalled when managers took unplanned leave. Engineered an automated delegation system that routes pending vouchers to secondary approvers with a full audit log.",
      },
      {
        title: "Smooth PDF Receipts Without Slowing Down Users",
        takeaway:
          "Generating PDF vouchers inside web requests caused visible page lag. Offloaded PDF compilation to background threads, giving users an immediate response while the file prepares.",
      },
    ],
  },
  {
    id: 2,
    title: "FitTrack",
    subtitle: "Gym management, subscriptions & class scheduling",
    desc: "Fitness club management platform with separate portals for managers, trainers, and gym members. Handles automated monthly membership billing and live class scheduling without double-booking.",
    link: "https://fitness-tracker-d03b6.web.app/",
    repo: "https://github.com/Zauwad/Project-12-FitTracker-client-side",
    serverRepo: "https://github.com/Zauwad/Project-12-FitTracker-server-side",
    role: "Full-stack",
    images: [
      "/assets/fitnessTracker.png",
      "/assets/fitnessTracker1.png",
      "/assets/fitnessTracker2.png",
    ],
    stack: ["React", "Express.js", "MongoDB", "Stripe", "Firebase Auth", "JWT", "Tailwind"],
    difficulty:
      "Managing different permissions for three distinct user roles while handling live credit card subscriptions and real-time class booking limits.",
    futurePlan:
      "Automated workout recommendations and social community feeds.",
    architecture: {
      category: "Fitness & Subscription Platform",
      highlights: [
        {
          title: "Three Dedicated Portals",
          description:
            "Tailored views for Managers (revenue metrics, trainer approvals), Trainers (client schedules, class rosters), and Members (workout logs, bookings).",
        },
        {
          title: "Automated Subscription Payments",
          description:
            "Integrated Stripe billing to process recurring monthly memberships, payment receipts, and automatic renewals.",
        },
        {
          title: "Guaranteed Zero Double-Booking",
          description:
            "Live seat-counting locks ensure two members can never claim the same final class slot at the exact same moment.",
        },
      ],
      stackLayers: [
        { layer: "User Interface", tech: "React, Tailwind CSS, TanStack Query, React Hook Form, Lucide" },
        { layer: "Backend API", tech: "Node.js, Express.js REST API with rate limiting" },
        { layer: "Payments", tech: "Stripe Billing, Customer Portal, Webhook automation" },
        { layer: "Security", tech: "Firebase Auth, JWT secure cookies, role authorization" },
        { layer: "Database", tech: "MongoDB Atlas with compound index search optimization" },
      ],
    },
    buildNotes: [
      {
        title: "Preventing Overbooked Classes Under Rush Traffic",
        takeaway:
          "When popular class bookings opened, simultaneous reservations risked exceeding room capacity. Implemented atomic database counter locks to guarantee capacity is never exceeded.",
      },
      {
        title: "Reliable Recurring Subscription Billing",
        takeaway:
          "Network retries on payment webhooks occasionally generated duplicate receipts. Built an idempotency tracking registry so each payment event is recorded exactly once.",
      },
      {
        title: "Secure Role Boundaries",
        takeaway:
          "Separated navigation menus and API endpoints so members, trainers, and managers can only access their authorized tools and reports.",
      },
    ],
  },
  {
    id: 3,
    title: "x-AI",
    subtitle: "High-speed AI intelligence workspace prototype",
    desc: "Interactive workspace prototype exploring modern AI tools. Features a 60 FPS real-time 3D particle canvas, instant keyboard shortcuts, and responsive data charts.",
    link: "https://xai-psi.vercel.app/",
    repo: "https://github.com/Zauwad/xAI-Frontend",
    role: "Frontend",
    images: [
      "/assets/x-AI1.png",
      "/assets/x-AI2.png",
      "/assets/x-AI3.png",
      "/assets/x-AI4.png",
      "/assets/x-AI5.png",
      "/assets/x-AI6.png",
    ],
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Framer Motion", "GSAP", "React Three Fiber", "Three.js", "GLSL"],
    difficulty:
      "Running a 1,500-point 3D interactive graphics simulation smoothly at 60 fps without slowing down the browser or user inputs.",
    futurePlan:
      "Connect live search data sources and launch the visual workflow builder.",
    architecture: {
      category: "Interactive Workspace Prototype",
      highlights: [
        {
          title: "Smooth 60 FPS 3D Visualizer",
          description:
            "Custom GPU-rendered graphics that smoothly morph from scattered particles into a geometric network as the user scrolls.",
        },
        {
          title: "Keyboard-First Command Bar (⌘K)",
          description:
            "Quick command search palette allowing power users to find tools, switch views, and execute actions with keystrokes.",
        },
        {
          title: "Lightweight Data Charts",
          description:
            "Custom-built SVG charts that load instantly without heavy third-party graphing libraries.",
        },
      ],
      stackLayers: [
        { layer: "Framework", tech: "Next.js 14 (App Router), React Server Components, TypeScript" },
        { layer: "3D Graphics", tech: "Three.js, React Three Fiber, GPU Shader Programs" },
        { layer: "Motion & Design", tech: "Tailwind CSS, Framer Motion springs, GSAP" },
        { layer: "Cloud Hosting", tech: "Vercel Edge Network with fast global CDN caching" },
      ],
    },
    buildNotes: [
      {
        title: "Maintaining 60 FPS on Low-Power Devices",
        takeaway:
          "Managing 1,500 individual 3D objects in JavaScript caused occasional stutter. Restructured the particles to process directly on the graphics card (GPU), maintaining consistent 60 FPS.",
      },
      {
        title: "Fast Lightweight Charts Without Heavy Libraries",
        takeaway:
          "Avoided adding 200kB of chart libraries by rendering lightweight SVG curves mathematically, keeping the site fast and lightweight.",
      },
    ],
  },
  {
    id: 4,
    title: "Plant Pal",
    subtitle: "Smart watering reminders & botanical care guide",
    desc: "Plant care companion that calculates customized watering schedules based on pot size and weather. Works without internet connection and syncs across all your devices.",
    link: "https://plant-track-4558e.web.app/",
    repo: "https://github.com/Zauwad/Project-10-Plant-Care-Tracker",
    role: "Full-stack",
    images: [
      "/assets/Plant-Track.png",
      "/assets/Plant-Track2.png",
      "/assets/Plant-Track3.png",
    ],
    stack: ["React", "Firebase", "Tailwind", "MongoDB"],
    difficulty:
      "Allowing users to view and log plant care offline, then synchronizing changes smoothly once internet reconnects.",
    futurePlan:
      "Sensor integration for live soil moisture detection and automated alerts.",
    architecture: {
      category: "Everyday Utility & Cloud Sync App",
      highlights: [
        {
          title: "Offline-First Reliability",
          description: "Local storage caching allows gardeners to check care schedules and log waterings even in basements with no cellular signal.",
        },
        {
          title: "Smart Watering Calculations",
          description: "Calculates realistic watering intervals based on plant variety, pot diameter, and seasonal humidity.",
        },
      ],
      stackLayers: [
        { layer: "User Interface", tech: "React 18, Tailwind CSS, Lucide Icons, Date-fns" },
        { layer: "Backend & Cloud", tech: "Firebase Firestore, Firebase Auth, Express.js" },
      ],
    },
    buildNotes: [
      {
        title: "Offline Logging That Never Loses Data",
        takeaway:
          "Enabled local database persistence so plant logs save immediately on the device and sync up to the cloud as soon as an internet connection is detected.",
      },
      {
        title: "Custom Schedules by Pot Size & Soil",
        takeaway:
          "Created scheduling calculations that tailor care countdowns to actual pot size and seasonal temperatures rather than rigid, static calendar dates.",
      },
    ],
  },
  {
    id: 5,
    title: "DocTalk BD",
    subtitle: "Doctor consultations & appointment booking",
    desc: "Telehealth consultation platform connecting patients with certified medical professionals. Features online doctor availability, appointment scheduling, and private health notes.",
    link: "https://doc-talk-bd-by-zawad.netlify.app/home",
    repo: "https://github.com/Zauwad/Project-6-Hospital-Website",
    serverRepo: "https://github.com/Zauwad/Project-6-Hospital-Website-server-side",
    role: "Full-stack",
    images: [
      "/assets/Doctor-phudu.jpg",
      "/assets/Doctor2.png",
      "/assets/Doctor3.png",
    ],
    stack: ["React", "Firebase", "Express", "Tailwind"],
    difficulty:
      "Managing live doctor schedules to prevent appointment overlap while keeping patient records strictly private.",
    futurePlan: "Live in-browser video calls and automated prescription summaries.",
    architecture: {
      category: "Healthcare Scheduling Portal",
      highlights: [
        {
          title: "Live Doctor Availability Calendar",
          description: "Displays doctor time slots in real time, automatically reserving slots and blocking holidays to prevent scheduling conflicts.",
        },
        {
          title: "Confidential Patient Records",
          description: "Strict security rules ensure medical notes and booking histories are accessible only by the patient and their consulting doctor.",
        },
      ],
      stackLayers: [
        { layer: "User Interface", tech: "React, Tailwind CSS, React Router" },
        { layer: "Backend API", tech: "Node.js, Express.js REST API with security headers" },
        { layer: "Database & Auth", tech: "Firebase Authentication, MongoDB database" },
      ],
    },
    buildNotes: [
      {
        title: "Conflict-Free Appointment Booking",
        takeaway:
          "Built schedule validation that includes automatic 15-minute buffer windows between consultations, preventing overbooking across doctors.",
      },
    ],
  },
  {
    id: 6,
    title: "English Janala",
    subtitle: "Interactive English learning & pronunciation",
    desc: "Language learning platform that helps students practice grammar and pronunciation with instant audio feedback, progressive difficulty, and tracked vocabulary streaks.",
    link: "https://english-janala-by-zawad.netlify.app/",
    repo: "https://github.com/Zauwad/Project-5-English-Janala-",
    role: "Full-stack",
    images: [
      "/assets/EnglishJanala.png",
      "/assets/EnglishJanala2.png",
      "/assets/EnglishJanala3.png",
    ],
    stack: ["React", "Firebase", "Tailwind"],
    difficulty:
      "Building smooth interactive quizzes with audio speech feedback that work reliably on low-bandwidth mobile devices.",
    futurePlan:
      "Community leaderboards, study groups, and personalized vocabulary recommendations.",
    architecture: {
      category: "Education & Language App",
      highlights: [
        {
          title: "Adaptive Learning Difficulty",
          description: "Adjusts quiz difficulty based on each student's previous answers, reinforcing difficult words more frequently.",
        },
        {
          title: "Spoken Audio Practice",
          description: "Integrated browser speech audio so learners can listen to natural pronunciation and practice speaking aloud.",
        },
      ],
      stackLayers: [
        { layer: "User Interface", tech: "React, Tailwind CSS, Web Speech API" },
        { layer: "Cloud Services", tech: "Firebase Auth, Firestore database" },
      ],
    },
    buildNotes: [
      {
        title: "Reinforcing Difficult Words Automatically",
        takeaway:
          "Created a spaced-repetition quiz algorithm that flags missed vocabulary and re-introduces those words at strategic intervals until mastered.",
      },
    ],
  },
  {
    id: 7,
    title: "NextGenBlog",
    subtitle: "Publishing platform with instant search",
    desc: "Modern blogging platform with creator publishing tools, instant typo-tolerant article search, bookmarks, and community commenting.",
    link: "https://blog-e084f.web.app/",
    repo: "https://github.com/Zauwad/Project-11-NextGenBlog-client-side",
    serverRepo: "https://github.com/Zauwad/Project-11-NextGenBlog-server-side",
    role: "Full-stack",
    images: [
      "/assets/blog1.png",
      "/assets/blog2.png",
      "/assets/blog3.png",
    ],
    stack: ["React", "Firebase", "MongoDB", "Express", "JWT", "Tailwind"],
    difficulty:
      "Creating fast, instant article search across large blog archives while keeping author publishing secure.",
    futurePlan:
      "Article reader analytics, audio narration, and newsletter distribution.",
    architecture: {
      category: "Publishing Platform",
      highlights: [
        {
          title: "Instant Fast Search",
          description: "Search finds relevant articles across titles, tags, and content instantly without lag.",
        },
        {
          title: "Secure Writer Dashboard",
          description: "Private author workspace with draft auto-saving and comment moderation tools.",
        },
      ],
      stackLayers: [
        { layer: "User Interface", tech: "React, Tailwind CSS, TanStack Query" },
        { layer: "Backend API", tech: "Node.js, Express.js REST API with JWT verification" },
        { layer: "Database", tech: "MongoDB with full-text search indexing" },
      ],
    },
    buildNotes: [
      {
        title: "Fast Search Queries on Large Archives",
        takeaway:
          "Configured weighted text indexes directly in MongoDB (Title: 10, Tags: 5, Content: 1), achieving sub-50ms search without requiring external search services.",
      },
    ],
  },
];

export const skills = {
  frontend: [
    "React",
    "Next.js",
    "JavaScript",
    "TypeScript",
    "Framer Motion",
    "GSAP",
    "Tailwind CSS",
    "ShadCN UI",
  ],
  backend: [
    "Node.js",
    "Express.js",
    "Python",
    "Django (DRF & Ninja)",
    "WebSockets",
    "REST APIs",
    "Role-Based Security"
  ],
  data: [
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "Redis",
    "Django ORM"
  ],
  tools: [
    "Git",
    "Docker",
    "Microsoft Azure",
    "DigitalOcean",
    "Vercel",
    "Firebase",
    "Postman"
  ],
};

export const services = [
  {
    id: "plan",
    title: "Plan",
    subtitle: "Clear scope and data structure",
    points: [
      "Define database schemas, security rules, and API specifications",
      "Break milestones down into clear, measurable deliverables",
      "Anticipate technical and user risks before writing code",
    ],
  },
  {
    id: "build",
    title: "Build",
    subtitle: "Complete end-to-end development",
    points: [
      "Build fast, secure backend APIs and data pipelines",
      "Create clean, responsive interfaces that feel great on phone and desktop",
      "Write clean, maintainable code with thorough testing",
    ],
  },
  {
    id: "ship",
    title: "Ship",
    subtitle: "Launch and ongoing reliability",
    points: [
      "Deploy to reliable cloud servers with automated setup",
      "Ensure fast page load speeds and accessibility standards",
      "Monitor error logs and provide continuous updates",
    ],
  },
];

export const experience = [
  {
    id: "amaze",
    role: "Associate Software Engineer",
    org: "Amaze Venture",
    when: "Current · In Production",
    points: [
      "Develop and maintain production web applications across backend services, databases, and user interfaces.",
      "Design database structures and optimize data queries to keep systems running fast.",
      "Collaborate directly with product stakeholders to deliver new business features on schedule.",
      "Write clear documentation and maintain high code quality standards.",
    ],
  },
  {
    id: "cs",
    role: "Computer Science",
    org: "Academic & Practice",
    when: "Foundations → Ongoing",
    points: [
      "Rigorous grounding in algorithms, data structures, and computer science fundamentals.",
      "Continuous study of scalable systems design, cloud architecture, and modern web engineering.",
      "Practical focus on building reliable, well-tested applications with real-world utility.",
    ],
  },
];
