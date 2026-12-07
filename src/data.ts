export type Link = {
  label: string;
  href: string;
};

export type VisualKind = "parking" | "calendar" | "phone" | "network" | "catalog";

export type Project = {
  title: string;
  label: string;
  status: string;
  role?: string;
  description: string;
  tags: string[];
  visual: VisualKind;
  image: string;
  wide?: boolean;
  caseStudy?: string;
  links: Link[];
  fit?: "cover" | "phone" | "rotate";
  soon?: boolean;
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type TrainingItem = {
  label: string;
  title: string;
  meta: string;
};

export const site = {
  name: "Elijah James Santos",
  brand: "Elijah James Santos",
  eyebrow: "Front-end Developer / UI/UX Designer / Software Engineer",
  headline: "I turn ideas into working software.",
  bio: "I'm a BS Information Technology graduate focused on front-end development. I work with modern web technologies to build clean, responsive, and user-friendly applications. I enjoy turning ideas into functional interfaces, exploring new tools, and continuously improving my development skills.",
  role: "Front-end developer",
  education: "BS Information Technology",
  status: "Open to work",
  trainingHours: "486h",
  email: "elijahjames_santos@yahoo.com",
  github: "https://github.com/eliiisantos",
  linkedin: "https://www.linkedin.com/in/elijah-james-santos-1762a33b9/",
  resume: "/resume.pdf",
};

export const projects: Project[] = [
  {
    title: "HanaPark",
    label: "Capstone project",
    status: "Live",
    role: "Front-end developer and project manager",
    description:
      "A web-based parking availability and reservation system for STI College Global City.",
    tags: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Vite", "Node.js"],
    visual: "parking",
    image: "/hanapark.png",
    wide: true,
    links: [{ label: "Visit live site", href: "https://hanapark.vercel.app" }],
  },
 {
    title: "ECS + partners",
    label: "Commissioned project for a construction company",
    status: "live",
    description:
      "",
    tags: ["comming soon..."],
    visual: "calendar",
    image: "",
    links: [
      { label: "View live demo", href: "" },
      { label: "Source on GitHub", href: "" },
    ],
  },
  {
    title: "Solo Leveling inspired portfolio",
    label: "Personal project",
    status: "live",
    description:
      "A responsive, Anime inspired version of my own portfolio.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    visual: "calendar",
    image: "/solo-leveling..png",
    links: [
      { label: "View live demo", href: "https://solo-leveling-portfolio-wheat.vercel.app/" },
      { label: "Source on GitHub", href: "" },
    ],
  },
  {
    title: "Pokécafé Planner",
    label: "Personal project",
    status: "Demo",
    description:
      "A responsive, calendar-style to-do planner with daily orders and progress tracking.",
    tags: ["React", "Vite", "localStorage"],
    visual: "calendar",
    image: "/pokecafe.png",
    links: [
      { label: "View live demo", href: "https://pokecafe-planner.vercel.app/" },
      { label: "Source on GitHub", href: "" },
    ],
  },
  {
    title: "ProTech",
    label: "UI/UX concept",
    status: "Design",
    description:
      "A hand-coded concept for a mobile privacy and security app, from login through nine core features.",
    tags: ["HTML", "CSS", "Figma"],
    visual: "phone",
    image: "/protech.png",
    caseStudy: "protech",
    links: [],
  },
  {
    title: "Wayward Games Network",
    label: "Network design",
    status: "Simulation",
    description:
      "Network infrastructure designed and simulated for a 5-story building, with PC specs for each department.",
    tags: ["Packet Tracer", "AutoCAD"],
    visual: "network",
    image: "/wayward.png",
    caseStudy: "wayward-games",
    links: [],
  },
  {
    title: "Fempreneur",
    label: "Commissioned project",
    status: "Wireframe",
    description:
      "A commissioned website wireframe for a handmade jewelry and vintage clothing business.",
    tags: ["Canva"],
    visual: "catalog",
    image: "/fempreneur.png",
    caseStudy: "fempreneur",
    links: [],
  },
];

export const skills: SkillGroup[] = [
  { title: "Languages", items: ["JavaScript", "TypeScript", "Python", "Java", "Node.js","C#", "C"] },
  { title: "Front end", items: ["React", "Next.js", "Vite", "ESLint", "HTML5", "CSS3", "Tailwind CSS"] },
  { title: "Databases", items: ["MySQL", "MSSQL", "Oracle DB", "MongoDB"] },
  { title: "Tools", items: ["Git", "GitHub", "VS Code", "Figma", "Vercel", "PyCharm"] },
  { title: "AI Agents", items: ["Claude Code", "Codex", "GitHub Copilot"] },
];

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  description: string;
  image: string;
  alt: string;
};

export type TrainingDoc = {
  src: string;
  caption: string;
  alt: string;
};

export const ojt = {
  title: "On-the-job training: Office trainee",
  org: "Pag-IBIG Fund (HDMF), SM Aura Branch",
  period: "Feb – Jun 2026",
  meta: "486 hours · Feb 16 – Jun 4, 2026",
  docs: [
    {
      src: "/assets/cert-ojt-pagibig-id.jpg",
      caption: "Trainee ID",
      alt: "Pag-IBIG Fund trainee ID",
    },
    {
      src: "/assets/cert-ojt-pagibig-certificate.jpg",
      caption: "Certificate of Completion",
      alt: "Certificate of Completion, Pag-IBIG Fund",
    },
  ] as TrainingDoc[],
  summary: [
    "As part of my BS Information Technology program at STI College Global City, I completed a 486-hour On-the-Job Training as an Office Trainee at Pag-IBIG Fund (HDMF), SM Aura Branch, from February to June 2026. Assigned to the MS II department, I provided operational support across daily office activities and occasionally assisted other departments, gaining a broad view of how a government organization runs.",
    "The internship let me apply my IT coursework in a real workplace — troubleshooting hardware and software issues, supporting basic network maintenance, and working hands-on with Ethernet cabling and office systems like the Pag-IBIG ER Virtual platform. Beyond the technical side, it strengthened my communication, attention to detail, and professionalism, especially when handling confidential member transactions — lessons I’ll carry into my IT career.",
  ],
};

export const certifications: Certification[] = [
  {
    title: "Network Simulation Facility Final Oral Defense",
    issuer: "STI College Global City",
    date: "Dec 10, 2024",
    description:
      "Certificate of Completion for the Network Simulation Facility Final Oral Defense in Data and Digital Communications, presented by STI College Global City’s ICT and Engineering Department on December 10, 2024.",
    image: "/assets/cert-sti-network-simulation-defense.jpg",
    alt: "STI Network Simulation Facility Final Oral Defense certificate",
  },
  {
    title: "Systems Administration",
    issuer: "STI",
    date: "Jun 24, 2023",
    description:
      "Completed STI’s Systems Administration course, part of the ICT curriculum, covering system setup, configuration, and maintenance fundamentals. Awarded June 24, 2023.",
    image: "/assets/cert-sti-systems-administration.jpg",
    alt: "STI Systems Administration certificate",
  },
  {
    title: "Java Fundamentals",
    issuer: "Oracle Academy",
    date: "Jun 24, 2023",
    description:
      "Completed Oracle Academy’s Java Fundamentals course, covering core Java syntax, object-oriented programming principles, and foundational problem-solving through code. Awarded June 24, 2023.",
    image: "/assets/cert-oracle-java-fundamentals.jpg",
    alt: "Oracle Academy Java Fundamentals certificate",
  },
  {
    title: "IT Customer Support Basics",
    issuer: "Cisco Networking Academy",
    date: "Verified badge",
    description:
      "Verified completion of Cisco Networking Academy’s IT Customer Support Basics course, covering foundational troubleshooting, customer service, and IT support skills.",
    image: "/assets/cert-cisco-it-customer-support.jpg",
    alt: "Cisco Networking Academy IT Customer Support Basics badge",
  },
];

export const training: { label: string; title: string; meta: string }[] = [
  {
    label: "On-the-job training",
    title: "Pag-IBIG Fund",
    meta: "486 hours",
  },
  {
    label: "Education",
    title: "BS Information Technology",
    meta: "STI College Global City",
  },
];