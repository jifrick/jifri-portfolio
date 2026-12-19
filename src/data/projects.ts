export interface StorySection {
  eyebrow?: string;
  title: string;
  description: string;
  imageSrc?: string;
  layout?: 'full' | 'text-image' | 'image-text' | 'two-images';
  caption?: string;
}

export interface TechDetailGridItem {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  number: string;
  name: string;
  category: string;
  collection: 'yawmatic' | 'independent';
  status: 'Building' | 'Preparing for launch' | 'Live' | 'Prototype' | 'Demo included';
  year?: string;
  coreHeadline: string;
  shortDescription: string;
  longDescription: string;
  problem?: string;
  approachSteps?: string[];
  storySections?: StorySection[];
  role: string[];
  techStack: string[];
  techDetailsGrid?: TechDetailGridItem[];
  outcome?: string;
  liveUrl?: string;
  githubUrl?: string;
  isPrimary: boolean;
  imageSrc?: string;
  aiDisclosure?: string;
  confirmedSections?: string[];
  deepTechnicalDetails?: {
    realWorldProblem: string;
    coreWorkflow: string[];
    dbArchitecture: string;
  };
}

export const PROJECTS: Project[] = [
  {
    id: 'yawmatic',
    collection: 'yawmatic',
    number: '01',
    name: 'YAWMATIC',
    category: "Company website",
    status: "Live",
    year: '2026',
    coreHeadline: "A company website for the studio I founded.",
    shortDescription: "The public site for the company I founded, with its services, projects, and paths for clients and creative collaborators.",
    longDescription: "I founded Yawmatic to design and build websites, web apps, and digital products. I developed the company site to show what we do, present our work, and give clients and creators a clear way to get in touch.",
    problem: "A studio site has to explain what the company builds and make it easy for prospects and creators to find the right next step.",
    approachSteps: ['Brand Identity', 'Digital Experience', 'Component System', 'Full-Stack Implementation'],
    storySections: [
      {
        "title": "Work, services, and collaboration",
        "description": "Project pages show what Yawmatic builds. Service pages explain the studio’s offer, and the creator area gives collaborators a separate entry point."
      }
    ],
    role: ['Founder', 'Creative Direction', 'Brand Design', 'UI/UX', 'Full-Stack Development'],
    techStack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Vite",
      "Vercel"
    ],
    techDetailsGrid: [
      {
        "label": "FRONTEND",
        "value": "HTML, CSS, JavaScript"
      },
      {
        "label": "BUILD & HOSTING",
        "value": "Vite and Vercel"
      }
    ],
    outcome: "The site gives Yawmatic a public home for its services, portfolio, and creator program.",
    liveUrl: "https://yawmatic.online/",
    githubUrl: "https://github.com/jifrick/YAWMATIC",
    isPrimary: true,
    imageSrc: '/assets/projects/yawmatic.webp',
    aiDisclosure: 'Built independently with AI-assisted development workflows. AI was used as a development and learning aid for research, implementation assistance, debugging and exploring solutions. Product direction, UX decisions, architecture and final implementation were guided and reviewed by Jifri C.K.'
  },
  {
    id: 'rental-book',
    collection: 'yawmatic',
    number: '02',
    name: 'Rental Book',
    category: "Rental management software",
    status: 'Building',
    year: '2026',
    coreHeadline: 'Turning a real rental business into a digital product.',
    shortDescription: "Equipment inventory, active rentals, returns, deposits, and customer balances in one workspace.",
    longDescription: 'Rental Book is a rental management product designed around the workflows of tool and equipment rental businesses. The idea came from a real rental business in my family and is being developed as a product that could potentially support other rental businesses as well.',
    problem: 'Tool and machine rental businesses face operational friction tracking items across active rentals, managing deposits, recording equipment returns, and maintaining customer histories on paper.',
    approachSteps: ['Real Business Workflow', 'Product Direction', 'UX Design', 'RLS Database Architecture', 'Working SaaS Product'],
    storySections: [
      {
        eyebrow: '01 — MANAGEMENT WORKSPACE',
        title: 'Centralized Rental Operations',
        description: 'Centralized workspace providing real-time visibility over active rentals, tool and machine inventory, customer profiles, and pending customer balances.',
        imageSrc: '/assets/projects/rental-book.webp',
        layout: 'full'
      },
      {
        eyebrow: '02 — WORKFLOW AUTOMATION',
        title: 'Equipment Returns & Payment Auditing',
        description: 'Streamlined workflow for logging tool returns, inspecting equipment condition, recording deposits, and updating tenant balance ledgers accurately.',
        layout: 'image-text'
      }
    ],
    role: ['Product Design', 'UI/UX', 'Full-Stack Development', 'Backend Integration', 'Database Architecture'],
    techStack: ['React', 'TypeScript', 'Vite', 'Supabase', 'PostgreSQL', 'Supabase Auth', 'Row Level Security', 'Vercel', 'Git', 'GitHub'],
    techDetailsGrid: [
      { label: 'AUTHENTICATION', value: 'Supabase Auth' },
      { label: 'DATABASE', value: 'PostgreSQL' },
      { label: 'ACCESS CONTROL', value: 'Row Level Security (RLS)' },
      { label: 'DEPLOYMENT', value: 'Vercel' }
    ],
    outcome: 'A working rental management SaaS platform that digitizes paper-based rental operations into a secure, tenant-isolated digital workspace.',
    liveUrl: 'https://ck-rental-book.vercel.app',
    githubUrl: 'https://github.com/jifrick/rental-book',
    isPrimary: true,
    imageSrc: '/assets/projects/rental-book.webp',
    aiDisclosure: 'Built independently with AI-assisted development workflows. AI was used as a development and learning aid for research, implementation assistance, debugging and exploring solutions. Product direction, UX decisions, architecture and final implementation were guided and reviewed by Jifri C.K.',
    deepTechnicalDetails: {
      realWorldProblem: 'Tool and machine rental businesses face operational friction tracking items across active rentals, managing deposits, recording equipment returns, and maintaining customer histories on paper.',
      coreWorkflow: [
        'Shop workspace selection & setup',
        'Tool & machine inventory management',
        'Customer record verification',
        'Rental creation & agreement recording',
        'Equipment return & condition inspection',
        'Payment processing & balance tracking',
        'Rental history & tenant data auditing'
      ],
      dbArchitecture: 'Database-level tenant-aware access using RLS (Row Level Security) in PostgreSQL, ensuring private workspaces maintain full isolation at the query level.'
    }
  },
  {
    id: 'webinvite',
    collection: 'yawmatic',
    number: '03',
    name: 'WEBINVITE.IN',
    category: "Event websites",
    status: 'Preparing for launch',
    year: '2026',
    coreHeadline: 'Turning invitations into digital experiences.',
    shortDescription: "Shareable event sites with schedules, venue directions, galleries, and RSVPs.",
    longDescription: 'WEBINVITE.IN converts traditional paper invitations into interactive web experiences. Built to give event hosts custom event landing pages with event schedules, location directions, RSVP management, and gallery showcases.',
    problem: 'Traditional paper invitations lack interactive capabilities such as instant location directions, schedule timelines, dynamic RSVP tracking, and multimedia event galleries.',
    approachSteps: ['Paper Invitation', 'Digital Event Landing Page', 'RSVP & Schedule Engine', 'Responsive Web Experience'],
    storySections: [
      {
        eyebrow: '01 — DIGITAL INVITATION EXPERIENCE',
        title: 'Interactive Event Web Pages',
        description: 'Custom event web experiences engineered to provide guests with interactive event timelines, venue location directions, and instant RSVP submission.',
        imageSrc: '/assets/projects/webinvite.webp',
        layout: 'full'
      }
    ],
    role: ['Founder', 'Product Direction', 'UI/UX', 'Development', 'Branding', 'Creative Direction'],
    techStack: ['React', 'TypeScript', 'Vite', 'Vercel', 'Git', 'GitHub'],
    techDetailsGrid: [
      { label: 'FRONTEND', value: 'React · TypeScript · Vite' },
      { label: 'INTERACTION DESIGN', value: 'CSS Modules & Smooth Motion' },
      { label: 'DEPLOYMENT', value: 'Vercel' }
    ],
    outcome: 'A digital event invitation product that replaces static paper invites with responsive, interactive web experiences.',
    liveUrl: 'https://webinvitein.vercel.app',
    githubUrl: 'https://github.com/jifrick/webinvite',
    isPrimary: true,
    imageSrc: '/assets/projects/webinvite.webp'
  },
  {
    id: 'badrulhuda',
    collection: 'yawmatic',
    number: '04',
    name: 'Badrulhuda Academy',
    category: "Client website",
    status: 'Live',
    year: '2025',
    coreHeadline: 'A website I built for an institution I once studied at.',
    shortDescription: "An academy website that brings admissions, academic programs, facilities, and events together.",
    longDescription: 'Badrulhuda Academy is an institutional website built for an educational academy I once attended. I translated institutional requirements into a structured, accessible web presence covering admissions, academic programs, facilities, events, and charity initiatives.',
    problem: 'The academy required a clear, accessible digital presence to present academic programs, admission requirements, campus facilities, and charity projects to prospective students, parents, and donors.',
    approachSteps: ['Institutional Requirements', 'Information Architecture', 'Accessible Web Design', 'Production Deployment'],
    storySections: [
      {
        eyebrow: '01 — INSTITUTIONAL WEBSITE',
        title: 'Structured Educational Portal',
        description: 'Clear, accessible web presence organizing complex institutional information into intuitive sections for students, parents, and community members.',
        imageSrc: '/assets/projects/badrulhuda.webp',
        layout: 'full'
      }
    ],
    role: ['UI/UX', 'Web Design', 'Frontend Development', 'Information Architecture', 'Content Structure'],
    techStack: [
      "Next.js",
      "React",
      "TypeScript"
    ],
    techDetailsGrid: [
      {
        "label": "FRONTEND",
        "value": "Next.js, React, TypeScript"
      },
      {
        "label": "SCOPE",
        "value": "Admissions, courses, and public information"
      }
    ],
    outcome: 'A live institutional website currently utilized by Badrulhuda Academy to manage public admissions, program listings, and community communication.',
    liveUrl: 'https://www.badrulhuda.com',
    githubUrl: 'https://github.com/jifrick/badrulhuda',
    isPrimary: true,
    imageSrc: '/assets/projects/badrulhuda.webp',
    confirmedSections: ['Home', 'About', 'Programs', 'Facilities', 'Gallery', 'Admissions', 'Events', 'Charity', 'Contact']
  },
  {
    id: 'yawmatic-collective',
    collection: 'yawmatic',
    number: '05',
    name: "Yawmatic Collective",
    category: "Creator platform",
    status: 'Building',
    year: '2026',
    coreHeadline: 'A platform expanding on creative collaboration and application workflows.',
    shortDescription: "A platform for creator discovery, applications, onboarding, and member dashboards.",
    longDescription: "The Collective supports Yawmatic’s creator program. It includes a public creator directory and application flow, alongside accounts and a private dashboard for members.",
    problem: 'Supporting creative ventures requires dedicated web application infrastructure, authentication flows, and private database storage tailored for collaborative tools.',
    approachSteps: ['Ecosystem Strategy', 'User Authentication', 'Database Schema', 'Application Dashboard'],
    storySections: [
      {
        eyebrow: '01 — PLATFORM DASHBOARD',
        title: 'Application Workspaces',
        description: 'Responsive web dashboard featuring authenticated user accounts, secure backend endpoints, and structured application storage.',
        imageSrc: '/assets/projects/yawmatic-collective.webp',
        layout: 'full'
      }
    ],
    role: ['Product Design', 'UI/UX', 'Full-Stack Development', 'Database Schema'],
    techStack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Supabase",
      "PostgreSQL",
      "Vercel"
    ],
    techDetailsGrid: [
      {
        "label": "FRONTEND",
        "value": "HTML, CSS, JavaScript"
      },
      {
        "label": "ACCOUNTS & DATA",
        "value": "Supabase and PostgreSQL"
      }
    ],
    outcome: 'A scalable web application platform expanding the capabilities of the YAWMATIC digital ecosystem.',
    isPrimary: true,
    imageSrc: '/assets/projects/yawmatic-collective.webp',
    liveUrl: "https://yawmatic.online/creators"
  },
  {
    "id": "kaithaangu",
    "name": "Kaithaangu",
    "category": "Community giving",
    "collection": "yawmatic",
    "status": "Building",
    "coreHeadline": "A way to pass usable items on to people who need them.",
    "shortDescription": "A community giving platform for listing surplus goods and coordinating handovers.",
    "longDescription": "Kaithaangu brings item listings and handover coordination into one workflow. It’s designed for non-commercial giving and keeps recipient privacy in view.",
    "role": [
      "Product design",
      "Full-stack development"
    ],
    "techStack": [
      "React",
      "TypeScript",
      "Supabase"
    ],
    "approachSteps": [
      "Item listings",
      "Recipient requests",
      "Handover coordination"
    ],
    "imageSrc": "/assets/projects/kaithaangu-screen.webp",
    "liveUrl": "https://kaithaangu.vercel.app/",
    "number": "06",
    "isPrimary": false
  },
  {
    "id": "helplink",
    "name": "HelpLink",
    "category": "Community resources",
    "collection": "yawmatic",
    "status": "Building",
    "coreHeadline": "Useful opportunities in one searchable directory.",
    "shortDescription": "Find scholarships, internships, developer tools, and community support in a searchable directory.",
    "longDescription": "HelpLink makes it easier to discover and share educational opportunities and public-interest resources. People can filter and bookmark listings, submit resources, and report outdated entries for review.",
    "role": [
      "Product design",
      "Full-stack development"
    ],
    "techStack": [
      "Python",
      "FastAPI",
      "JavaScript"
    ],
    "githubUrl": "https://github.com/jifrick/HelpLink",
    "approachSteps": [
      "Resource discovery",
      "Community submissions",
      "Moderation"
    ],
    "imageSrc": "/assets/projects/helplink-screen.webp",
    "liveUrl": "https://helplink-flame.vercel.app/",
    "number": "07",
    "isPrimary": false
  },
  {
    "id": "freshflow",
    "name": "FreshFlow",
    "category": "Food supply software",
    "collection": "independent",
    "status": "Demo included",
    "coreHeadline": "A workspace for suppliers managing fresh stock.",
    "shortDescription": "A demo that helps suppliers prioritize fresh inventory and compare it with buyer demand.",
    "longDescription": "FreshFlow helps suppliers identify stock that needs attention, compare available actions with buyer demand, and record the outcome. The interactive demo uses sample inventory and offers.",
    "role": [
      "Product design",
      "Full-stack development"
    ],
    "techStack": [
      "React",
      "TypeScript",
      "Supabase"
    ],
    "githubUrl": "https://github.com/jifrick/freshflow",
    "approachSteps": [
      "Inventory review",
      "Buyer matching",
      "Outcome tracking"
    ],
    "imageSrc": "/assets/projects/freshflow-screen.webp",
    "number": "08",
    "isPrimary": false
  },
  {
    "id": "rainready",
    "imageSrc": "/assets/projects/rainready-screen.webp",
    "name": "RainReady",
    "category": "Weather mapping prototype",
    "collection": "independent",
    "status": "Prototype",
    "coreHeadline": "An interactive map for exploring local flood risk.",
    "shortDescription": "A map prototype that combines rainfall forecasts and flood-prone locations.",
    "longDescription": "RainReady explores how hourly rainfall forecasts, mapped hotspots, and community reports can be presented in a street-level map. It was built as a prototype.",
    "role": [
      "Interface design",
      "Full-stack development"
    ],
    "techStack": [
      "Python",
      "FastAPI",
      "Leaflet",
      "Gemini"
    ],
    "approachSteps": [
      "Map interaction",
      "Forecast integration",
      "Community reports"
    ],
    "number": "09",
    "isPrimary": false
  },
  {
    "id": "skillmap",
    "imageSrc": "/assets/projects/skillmap-screen.webp",
    "name": "SkillMap",
    "category": "Learning dashboard",
    "collection": "independent",
    "status": "Prototype",
    "coreHeadline": "Track skills and turn gaps into a learning plan.",
    "shortDescription": "A dashboard prototype for skills, learning roadmaps, projects, and public profiles.",
    "longDescription": "SkillMap brings onboarding, skill tracking, learning roadmaps, project records, and gap analysis into one web application.",
    "role": [
      "Product design",
      "Web development"
    ],
    "techStack": [
      "React",
      "TypeScript",
      "Vite"
    ],
    "number": "10",
    "isPrimary": false
  },
  {
    "id": "museum",
    "imageSrc": "/assets/projects/museum-screen.webp",
    "name": "Museum",
    "category": "Interactive 3D prototype",
    "collection": "independent",
    "status": "Prototype",
    "coreHeadline": "A browser-based 3D gallery.",
    "shortDescription": "An interactive 3D museum with guided tours and editable exhibits.",
    "longDescription": "Museum explores presenting exhibits in a walkable 3D space. The prototype includes guided stops, desktop and touch controls, and a curator mode for editing and saving gallery layouts.",
    "role": [
      "Interaction design",
      "Web development"
    ],
    "techStack": [
      "React",
      "TypeScript",
      "Three.js"
    ],
    "number": "11",
    "isPrimary": false
  },
  {
    "id": "yawmi",
    "imageSrc": "/assets/projects/yawmi-screen.webp",
    "number": "12",
    "name": "Yawmi Estimate Maker",
    "category": "Business tools",
    "collection": "yawmatic",
    "status": "Live",
    "coreHeadline": "An estimate builder for service businesses.",
    "shortDescription": "Build an itemized estimate and download a client-ready PDF.",
    "longDescription": "Yawmi calculates totals from editable line items, discounts, and taxes. It saves drafts in the browser and produces both a downloadable PDF and a print view.",
    "liveUrl": "https://yawmi.yawmatic.online/",
    "githubUrl": "https://github.com/jifrick/yawmi-estimates",
    "role": [
      "Product design",
      "Web development"
    ],
    "techStack": [
      "JavaScript",
      "Vite",
      "jsPDF"
    ],
    "isPrimary": false
  },
  {
    "id": "yawmatic-keep",
    "imageSrc": "/assets/projects/yawmatic-keep-screen.webp",
    "number": "13",
    "name": "Yawmatic Keep",
    "category": "Document management",
    "collection": "yawmatic",
    "status": "Live",
    "coreHeadline": "A document vault designed to work offline.",
    "shortDescription": "Organize documents and bills on your device and track renewal dates.",
    "longDescription": "Keep uses browser storage for files, with expiry reminders and tools for extracting text from PDFs and images. Optional sync covers document metadata.",
    "liveUrl": "https://keep.yawmatic.online/",
    "githubUrl": "https://github.com/jifrick/yawmatic-keep",
    "role": [
      "Product design",
      "Web development"
    ],
    "techStack": [
      "Next.js",
      "IndexedDB",
      "PDF.js",
      "Tesseract.js"
    ],
    "isPrimary": false
  },
  {
    "id": "yawmatic-moments",
    "imageSrc": "/assets/projects/yawmatic-moments-screen.webp",
    "number": "14",
    "name": "Yawmatic Moments",
    "category": "Event publishing",
    "collection": "yawmatic",
    "status": "Live",
    "coreHeadline": "Event posters and agendas from one editor.",
    "shortDescription": "Design an event poster and matching agenda, then export them to share.",
    "longDescription": "Moments creates poster and story PNGs, plus a printable PDF agenda. Drafts are stored on the current device and exports are generated in the browser.",
    "liveUrl": "https://moments.yawmatic.online/",
    "githubUrl": "https://github.com/jifrick/yawmatic-moments",
    "role": [
      "Product design",
      "Web development"
    ],
    "techStack": [
      "TypeScript",
      "Vite",
      "IndexedDB"
    ],
    "isPrimary": false
  },
  {
    "id": "developer-tools",
    "imageSrc": "/assets/projects/developer-tools-screen.webp",
    "number": "15",
    "name": "Yawmatic Developer Tools",
    "category": "Browser tools",
    "collection": "yawmatic",
    "status": "Live",
    "coreHeadline": "Five utilities for designers and web developers.",
    "shortDescription": "A suite covering color, typography, images, page metadata, and motion.",
    "longDescription": "Palette checks color contrast, Type Studio previews type scales, Image Lab processes images, Meta Preview shows page metadata previews, and Motion Studio creates web animations. The tools share one codebase and have individual web addresses.",
    "liveUrl": "https://yawmatic.online/products#developer",
    "githubUrl": "https://github.com/jifrick/yawmatic-devtools",
    "role": [
      "Product design",
      "Web development"
    ],
    "techStack": [
      "HTML",
      "CSS",
      "JavaScript",
      "Canvas"
    ],
    "isPrimary": false
  },
  {
    "id": "website-planner",
    "imageSrc": "/assets/projects/website-planner-screen.webp",
    "number": "16",
    "name": "Yawmatic Website Planner",
    "category": "Website planning",
    "collection": "yawmatic",
    "status": "Live",
    "coreHeadline": "A starting point for planning a small business website.",
    "shortDescription": "Turn a project idea into a page map, homepage outline, and launch checklist.",
    "longDescription": "The planner prompts business owners for the decisions that shape a website brief and translates their answers into a suggested structure and launch checklist.",
    "liveUrl": "https://yawmatic.online/website-planner",
    "role": [
      "Product design",
      "Web development"
    ],
    "techStack": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "isPrimary": false
  },
  {
    "id": "yawmatic-skills",
    "imageSrc": "/assets/projects/yawmatic-skills-screen.webp",
    "number": "17",
    "name": "Yawmatic Skills",
    "category": "AI workflows",
    "collection": "yawmatic",
    "status": "Live",
    "coreHeadline": "Downloadable workflows for recurring creative and business tasks.",
    "shortDescription": "An AI workflow library for creators, small businesses, and web teams.",
    "longDescription": "The library includes worked examples and lets visitors download individual workflows or a collection. It covers tasks such as planning videos, writing business content, and preparing website launches.",
    "liveUrl": "https://yawmatic.online/skills",
    "githubUrl": "https://github.com/jifrick/yawmatic-skills",
    "role": [
      "Product design",
      "Web development"
    ],
    "techStack": [
      "Markdown",
      "HTML",
      "CSS"
    ],
    "isPrimary": false
  },
  {
    "id": "paperplay",
    "imageSrc": "/assets/projects/paperplay-screen.webp",
    "number": "18",
    "name": "PaperPlay",
    "category": "Interactive web app",
    "collection": "yawmatic",
    "status": "Live",
    "coreHeadline": "Notebook games rebuilt for the browser.",
    "shortDescription": "A collection of interactive notebook games with a paper-inspired interface.",
    "longDescription": "PaperPlay brings familiar notebook games into one browser app. It includes dedicated game screens and deterministic game logic covered by automated tests.",
    "liveUrl": "https://paperplay.yawmatic.online/",
    "githubUrl": "https://github.com/jifrick/paperplay",
    "role": [
      "Product design",
      "Web development"
    ],
    "techStack": [
      "React",
      "TypeScript",
      "Vite"
    ],
    "isPrimary": false
  }
];
