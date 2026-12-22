/**
 * All the content of the website lives in this file.
 * To change text, links, projects or prices, edit the objects below —
 * the components in src/components/site only display what is written here.
 */

/* ───────────────────────── Personal details ───────────────────────── */

export const profile = {
  name: "Aditya Jha",
  wordmark: "ADITYA JHA",
  degree: "B.Tech — Computer Science and Engineering",
  institute: "Indian Institute of Information Technology Kalyani",
  instituteShort: "IIIT Kalyani",
  focus: "Cybersecurity",
  location: "India",
  email: "78aaditya@gmail.com",
  github: "https://github.com/DirtiestMage",
  githubHandle: "DirtiestMage",
  linkedin: "https://www.linkedin.com/in/aditya-jha-548497376/",
  linkedinHandle: "aditya-jha",
  availability: "Open to freelance website enquiries",
};

/** Builds a working "mailto:" link with a subject (and optional body). */
export function mailto(subject: string, body?: string): string {
  const params = [`subject=${encodeURIComponent(subject)}`];
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${profile.email}?${params.join("&")}`;
}

export const emailSubjects = {
  website: "Website Project Enquiry",
  opportunity: "Professional Opportunity",
};

/* ───────────────────────── Navigation ───────────────────────── */

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Learning", href: "#learning" },
  { label: "Contact", href: "#contact" },
];

/* ───────────────────────── Hero ───────────────────────── */

export const hero = {
  headline: ["Building things.", "Breaking things.", "Learning how they work."],
  intro:
    "I'm Aditya — a Computer Science student at IIIT Kalyani exploring software engineering, cybersecurity, AI and web development.",
  primaryCta: { label: "Explore My Work", href: "#projects" },
  secondaryCta: { label: "Let's Work Together", href: "#contact" },
  annotations: [
    { label: "Studying", value: "B.Tech CSE" },
    { label: "Focus", value: "Cybersecurity" },
    { label: "Based in", value: "India" },
  ],
};

/* ───────────────────────── About ───────────────────────── */

export const about = {
  lead: "I'm Aditya, a Computer Science student at IIIT Kalyani interested in software engineering, cybersecurity and artificial intelligence.",
  paragraphs: [
    "I enjoy understanding how technology works under the hood and turning ideas into working projects.",
    "I'm currently developing my skills in frontend development, AI-assisted software development, programming and problem-solving.",
    "Outside academics, I'm interested in entrepreneurship and building technology that solves practical problems.",
    "I'm also exploring freelance web development, helping small businesses establish a professional digital presence through modern websites.",
  ],
  philosophy:
    "Build things, experiment, break them, understand why they broke and make them better.",
};

/* ───────────────────────── Skills ───────────────────────── */

export type SkillLevel = "used" | "familiar" | "learning";

export const skillLevels: Record<SkillLevel, string> = {
  used: "Used in projects",
  familiar: "Familiar with",
  learning: "Currently learning",
};

export const skillGroups: {
  title: string;
  items: { name: string; note?: string; level: SkillLevel }[];
}[] = [
  {
    title: "Programming",
    items: [
      { name: "Python", note: "Programming and object-oriented programming", level: "used" },
      { name: "C", note: "Foundational programming and data structures", level: "used" },
      { name: "C++", note: "Focusing on DSA and problem-solving", level: "learning" },
      { name: "JavaScript", level: "learning" },
    ],
  },
  {
    title: "Web development",
    items: [
      { name: "HTML & CSS", note: "Fundamentals", level: "familiar" },
      { name: "Vite", level: "familiar" },
      { name: "Tailwind CSS", level: "familiar" },
      { name: "AI-assisted website development", level: "familiar" },
      { name: "React", level: "learning" },
    ],
  },
  {
    title: "Other technologies",
    items: [
      { name: "Flutter", level: "familiar" },
      { name: "OpenRouter API", level: "used" },
      { name: "SQLite", level: "used" },
    ],
  },
  {
    title: "Developer tools",
    items: [
      { name: "Git", level: "used" },
      { name: "GitHub", level: "used" },
      { name: "VS Code", level: "used" },
      { name: "Android Studio", level: "familiar" },
      { name: "Windows PowerShell", level: "familiar" },
    ],
  },
];

/* ───────────────────────── Projects ───────────────────────── */

export type ProjectVisualKind = "snake" | "py-ttt" | "c-ttt" | "discord" | "trace";

export type Project = {
  id: string;
  title: string;
  category: string;
  /** Optional badge, e.g. "Experimental". */
  badge?: string;
  summary: string;
  /** Longer text shown in the case study. */
  overview: string;
  details: string[];
  learnings: string[];
  tech: string[];
  /** Put the GitHub repository URL here when it is public. null = "link coming soon". */
  repoUrl: string | null;
  /** For work based on someone else's project. */
  credit?: { text: string; label: string; url: string };
  visual: ProjectVisualKind;
};

export const projects: Project[] = [
  {
    id: "snake-game",
    title: "Snake Game",
    category: "Game · C",
    summary:
      "The classic Snake, written in C for the Windows console, with the snake's body stored as a linked list.",
    overview:
      "A console version of Snake built to practise game logic and fundamental data structures. Each segment of the snake is a node in a linked list, so growing and moving the snake comes down to adding and removing nodes.",
    details: [
      "Written in C.",
      "Uses linked-list concepts to represent the snake.",
      "Uses the Windows API through windows.h.",
      "Focused on game logic and fundamental data structures.",
    ],
    learnings: [
      "How a linked list behaves in a real program, not just on paper.",
      "Structuring a game loop: input, update, draw.",
      "Working with a platform API from C.",
    ],
    tech: ["C", "Linked lists", "windows.h"],
    repoUrl: null,
    visual: "snake",
  },
  {
    id: "python-tic-tac-toe",
    title: "Python Tic-Tac-Toe",
    category: "Terminal game · Python",
    summary:
      "A two-player terminal Tic-Tac-Toe built with classes, with coloured output using Colorama.",
    overview:
      "A terminal game used to practise object-oriented programming in Python. The game is organised into classes, and Colorama adds colour to the board so the two players are easy to tell apart.",
    details: [
      "Built using Python.",
      "Uses classes and object-oriented programming.",
      "Uses Colorama for coloured terminal output.",
      "Focused on programming fundamentals and logic.",
    ],
    learnings: [
      "Organising a small program into classes.",
      "Keeping game rules separate from what is printed on screen.",
      "Using a third-party Python package.",
    ],
    tech: ["Python", "OOP", "Colorama"],
    repoUrl: null,
    visual: "py-ttt",
  },
  {
    id: "c-tic-tac-toe",
    title: "C Tic-Tac-Toe",
    category: "Terminal game · C",
    summary: "Tic-Tac-Toe in C — an exercise in conditional logic and basic program structure.",
    overview:
      "An early C project: the same game, built from the basics. It was practice in writing clear conditions and structuring a small program.",
    details: ["Built using C.", "Practised conditional logic and basic programming structures."],
    learnings: [
      "Writing and checking win conditions carefully.",
      "Breaking a problem into small functions.",
    ],
    tech: ["C", "Conditional logic"],
    repoUrl: null,
    visual: "c-ttt",
  },
  {
    id: "ai-discord-bot",
    title: "AI Discord Bot Experiment",
    category: "Prototype · Python",
    badge: "Experimental",
    summary:
      "A prototype Discord bot in Python that passes messages to a language model through the OpenRouter API.",
    overview:
      "An experiment in connecting a language model to a chat platform. The prototype sends messages to Claude 3 Haiku through the OpenRouter API and posts the reply back in Discord. It is an exploration, not a finished product.",
    details: [
      "Prototype built using Python.",
      "Experimented with the OpenRouter API and Claude 3 Haiku.",
      "Explored integrating language models into a Discord bot.",
    ],
    learnings: [
      "How requests to a language-model API are structured.",
      "Connecting two services through a small Python program.",
      "Where a quick prototype stops and a real product would begin.",
    ],
    tech: ["Python", "OpenRouter API", "Claude 3 Haiku", "Discord"],
    repoUrl: null,
    visual: "discord",
  },
  {
    id: "trace-exploration",
    title: "TRACE Technical Exploration",
    category: "Exploration · Open source",
    badge: "Not my project",
    summary:
      "Setting up and studying TRACE, an existing open-source AI-agent memory project, to learn how local agent memory works.",
    overview:
      "TRACE is an open-source project created by PruvCode. I did not build it — I set it up locally and explored how it works, to understand local agent memory and the developer tooling around it.",
    details: [
      "Explored an existing open-source AI-agent memory project.",
      "Worked with the Python CLI setup and SQLite-backed storage.",
      "Worked through Git configuration and OpenCode integration.",
    ],
    learnings: [
      "How local agent memory can be stored and retrieved.",
      "Reading and running someone else's codebase.",
      "Everyday developer tooling: CLI setup, Git configuration, integrations.",
    ],
    tech: ["Python CLI", "SQLite", "Git", "OpenCode"],
    repoUrl: null,
    credit: {
      text: "TRACE was created by PruvCode and its contributors. All credit for the project belongs to them.",
      label: "Original repository",
      url: "https://github.com/PruvCode/Trace",
    },
    visual: "trace",
  },
];

/* ───────────────────────── What I'm building ───────────────────────── */

export const building = [
  {
    title: "This portfolio",
    text: "Designing and refining this site as a home for my projects and freelance work.",
    tag: "Ongoing",
  },
  {
    title: "Website demos for small businesses",
    text: "Sample layouts for cafes, clinics and salons to show what a clean business website can look like.",
    tag: "Ongoing",
  },
  {
    title: "C++ and DSA practice",
    text: "Working through data structures and algorithms problems to sharpen problem-solving.",
    tag: "Ongoing",
  },
];

/* ───────────────────────── Technical journey ───────────────────────── */
/* No dates on purpose — add a `when` value (e.g. "2024") to any step to show one. */

export const journey: { title: string; text: string; when?: string }[] = [
  {
    title: "Programming foundations in C",
    text: "Conditional logic, program structure and a first Tic-Tac-Toe.",
  },
  {
    title: "Data structures through a game",
    text: "Built Snake in C using linked-list concepts and the Windows API.",
  },
  {
    title: "Object-oriented programming in Python",
    text: "Rebuilt Tic-Tac-Toe with classes and coloured terminal output.",
  },
  {
    title: "Experimenting with language models",
    text: "Prototyped a Discord bot using the OpenRouter API and Claude 3 Haiku.",
  },
  {
    title: "Exploring developer tooling",
    text: "Set up and studied TRACE, an open-source AI-agent memory project.",
  },
  {
    title: "Now: web development and freelance work",
    text: "Learning modern frontend development and taking on first website projects.",
  },
];

/* ───────────────────────── Freelance services ───────────────────────── */

export const services = {
  title: "Need a website for your business?",
  intro:
    "I'm an independent web developer helping small businesses establish a professional online presence — a clear, modern website that tells customers who you are, what you offer and how to reach you.",
  note: "I'm currently building my freelance portfolio and welcoming initial projects. That means introductory pricing and my full attention on your website.",
  primaryCta: { label: "Let's Build Your Website", href: "#enquiry" },
  secondaryCta: { label: "View My Work", href: "#projects" },
  list: [
    "Business websites",
    "Landing pages",
    "Restaurant and cafe websites",
    "Dental clinic websites",
    "Salon and grooming studio websites",
    "Coaching institute websites",
    "Mobile-responsive website redesigns",
    "WhatsApp enquiry integrations",
  ],
  promises: [
    { title: "Modern, professional design", text: "A site that looks current and trustworthy." },
    { title: "Mobile-friendly layouts", text: "Built to read well on phones first." },
    { title: "Clear business information", text: "Services, hours and location, easy to find." },
    { title: "Easy customer communication", text: "Enquiry links placed where people look." },
    { title: "Affordable introductory pricing", text: "Fair starting prices for small businesses." },
    { title: "Personalized attention", text: "You work with me directly, start to finish." },
  ],
};

/* ───────────────────────── Pricing ─────────────────────────
   Edit `price` to change what is shown on a card.            */

export const pricing = {
  note: "Final pricing depends on project scope. These are introductory starting prices.",
  plans: [
    {
      name: "Landing Page",
      price: "₹2,999",
      suffix: "onwards",
      description: "A focused single page for a business, offer or event.",
      features: [
        "Single-page website",
        "Mobile-responsive design",
        "Contact information and enquiry links",
      ],
      featured: false,
    },
    {
      name: "Business Website",
      price: "₹5,999",
      suffix: "onwards",
      description: "A complete small-business site with room to explain what you do.",
      features: [
        "Up to five pages",
        "Services and business information",
        "Contact and location sections",
        "Responsive design",
      ],
      featured: true,
    },
    {
      name: "Custom Website",
      price: "₹9,999",
      suffix: "onwards",
      description: "For businesses that need something beyond a standard layout.",
      features: [
        "Customized layouts",
        "Additional pages",
        "More advanced functionality depending on requirements",
      ],
      featured: false,
    },
  ],
};

/* ───────────────────────── Website demo previews ───────────────────────── */

export type DemoKind = "cafe" | "clinic" | "salon";

export const demos: { kind: DemoKind; type: string; headline: string; cta: string }[] = [
  { kind: "cafe", type: "Cafe & restaurant", headline: "Slow mornings, good coffee.", cta: "See the menu" },
  { kind: "clinic", type: "Dental clinic", headline: "Gentle care for every smile.", cta: "Book a visit" },
  { kind: "salon", type: "Salon & grooming", headline: "Sharp cuts. Easy bookings.", cta: "Reserve a slot" },
];

/* ───────────────────────── Process ───────────────────────── */

export const processSteps = [
  { title: "Discover", text: "Understand the business, goals and requirements." },
  { title: "Design", text: "Plan the website structure and visual direction." },
  {
    title: "Build",
    text: "Develop and customize the website using modern technologies and AI-assisted tools.",
  },
  { title: "Test", text: "Check mobile responsiveness, functionality and performance." },
  { title: "Deliver", text: "Publish the website and provide the client with access." },
];

/* ───────────────────────── Currently exploring ───────────────────────── */

export const exploring = [
  { name: "C++ and Data Structures & Algorithms", area: "Problem-solving" },
  { name: "JavaScript", area: "Language" },
  { name: "React", area: "Frontend" },
  { name: "Modern frontend development", area: "Frontend" },
  { name: "AI-powered applications", area: "AI" },
  { name: "Backend development", area: "Backend" },
  { name: "Practical software engineering", area: "Craft" },
];

/* ───────────────────────── Learning journal ─────────────────────────
   Add an article like:
   { title: "…", summary: "…", date: "12 Jan 2027", url: "https://…" }
   While this list is empty the site shows a "first entries coming" note. */

export const journal: { title: string; summary: string; date: string; url: string }[] = [];

/* ───────────────────────── Education & interests ───────────────────────── */

export const interests = [
  "Software engineering",
  "Cybersecurity",
  "Artificial intelligence",
  "AI-powered applications",
  "Full-stack development",
  "Backend engineering",
  "Data structures and algorithms",
  "Entrepreneurship",
  "Independent product development",
];

export const opportunities =
  "I'm interested in internships, technical collaborations and practical engineering opportunities.";

/* ───────────────────────── Contact ───────────────────────── */

export const contact = {
  title: "Have something in mind? Let's talk.",
  intentions: [
    {
      title: "Website Projects",
      text: "Have a business that needs a website?",
      button: "Discuss a Project",
      href: mailto(emailSubjects.website),
      external: false,
    },
    {
      title: "Internships and Opportunities",
      text: "Interested in working together?",
      button: "Get in Touch",
      href: mailto(emailSubjects.opportunity),
      external: false,
    },
    {
      title: "Technical Collaborations",
      text: "Let's build and learn together.",
      button: "Connect on LinkedIn",
      href: profile.linkedin,
      external: true,
    },
  ],
};

/* ───────────────────────── Project enquiry (opens an email draft) ───────────────────────── */

export const enquiryOptions = {
  businessTypes: ["Cafe / restaurant", "Clinic", "Salon", "Coaching institute", "Other business"],
};

/** Turns the enquiry choices into a ready-to-send email draft link. */
export function buildEnquiryMailto(input: {
  name: string;
  businessType: string;
  plan: string;
  details: string;
}): string {
  const lines = [
    "Hi Aditya,",
    "",
    "I'd like to discuss a website project.",
    "",
    `Name: ${input.name.trim() || "-"}`,
    `Business type: ${input.businessType || "-"}`,
    `Interested in: ${input.plan || "Not sure yet"}`,
    "",
    "About the project:",
    input.details.trim() || "-",
  ];
  return mailto(emailSubjects.website, lines.join("\n"));
}
