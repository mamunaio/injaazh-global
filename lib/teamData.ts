export interface SocialLinks {
  linkedin?: string;
  twitter?: string;
  github?: string;
  website?: string;
  email?: string;
}

export interface Experience {
  role: string;
  company: string;
  duration: string;
  description: string;
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
}

export interface TeamMember {
  id: string;
  slug: string;
  name: string;
  role: string;
  bio: string;
  extendedBio?: string[];
  image: string;
  color: string;
  tags: string[];
  socials?: SocialLinks;
  expertise?: string[];
  experience?: Experience[];
  achievements?: string[];
  education?: Education[];
}

export const teamMembers: TeamMember[] = [
  {
    id: "01",
    slug: "md-mamun-hossain",
    name: "Md Mamun Hossain",
    role: "Founder & Chief Architect",
    bio: "The visionary leader behind INJAAZH, MD Mamun specializes in orchestrating digital ecosystems that drive exponential growth for global enterprises.",
    extendedBio: [
      "\"Most websites don't have a traffic problem. They have a strategy problem.\"",
      "As the Founder & CEO of Injaazh, Md Mamun leads a high-performance digital agency that has delivered 500+ projects for 1,000+ clients across 25+ countries. He also serves as the CTO of RH International Sourcing Center, orchestrating the technical strategy for its global digital infrastructure.",
      "His expertise lies in building lightning-fast, conversion-focused web applications using Next.js, React, and Node.js. Beyond development, his SEO strategy focuses on Technical SEO, Core Web Vitals, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO)—ensuring brands dominate both traditional and AI-powered search.",
      "Whether it's scaling a headless commerce architecture or turning marketing spend into trackable revenue with GA4 and Looker Studio, Mamun ensures every digital asset is engineered for measurable business growth."
    ],
    image: "/assets/mamun.ceo.webp",
    color: "#6324FC",
    tags: ["Strategy", "Next.js", "Technical SEO", "Growth"],
    expertise: ["Digital Strategy", "Enterprise Architecture", "Next.js & React", "AEO & GEO Optimization", "Technical SEO", "Business Operations"],
    experience: [
      {
        role: "Chief Technology Officer",
        company: "RH International Sourcing Center",
        duration: "Jun 2026 - Present",
        description: "Leading the technical strategy and execution behind the company's global web presence and e-commerce infrastructure. Architecting high-performance Next.js applications and driving search dominance through advanced technical SEO and Core Web Vitals improvements.",
      },
      {
        role: "Chief Operating Officer",
        company: "CodeNext IT Solution",
        duration: "Oct 2025 - Present",
        description: "Overseeing day-to-day operations across development, UI/UX design, and digital marketing teams. Streamlining internal workflows and ensuring project deliverables consistently meet rigorous quality standards and deadlines.",
      },
      {
        role: "Founder & CEO",
        company: "INJAAZH",
        duration: "Apr 2023 - Present",
        description: "Built and scaled a global digital agency delivering 500+ projects across 25+ countries. Setting technical standards for headless commerce builds and advanced SEO strategies, while directly overseeing analytics infrastructure (GA4, Looker Studio) to track client revenue.",
      },
      {
        role: "SEO Specialist",
        company: "Flooring Pros Of Augusta & Venusia Aesthetic Medical",
        duration: "Jan 2023 - Jun 2025",
        description: "Executed comprehensive site-wide SEO audits boosting organic traffic by up to 70%. Improved website accessibility to WCAG 2.2 Level AA and enhanced server security, thwarting over 300 potential breaches.",
      }
    ],
    achievements: [
      "Delivered 500+ web and digital projects for 1,000+ clients across 25+ countries.",
      "Generated $50,000+ in direct client revenue through strategic partnerships and account management.",
      "Grew organic clicks for an enterprise client from 394 to 20,200 in 6 months using purely Technical SEO and strategy.",
      "Reduced client website downtime by 98% and improved page load times by 40% through architectural optimizations."
    ],
    education: [
      {
        degree: "Master of Social Science, Political Science and Government",
        institution: "Bhawal Badre Alam Govt. College",
        year: "2026 - 2027",
      },
      {
        degree: "Bachelor of Social Science, Political Science and Government",
        institution: "National University, Bangladesh",
        year: "2017 - 2024",
      }
    ],
    socials: {
      linkedin: "https://www.linkedin.com/in/mdmamunhossain-webdev/",
      twitter: "https://x.com/mrmamunx",
      github: "https://github.com/mamunaio",
      email: "mailto:mamun@injaazh.com",
    },
  },
  {
    id: "02",
    slug: "imtiaz-ahmed",
    name: "Imtiaz Ahmed",
    role: "Head of Global Operations",
    bio: "Driving operational excellence, Imtiaz ensures that every project at INJAAZH is executed with surgical precision and absolute efficiency.",
    extendedBio: [
      "Imtiaz specializes in optimizing cross-functional team workflows and delivering complex digital projects on aggressive timelines.",
      "His background in global business operations enables him to streamline the development lifecycle from initial discovery to final deployment."
    ],
    image: "/assets/team_imtiaz_real.webp",
    color: "#4A90E2",
    tags: ["Operations", "Precision", "Delivery"],
    expertise: ["Project Management", "Agile Methodologies", "Resource Allocation", "Quality Assurance"],
    socials: {
      linkedin: "https://www.linkedin.com/in/imtiaz-cnits/",
      email: "mailto:imtiaz@injaazh.com",
    },
  },
  {
    id: "03",
    slug: "sakib-hasan-ruhin",
    name: "Sakib Hasan Ruhin",
    role: "Co-Founder & Tech Lead",
    bio: "A technical strategist who bridges the gap between complex software engineering and high-level business objectives.",
    extendedBio: [
      "As a core technical leader, Sakib is responsible for establishing best engineering practices and leading our development squads.",
      "He focuses on robust backend integrations and high-performance frontend delivery, ensuring every product is built to scale."
    ],
    image: "/assets/team_ruhin_real.webp",
    color: "#50E3C2",
    tags: ["Technology", "Strategy", "Execution"],
    expertise: ["Technical Leadership", "System Design", "Cloud Infrastructure", "API Architecture"],
    socials: {
      linkedin: "https://www.linkedin.com/in/sakibhasanruhin/",
      email: "mailto:sakib@injaazh.com",
    },
  },
  {
    id: "04",
    slug: "ismail-hossain",
    name: "Ismail Hossain",
    role: "Senior Backend Architect",
    bio: "Specializing in robust backend architectures, Ismail builds secure and scalable server-side systems that power high-traffic platforms.",
    extendedBio: [
      "Ismail is a master of server-side engineering, working extensively with Laravel, Node.js, and advanced database architectures.",
      "He ensures that our platforms are fortified against vulnerabilities and engineered for maximum data throughput."
    ],
    image: "/assets/team_ismail_real.webp",
    color: "#F5A623",
    tags: ["Backend", "Laravel", "Security"],
    expertise: ["Backend Development", "Laravel", "Database Design", "Security Optimization"],
    socials: {
      linkedin: "https://www.linkedin.com/in/ismail-cnits/",
      email: "mailto:ismail@injaazh.com",
    },
  },
  {
    id: "05",
    slug: "khandakar-shanto",
    name: "Khandakar Shanto",
    role: "Lead Full-Stack Engineer",
    bio: "An expert in modern full-stack development, Shanto crafts real-time web applications with a focus on speed and interactive fluidity.",
    extendedBio: [
      "Shanto excels in bridging the frontend and backend, seamlessly integrating complex APIs with highly reactive user interfaces.",
      "His deep understanding of React and modern state management leads to incredibly smooth and intuitive digital experiences."
    ],
    image: "/assets/team_shanto_real.webp",
    color: "#BD10E0",
    tags: ["Full-Stack", "React", "Real-time"],
    expertise: ["React", "TypeScript", "Full-Stack Development", "State Management"],
  },
];

export type SquadDiscipline = "Leadership" | "Engineering" | "Operations";

export interface TeamMemberVisualMeta {
  discipline: SquadDiscipline;
  badge: string;
  lightAccent: string;
  darkAccent: string;
  portrait: string;
  portraitPosition: string;
  summary: string;
  metrics: readonly {
    id: string;
    tag: string;
    from: number;
    to: number;
    prefix?: string;
    suffix?: string;
    label: string;
    detail: string;
    status: string;
    accent: string;
    lightAccent: string;
  }[];
}

export const teamMemberVisuals: Record<string, TeamMemberVisualMeta> = {
  "md-mamun-hossain": {
    discipline: "Leadership",
    badge: "FOUNDER",
    lightAccent: "#5220C6",
    darkAccent: "#A78BFA",
    portrait: "/assets/mamun-hossain-agency-headshot.webp",
    portraitPosition: "object-top",
    summary:
      "Leads Injaazh's technical vision across Next.js enterprise architecture, forensic Technical SEO (AEO/GEO), and revenue-focused digital growth for global clients.",
    metrics: [
      {
        id: "01",
        tag: "PROJECTS",
        from: 0,
        to: 500,
        suffix: "+",
        label: "Projects Delivered",
        detail: "Web platforms, headless commerce & SEO systems",
        status: "25+ Countries",
        accent: "#6324FC",
        lightAccent: "#5220C6",
      },
      {
        id: "02",
        tag: "CLIENTS",
        from: 0,
        to: 1000,
        suffix: "+",
        label: "Clients Supported",
        detail: "Global brands, SaaS teams & scaling enterprises",
        status: "Verified Track Record",
        accent: "#00E5FF",
        lightAccent: "#087889",
      },
      {
        id: "03",
        tag: "ORGANIC",
        from: 394,
        to: 20200,
        label: "Organic Clicks Peak",
        detail: "Scaled from 394 to 20,200 clicks in 6 months",
        status: "Technical SEO + GEO",
        accent: "#00FFA3",
        lightAccent: "#087C59",
      },
      {
        id: "04",
        tag: "UPTIME",
        from: 0,
        to: 98,
        suffix: "%",
        label: "Downtime Reduction",
        detail: "40% faster load speeds through edge refactoring",
        status: "Architecture First",
        accent: "#F59E0B",
        lightAccent: "#985600",
      },
    ],
  },
  "imtiaz-ahmed": {
    discipline: "Operations",
    badge: "OPERATIONS",
    lightAccent: "#1D5FA7",
    darkAccent: "#38BDF8",
    portrait: "/assets/team_imtiaz_real.webp",
    portraitPosition: "object-[center_20%]",
    summary:
      "Drives global operational precision, sprint governance, resource orchestration, and cross-timezone client SLA compliance across every delivery cycle.",
    metrics: [
      {
        id: "01",
        tag: "SLA",
        from: 0,
        to: 24,
        suffix: "h",
        label: "Response Guarantee",
        detail: "Cross-timezone project governance & client updates",
        status: "Global Operations",
        accent: "#4A90E2",
        lightAccent: "#1D5FA7",
      },
      {
        id: "02",
        tag: "DELIVERY",
        from: 0,
        to: 99,
        suffix: "%",
        label: "Milestone Precision",
        detail: "Structured agile sprints from discovery to launch",
        status: "On-Schedule Sprints",
        accent: "#00E5FF",
        lightAccent: "#087889",
      },
      {
        id: "03",
        tag: "MARKETS",
        from: 0,
        to: 25,
        suffix: "+",
        label: "Countries Coordinated",
        detail: "Client operations across US, UK, CA, AU & UAE",
        status: "Multi-Timezone Sync",
        accent: "#00FFA3",
        lightAccent: "#087C59",
      },
      {
        id: "04",
        tag: "FOCUS",
        from: 0,
        to: 4,
        label: "Core Pillars",
        detail: "PM, Agile Workflows, Allocation & QA Enforcement",
        status: "Zero Bloat Delivery",
        accent: "#6324FC",
        lightAccent: "#5220C6",
      },
    ],
  },
  "sakib-hasan-ruhin": {
    discipline: "Engineering",
    badge: "CO-FOUNDER · TECH LEAD",
    lightAccent: "#087C59",
    darkAccent: "#00FFA3",
    portrait: "/assets/team_ruhin_real.webp",
    portraitPosition: "object-[center_20%]",
    summary:
      "Co-leads system engineering standards, bridging complex product requirements into resilient Next.js frontends, cloud infrastructure, and clean API ecosystems.",
    metrics: [
      {
        id: "01",
        tag: "VITALS",
        from: 0,
        to: 99,
        suffix: "+",
        label: "Performance Standard",
        detail: "Core Web Vitals & edge-rendered frontend builds",
        status: "Next.js Architecture",
        accent: "#00FFA3",
        lightAccent: "#087C59",
      },
      {
        id: "02",
        tag: "CODE",
        from: 0,
        to: 100,
        suffix: "%",
        label: "In-House Engineering",
        detail: "Strict pull-request review & modular code quality",
        status: "Zero Tech Debt",
        accent: "#6324FC",
        lightAccent: "#5220C6",
      },
      {
        id: "03",
        tag: "SCALE",
        from: 0,
        to: 500,
        suffix: "+",
        label: "Squad Shipments",
        detail: "Web platforms, marketplaces & enterprise apps",
        status: "Production Hardened",
        accent: "#00E5FF",
        lightAccent: "#087889",
      },
      {
        id: "04",
        tag: "DISCIPLINES",
        from: 0,
        to: 4,
        label: "Architectural Domains",
        detail: "Tech Leadership, System Design, Cloud & APIs",
        status: "Full-Stack Vision",
        accent: "#F59E0B",
        lightAccent: "#985600",
      },
    ],
  },
  "ismail-hossain": {
    discipline: "Engineering",
    badge: "BACKEND ARCHITECT",
    lightAccent: "#985600",
    darkAccent: "#F59E0B",
    portrait: "/assets/team_ismail_real.webp",
    portraitPosition: "object-[center_20%]",
    summary:
      "Architects hardened server-side systems, Laravel & Node.js microservices, and high-throughput database pipelines built for enterprise security and scale.",
    metrics: [
      {
        id: "01",
        tag: "SECURITY",
        from: 0,
        to: 100,
        suffix: "%",
        label: "Hardened Backends",
        detail: "Vulnerability-vetted APIs & auth architectures",
        status: "Enterprise Security",
        accent: "#F59E0B",
        lightAccent: "#985600",
      },
      {
        id: "02",
        tag: "RELIABILITY",
        from: 0,
        to: 99,
        suffix: ".9%",
        label: "Service Uptime Focus",
        detail: "High-concurrency database & API throughput",
        status: "Resilient Pipelines",
        accent: "#00FFA3",
        lightAccent: "#087C59",
      },
      {
        id: "03",
        tag: "STACK",
        from: 0,
        to: 4,
        label: "Core Specialties",
        detail: "Backend Systems, Laravel, DB Design & Security",
        status: "Server-Side Mastery",
        accent: "#6324FC",
        lightAccent: "#5220C6",
      },
      {
        id: "04",
        tag: "LATENCY",
        from: 200,
        to: 40,
        prefix: "< ",
        suffix: "ms",
        label: "Query Optimization",
        detail: "Indexed schemas & tuned server-side execution",
        status: "High Throughput",
        accent: "#00E5FF",
        lightAccent: "#087889",
      },
    ],
  },
  "khandakar-shanto": {
    discipline: "Engineering",
    badge: "FULL-STACK LEAD",
    lightAccent: "#860B9E",
    darkAccent: "#E879F9",
    portrait: "/assets/team_shanto_real.webp",
    portraitPosition: "object-[center_20%]",
    summary:
      "Engineers real-time full-stack web applications with TypeScript, React, and modern state architectures focused on sub-second interactivity and clean UX.",
    metrics: [
      {
        id: "01",
        tag: "MOTION",
        from: 0,
        to: 60,
        suffix: "fps",
        label: "Interactive Fluidity",
        detail: "Reactive UI architecture & smooth transitions",
        status: "Real-Time UX",
        accent: "#BD10E0",
        lightAccent: "#860B9E",
      },
      {
        id: "02",
        tag: "TYPING",
        from: 0,
        to: 100,
        suffix: "%",
        label: "TypeScript Strictness",
        detail: "End-to-end typed React & API integrations",
        status: "Maintainable Code",
        accent: "#6324FC",
        lightAccent: "#5220C6",
      },
      {
        id: "03",
        tag: "STACK",
        from: 0,
        to: 4,
        label: "Core Capabilities",
        detail: "React, TypeScript, Full-Stack & State Systems",
        status: "Modern Frontend",
        accent: "#00E5FF",
        lightAccent: "#087889",
      },
      {
        id: "04",
        tag: "DELIVERY",
        from: 0,
        to: 24,
        suffix: "h",
        label: "Iteration Cadence",
        detail: "Rapid prototyping to production deployment",
        status: "High-Velocity Ship",
        accent: "#00FFA3",
        lightAccent: "#087C59",
      },
    ],
  },
};

export function getTeamMemberVisuals(member: TeamMember): TeamMemberVisualMeta {
  return (
    teamMemberVisuals[member.slug] ?? {
      discipline: "Engineering",
      badge: member.tags[0]?.toUpperCase() ?? "ARCHITECT",
      lightAccent: "#5220C6",
      darkAccent: member.color,
      portrait: member.image,
      portraitPosition: "object-[center_20%]",
      summary: member.bio,
      metrics: [
        {
          id: "01",
          tag: "SQUAD",
          from: 0,
          to: 100,
          suffix: "%",
          label: "In-House Execution",
          detail: "Direct collaboration across Injaazh builds",
          status: "Core Member",
          accent: "#6324FC",
          lightAccent: "#5220C6",
        },
      ],
    }
  );
}

