export const siteData = {
  meta: {
    name: "Saurabh Jirapure",
    title: "Software Engineer — React, Next.js & AI Tooling",
    description:
      "AI-augmented frontend engineer building enterprise-grade React and Next.js products. Specializing in performance, accessibility, and real-time systems.",
    email: "saurabhj8087445@gmail.com",
    phone: "+91 8329506163",
    linkedin: "https://www.linkedin.com/in/saurabh-jirapure-00a63916b",
    github: "https://github.com/Saurabh9399",
    location: "Pune, India",
    openToWork: true,
  },

  brand: {
    headline: "I Build Frontend That Performs — Faster, With AI.",
    subheadline:
      "Software Engineer specializing in React, Next.js, and AI-augmented development. I ship enterprise-grade products that are fast, accessible, and built to scale.",
    summary:
      "With 4+ years of frontend engineering across healthcare, risk management, and SaaS — I bring a rare combination of deep React/Next.js expertise and hands-on AI tooling (MCP, Cursor IDE, LLM integrations). I don't just write code; I architect systems, optimize for Core Web Vitals, and leverage AI to ship better software, faster.",
    valuePropositions: [
      {
        icon: "⚡",
        title: "AI-Accelerated Delivery",
        description:
          "I integrate MCP server workflows, Cursor IDE, and LLM tooling into my engineering process — shipping features faster without sacrificing quality.",
      },
      {
        icon: "🏗",
        title: "Enterprise Architecture",
        description:
          "From healthcare platforms to Fortune 500 GRC tools — I architect scalable React/Next.js systems that handle real production load.",
      },
      {
        icon: "📊",
        title: "Performance-First Mindset",
        description:
          "WCAG-compliant, Core Web Vitals optimized UIs. I treat performance and accessibility as engineering requirements, not afterthoughts.",
      },
      {
        icon: "🔄",
        title: "Full-Stack Frontend Depth",
        description:
          "GraphQL, WebSockets, SSR/SSG/ISR, CI/CD, Stripe, Auth — I own the complete frontend surface area, end to end.",
      },
    ],
  },

  skills: {
    core: [
      { name: "React.js", level: 95 },
      { name: "Next.js", level: 93 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 92 },
      { name: "GraphQL", level: 82 },
      { name: "Node.js", level: 75 },
    ],
    categories: [
      {
        label: "Languages & Frameworks",
        skills: [
          "TypeScript",
          "JavaScript",
          "React.js",
          "Next.js",
          "Node.js",
          "Express.js",
        ],
      },
      {
        label: "State & Data",
        skills: [
          "Redux Toolkit",
          "Zustand",
          "React Query",
          "GraphQL",
          "Apollo Client",
          "REST APIs",
          "Axios",
        ],
      },
      {
        label: "Styling & UI",
        skills: [
          "Tailwind CSS",
          "Material-UI",
          "Framer Motion",
          "Ag-Grid",
          "Formik",
          "Responsive Design",
        ],
      },
      {
        label: "Real-time & Infra",
        skills: [
          "Socket.IO",
          "WebSockets",
          "Firebase",
          "FCM",
          "Docker",
          "GitHub Actions",
          "Vercel",
          "CI/CD",
        ],
      },
      {
        label: "Testing & Quality",
        skills: ["Jest", "Cypress", "React Testing Library", "ESLint"],
      },
      {
        label: "AI & Tooling",
        skills: [
          "Cursor IDE",
          "MCP Server Workflows",
          "LLM Integrations",
          "Prompt Engineering",
        ],
      },
      {
        label: "Auth & Integrations",
        skills: [
          "JWT",
          "OAuth",
          "NextAuth.js",
          "Firebase Auth",
          "Stripe",
          "Google Maps API",
          "Twilio",
          "Mapbox",
        ],
      },
    ],
  },

  projects: [
    {
      id: "metricstream",
      title: "Enterprise Risk Management Platform",
      client: "MetricStream (via Coditas)",
      category: "Enterprise SaaS",
      period: "2025 – Present",
      status: "Production",
      problem:
        "MetricStream needed scalable Risk Management modules capable of handling bulk edits across thousands of enterprise risk records — an operation that commonly timed out or corrupted state in the previous implementation.",
      solution:
        "Architected modular Risk Management UI with Next.js App Router, Zustand, and Redux Toolkit. Designed a bulk-edit system that batches mutations, optimistically updates the UI, and handles rollback gracefully on failure.",
      impact: [
        "Bulk-edit functionality handling thousands of records without timeout",
        "WCAG 2.1 AA compliance across all Risk Management modules",
        "Core Web Vitals (LCP, CLS, FID) within Google's 'Good' thresholds",
        "AI tooling (Cursor IDE + MCP) cut feature development cycle by ~30%",
      ],
      tech: [
        "Next.js App Router",
        "TypeScript",
        "Zustand",
        "Redux Toolkit",
        "Tailwind CSS",
        "MCP",
        "Cursor IDE",
      ],
      highlight: true,
    },
    {
      id: "healthcare-platform",
      title: "Healthcare SaaS — Clinical Lab Platform",
      client: "Crelio Health",
      category: "Healthcare",
      period: "2022 – 2023",
      status: "Production",
      problem:
        "Clinical lab staff needed a fast, reliable interface to manage patients, doctors, and organizations — with complex role-based access and real-time updates across hospital teams.",
      solution:
        "Built a full-featured clinical dashboard with React.js, Redux, and GraphQL + Apollo Client. Implemented RBAC, real-time chat via WebSockets, PIN-based session security, and calendar/appointment scheduling.",
      impact: [
        "Real-time chat and digital assistance for clinical staff via WebSockets",
        "RBAC system with PIN-based session management for PHI security",
        "Optimized pagination and query performance for patient record lists",
        "Dynamic chart visualizations for lab data using Chart.js and Recharts",
      ],
      tech: [
        "React.js",
        "Redux Toolkit",
        "GraphQL",
        "Apollo Client",
        "TypeScript",
        "Tailwind CSS",
        "Socket.IO",
        "Chart.js",
      ],
      highlight: true,
    },
    {
      id: "geospatial-platform",
      title: "Location Intelligence & Live Streaming App",
      client: "Declone Labs",
      category: "Geospatial / Real-time",
      period: "2023",
      status: "Shipped",
      problem:
        "The product needed interactive geospatial visualization and low-latency live video streaming — two technically demanding requirements that previous implementations handled poorly, causing high drop-off and UX complaints.",
      solution:
        "Integrated react-map-gl + Mapbox for interactive map features, and engineered a low-latency video streaming layer using WebSockets (Socket.IO). Replaced over-fetching REST calls with a GraphQL + Apollo Client layer.",
      impact: [
        "Interactive map features with custom geospatial layers and markers",
        "Noticeably reduced video stream latency via optimized Socket.IO implementation",
        "Reduced API payload sizes significantly by replacing REST with GraphQL",
        "Multi-step form UX with Formik + Yup reducing submission error rates",
      ],
      tech: [
        "Next.js",
        "React.js",
        "Mapbox",
        "react-map-gl",
        "Socket.IO",
        "GraphQL",
        "Apollo Client",
        "Formik",
        "Yup",
      ],
      highlight: false,
    },
    {
      id: "multi-product-saas",
      title: "Multi-Product SaaS Engineering",
      client: "Logicrays Technologies",
      category: "SaaS / Consulting",
      period: "2023 – 2025",
      status: "Production",
      problem:
        "Logicrays's clients needed production-ready web applications across healthcare, logistics, and SaaS — each with different performance, SEO, and integration requirements.",
      solution:
        "Delivered multiple client products using Next.js SSR/SSG/ISR for SEO-critical pages, integrated Stripe, Google Maps, and Twilio, and established repeatable CI/CD pipelines with GitHub Actions + Vercel for zero-downtime deployments.",
      impact: [
        "SSR/SSG/ISR reducing TTFB by up to ~40% across SEO-critical routes",
        "Stripe, Google Maps, and Twilio integrations in production environments",
        "CI/CD pipelines enabling zero-downtime automated deployments",
        "Ag-Grid implementation for enterprise-grade data table performance",
      ],
      tech: [
        "Next.js",
        "React.js",
        "TypeScript",
        "Stripe",
        "Google Maps API",
        "Twilio",
        "Ag-Grid",
        "GitHub Actions",
        "Vercel",
        "Docker",
      ],
      highlight: false,
    },
  ],

  experience: [
    {
      company: "Coditas",
      role: "Software Engineer — React.js & Next.js with AI",
      period: "April 2025 – Present",
      type: "Full-time",
      location: "Pune, India",
      current: true,
      highlights: [
        "Engineered scalable Risk Management modules for MetricStream (Fortune 500 GRC platform), including complex bulk-edit workflows handling enterprise datasets",
        "Integrated AI tooling (Cursor IDE + MCP server workflows) into engineering process, accelerating development cycles",
        "Delivered WCAG 2.1 AA compliant, mobile-first UIs meeting Core Web Vitals benchmarks (LCP, CLS, FID)",
        "Architected Next.js App Router features with TypeScript, Zustand, and Redux Toolkit for predictable state at scale",
      ],
      tech: [
        "Next.js",
        "TypeScript",
        "Zustand",
        "Redux Toolkit",
        "Tailwind CSS",
        "MCP",
      ],
    },
    {
      company: "Logicrays Technologies",
      role: "Front End Developer",
      period: "October 2023 – March 2025",
      type: "Full-time",
      location: "Remote",
      current: false,
      highlights: [
        "Delivered multiple client-facing products across healthcare, logistics, and SaaS domains using React.js and Next.js",
        "Implemented SSR/SSG/ISR with Next.js, improving SEO rankings and reducing Time-to-First-Byte by up to ~40%",
        "Integrated Stripe, Google Maps, and Twilio APIs powering payment, geolocation, and communication in production",
        "Established CI/CD pipelines via GitHub Actions + Vercel, enabling zero-downtime automated releases",
        "Optimized re-render performance with useMemo/useCallback; leveraged Ag-Grid for data-heavy enterprise table interactions",
      ],
      tech: [
        "React.js",
        "Next.js",
        "Redux Toolkit",
        "React Query",
        "GraphQL",
        "Ag-Grid",
        "Stripe",
        "Docker",
      ],
    },
    {
      company: "Declone Labs",
      role: "Front End Developer",
      period: "February 2023 – October 2023",
      type: "Full-time",
      location: "Remote",
      current: false,
      highlights: [
        "Built interactive geospatial map features using react-map-gl + Mapbox for a location-intelligence product",
        "Engineered low-latency video and live-streaming features using WebSockets (Socket.IO)",
        "Delivered GraphQL + Apollo Client layer replacing over-fetching REST calls, significantly cutting payload sizes",
        "Shipped multi-step form flows with Formik + Yup, reducing form submission error rates",
      ],
      tech: [
        "Next.js",
        "Mapbox",
        "Socket.IO",
        "GraphQL",
        "Apollo Client",
        "Formik",
        "JWT",
        "Firebase Auth",
      ],
    },
    {
      company: "Crelio Health",
      role: "Junior Software Developer",
      period: "May 2022 – January 2023",
      type: "Full-time",
      location: "Pune, India",
      current: false,
      highlights: [
        "Built and maintained React components for a healthcare product serving clinical labs, using hooks, Redux, and TypeScript",
        "Implemented real-time chat support and digital assistance tools using WebSockets",
        "Enhanced security with PIN-based session management and role-based access control (RBAC)",
        "Contributed to chart visualizations using Chart.js and Recharts for clinical data",
      ],
      tech: [
        "React.js",
        "Redux",
        "TypeScript",
        "Chart.js",
        "Socket.IO",
        "Tailwind CSS",
      ],
    },
    {
      company: "Wingify",
      role: "JavaScript Developer Intern",
      period: "July 2021 – April 2022",
      type: "Internship",
      location: "Remote",
      current: false,
      highlights: [
        "Contributed to the VWO editor team (used by 10,000+ businesses globally for A/B testing and UX optimization)",
        "Built reusable, JSON-configured UI components enabling non-engineers to customize interfaces without code changes",
        "Optimized cross-browser compatibility and performance across the editor interface",
        "Worked in Agile development, collaborating with product teams to enhance feature development velocity",
      ],
      tech: ["JavaScript", "React.js", "Redux", "Ag-Grid", "HTML", "CSS"],
    },
  ],

  education: {
    degree: "Bachelor of Engineering — Computer Science & Engineering",
    institution: "Government College of Engineering & Research, Awasari Khurd",
    location: "Pune, India",
    year: "2017 – 2021",
  },

  certifications: [
    {
      title: "Website Development",
      issuer: "Internshala Training",
      year: "2019",
    },
    {
      title: "Interview Preparation in Web Development",
      issuer: "Coding Ninjas",
      year: "2021",
    },
    {
      title: "Front End | Full Stack Web Development and DSA",
      issuer: "Coding Ninjas",
      year: "2021",
    },
    {
      title: "Introduction to JavaScript",
      issuer: "Coding Ninjas",
      year: "2021",
    },
  ],
} as const;

export type SiteData = typeof siteData;
