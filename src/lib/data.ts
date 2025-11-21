import type { LucideIcon } from "lucide-react";
import { BrainCircuit, Briefcase, Code, Presentation, School, Trophy, BookOpen, Video, FileText, Link, Star, Users, Linkedin } from "lucide-react";

export const professionalExperience = [
  {
    role: "Tech Lead",
    company: "Wipro",
    duration: "2020 - Present",
    description: "Leading a team of developers in building and maintaining enterprise-level applications. Responsible for architecture design, code reviews, and mentoring junior engineers. Successfully delivered multiple high-impact projects on time and within budget.",
    icon: Briefcase,
  },
  {
    role: "Senior Software Engineer",
    company: "Previous Company A",
    duration: "2017 - 2020",
    description: "Developed and maintained web applications using modern JavaScript frameworks. Contributed to the full software development lifecycle, from conception to deployment. Collaborated with cross-functional teams to define, design, and ship new features.",
    icon: Briefcase,
  },
  {
    role: "Software Engineer",
    company: "Previous Company B",
    duration: "2014 - 2017",
    description: "Worked on back-end services and APIs. Gained experience in database design, performance optimization, and cloud infrastructure.",
    icon: Briefcase,
  },
];

export const communityTalks = [
  {
    title: "The Future of Web Development",
    event: "Tech Conference 2023",
    summary: "A talk on emerging trends in web development, including server components, edge computing, and the rise of AI in coding.",
    links: [
      { type: "video", url: "#", icon: Video },
      { type: "slides", url: "#", icon: FileText },
      { type: "linkedin", url: "https://www.linkedin.com/posts/geeksforgeeks-campus-body-gcet_gfgcb-geeksforgeeks-gcet-activity-7397363472805822464-CCqn?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAAn0jAcBqAMkXogooCBkfA5fMmoNoySxGag", icon: Linkedin },
    ],
    image: "talk1",
  },
  {
    title: "Mastering React Hooks",
    event: "Developer Meetup",
    summary: "A deep dive into React Hooks, showcasing advanced patterns and best practices for building complex and performant components.",
    links: [
      { type: "video", url: "#", icon: Video },
    ],
    image: "talk2",
  },
];

export const hackathons = [
  {
    title: "Hack for Good 2024",
    role: "Judge",
    description: "Evaluated projects based on innovation, impact, and technical execution for a social impact hackathon.",
    links: [{ type: "event", url: "#", icon: Link }],
    image: "hackathon1",
  },
  {
    title: "AI Innovation Challenge",
    role: "Mentor",
    description: "Provided guidance to multiple teams on building AI-powered applications, from ideation to final presentation.",
    links: [],
    image: "hackathon2",
  },
  {
    title: "University Hackathon",
    role: "Organizer",
    description: "Co-organized a university-wide hackathon, managing logistics, sponsorships, and participant experience for over 200 students.",
    links: [{ type: "event", url: "#", icon: Link }],
    image: "hackathon3",
  },
];

export const workshops = [
  {
    title: "Introduction to Next.js",
    audience: "Students and Beginners",
    description: "A hands-on workshop covering the fundamentals of Next.js, including App Router, Server Components, and API routes.",
    feedback: "Participants praised the clear explanations and practical examples.",
    links: [{ type: "materials", url: "#", icon: BookOpen }],
    image: "workshop1",
  },
  {
    title: "Advanced TypeScript",
    audience: "Intermediate Developers",
    description: "Explored advanced TypeScript features like generics, conditional types, and decorators to write more robust and maintainable code.",
    feedback: "The workshop was highly rated for its depth and real-world applicability.",
    links: [{ type: "materials", url: "#", icon: BookOpen }],
    image: "workshop2",
  },
];


export const tabsData = [
  {
    value: "talks",
    label: "Talks",
    icon: Presentation,
    data: communityTalks,
  },
  {
    value: "hackathons",
    label: "Hackathons",
    icon: Trophy,
    data: hackathons,
  },
  {
    value: "workshops",
    label: "Workshops",
    icon: School,
    data: workshops,
  },
];

export const skills = [
  { name: "JavaScript / TypeScript", proficiency: 95, icon: Code },
  { name: "React & Next.js", proficiency: 95, icon: Code },
  { name: "Node.js", proficiency: 90, icon: Code },
  { name: "Cloud Architecture (AWS/GCP)", proficiency: 85, icon: Code },
  { name: "Databases (SQL/NoSQL)", proficiency: 85, icon: Code },
  { name: "CI/CD & DevOps", proficiency: 80, icon: Code },
  { name: "Team Leadership & Mentoring", proficiency: 90, icon: Users },
  { name: "Agile Methodologies", proficiency: 95, icon: Star },
];

export const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#experience", label: "Experience" },
    { href: "#community", label: "Community" },
    { href: "#skills", label: "Skills" },
    { href: "#ai-suggester", label: "AI Suggester" },
];
