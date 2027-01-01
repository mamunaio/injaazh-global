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
    bio: "Mamun founded Injaazh in 2023. He leads website strategy, development planning, and technical SEO, helping business owners decide what to build first and how to measure its impact.",
    extendedBio: [
      "Before founding Injaazh, Mamun worked on at least 194 freelance projects from 2020 through 2022. His work ranged from writing product descriptions and website copy to designing and managing websites. That experience still shapes how he approaches a new site. What does a customer need to know before they call, request a quote, or place an order?",
      "For a local service business, that question might lead to a closer look at how customers find the right service page. Can they tell whether the company covers their neighborhood? Can they see an example of similar work and request an estimate from their phone?",
      "Mamun connects those decisions to the technical plan. For a redesign, that includes identifying pages customers already find through search, planning redirects when addresses change, and deciding which actions to track after launch. For an online store, the focus might be where shoppers leave the path from a product page to checkout.",
      "His work at Injaazh brings together web development, search, and analytics. The aim is to give a business owner a practical way to judge the next improvement, whether that means clarifying a service page or fixing a form that customers struggle to finish.",
    ],
    image: "/assets/mamun.ceo.webp",
    color: "#6324FC",
    tags: ["Strategy", "Next.js", "Technical SEO", "Growth"],
    expertise: ["Website Strategy", "Technical SEO", "Web Development", "Next.js & React", "E-commerce", "Web Analytics"],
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
        description: "Built and scaled a digital agency serving international clients. Setting technical standards for headless commerce builds and advanced SEO strategies, while directly overseeing analytics infrastructure (GA4, Looker Studio) to track client revenue.",
      },
      {
        role: "SEO Specialist",
        company: "Flooring Pros Of Augusta & Venusia Aesthetic Medical",
        duration: "Jan 2023 - Jun 2025",
        description: "Executed comprehensive site-wide SEO audits boosting organic traffic by up to 70%. Improved website accessibility to WCAG 2.2 Level AA and enhanced server security, thwarting over 300 potential breaches.",
      }
    ],
    achievements: [
      "Delivered web and digital projects for international clients.",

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
    bio: "Imtiaz coordinates the people, schedules, and review stages behind a website launch. He helps the team identify what needs approval and which tasks depend on it.",
    extendedBio: [
      "A launch date depends on a series of smaller decisions. On a website redesign, the development team might be ready to build a service page while the business owner is still deciding which services to feature. Imtiaz plans around those dependencies so the team knows what can move ahead and where a decision is needed.",
      "His role spans project planning, coordination, and quality checks. When feedback comes in, he helps organize the work by priority and identify who needs to review the changes. A correction to an office address and a request to add a second location may sound similar, but they can have very different effects on the schedule.",
      "As launch approaches, the focus shifts to what remains open. That can include content awaiting approval, a change that needs another review on mobile, or a task that can wait until after the site goes live.",
    ],
    image: "/assets/team_imtiaz_real.webp",
    color: "#4A90E2",
    tags: ["Operations", "Precision", "Delivery"],
    expertise: ["Project Management", "Team Coordination", "Quality Assurance", "Resource Planning"],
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
    bio: "Sakib leads the engineering team. He maps out how your website will work with the software your business already uses and guides developers as they build those connections.",
    extendedBio: [
      "Consider a business that wants online appointment requests to appear in its scheduling software. One of the first decisions is what the customer can actually book. Can they reserve a time on the spot, or does someone in the office need to confirm it?",
      "Sakib translates decisions like these into a plan for the people building the website and the systems behind it. That includes identifying which application owns the schedule, what information the website needs to send, and what a customer should see if a time slot is no longer available.",
      "He also guides the engineering team on how different parts of a project fit together. For a company adding a second location, that might mean deciding which booking rules the locations share and which need to stay separate. Those decisions shape how much work a future change will require.",
    ],
    image: "/assets/team_ruhin_real.webp",
    color: "#50E3C2",
    tags: ["Technology", "Strategy", "Execution"],
    expertise: ["Technical Leadership", "System Design", "API Integration", "Cloud Infrastructure"],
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
    bio: "Ismail builds the systems behind website forms, customer accounts, and business applications. His work covers how information is checked, stored, and shared with other software.",
    extendedBio: [
      "What happens after a customer submits a quote request? The website needs to check the information, save a record, and make it available to the right people. Ismail works on the server and database code that handles those steps.",
      "An important part of that work is deciding how records relate to each other. A property manager, for example, might request estimates for several buildings. Each request needs its own address and history, even when the same person handles every conversation.",
      "Ismail works with Laravel, Node.js, and databases to build these connections. His focus also includes who can view or update a record and how the system handles interruptions. If a separate sales tool is temporarily unavailable, the team needs a way to tell whether the original request was saved and what still needs to be sent.",
    ],
    image: "/assets/team_ismail_real.webp",
    color: "#F5A623",
    tags: ["Backend", "Laravel", "Security"],
    expertise: ["Backend Development", "Laravel & Node.js", "Database Design", "Access Control"],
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
    bio: "Shanto builds interactive websites and applications with React and TypeScript. He connects the screens customers use to the systems that handle their requests, from the first tap to the confirmation message.",
    extendedBio: [
      "A customer finishes a long form on a phone and taps Submit. For the next few seconds, the most important part of the page is the message that tells them what is happening. Shanto works on these interactions, including how a page responds while it waits for an answer.",
      "His work connects the interface to the software behind it. For example, if a customer changes a delivery address, the available options and price may change too. The screen needs to reflect the latest selection, even if an earlier request takes longer to return.",
      "Shanto also works on how people recover when something goes wrong. A useful error message points to the field that needs attention and leaves the rest of the form intact. On a small screen, that can spare a customer from scrolling back through several steps to find a single mistake.",
    ],
    image: "/assets/team_shanto_real.webp",
    color: "#BD10E0",
    tags: ["Full-Stack", "React", "Real-time"],
    expertise: ["React & TypeScript", "Full-Stack Development", "API Integration", "State Management"],
  },
];
