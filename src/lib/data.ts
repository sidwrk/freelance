export const PROFILE = {
  name: "Siddhant Kumar Singh",
  headline: "Full-Stack Developer",
  summary:
    "4+ years of professional experience across ecommerce, mobility, marketing, and ad tech. I build reliable, scalable web apps with strong engineering fundamentals and polished UX.",
  location: "India",
  availability: "Open for freelance projects",
  skillsHeadline:
    "MERN | Next.js | NestJS | Postgres/SQL | AWS/Azure | Git/Bitbucket | Jira",
  linkedinUrl: "https://www.linkedin.com/in/sid0722/",
};

export const SKILLS: Array<{ group: string; items: string[] }> = [
  {
    group: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  { group: "Backend", items: ["Node.js", "Express", "NestJS", "REST APIs"] },
  { group: "Databases", items: ["PostgreSQL", "SQL", "MongoDB"] },
  { group: "DevOps/Cloud", items: ["AWS", "Azure", "CI/CD", "Deployments"] },
  { group: "Tools", items: ["Git", "Bitbucket", "Jira", "Agile Delivery"] },
];

export const PROJECTS = [
  {
    name: "Simple Shiksha",
    description:
      "Simple Shiksha is a learning management system that helps institutes manage courses, students, and finances in one place.",
    url: "https://app.simpleshiksha.com/",
    tags: ["MERN", "React", "Node.js", "MongoDB"],
    status: "Live",
  },
  {
    name: "Assist Buddi",
    description:
      "Live chat application for customer support with real-time messaging and cross-platform integration across Android, iOS, and web apps.",
    url: "https://www.assistbuddi.com/",
    tags: ["MERN", "React", "Node.js", "SaaS"],
    status: "Live",
  },
  {
    name: "Mystic Orbit",
    description:
      "Astrology app with a guided spiritual experience, immersive UI layers, and consultation-oriented flows for a more premium journey.",
    url: "https://mysticorbit.netlify.app/",
    tags: ["Next.js", "Astrology", "Frontend", "In Progress"],
    status: "In Progress",
  },
  {
    name: "FynFettle Patient",
    description:
      "Patient experience platform where users can book consultations and lab tests in one place through a simplified healthcare journey.",
    url: "https://fynfettle-patient.netlify.app/",
    tags: ["Healthcare", "Booking", "Frontend", "In Progress"],
    status: "In Progress",
  },
];
