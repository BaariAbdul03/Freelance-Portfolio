import {
  BadgeCheck,
  BookOpen,
  Bot,
  BriefcaseBusiness,
  Code2,
  FileText,
  GraduationCap,
  Headset,
  IndianRupee,
  MonitorSmartphone,
  Shield,
  Sparkles,
  Table2,
  Target,
  Zap,
} from "lucide-react";

export const hero = {
  name: "Abdul Baari",
  headline: "I build lean websites, AI automations, and reliable tech workflows.",
  subheadline:
    "Freelance full-stack developer helping students, creators, founders, and small businesses ship practical digital work without agency overhead.",
  availability: "Available for freelance projects",
  highlights: ["Web apps", "AI workflows", "Remote support"],
  stats: [
    { value: "48h", label: "starter task turnaround" },
    { value: "5+", label: "service areas covered" },
    { value: "1:1", label: "direct communication" },
  ],
};

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Packages", href: "#packages" },
  { label: "Proof", href: "#trust" },
  { label: "Contact", href: "#contact" },
];

export const services = [
  {
    icon: Code2,
    title: "Full-stack web builds",
    description:
      "Responsive websites, dashboards, REST APIs, auth, databases, bug fixes, and deployment support.",
    outcome: "Best for landing pages, MVPs, admin tools, and portfolio sites.",
  },
  {
    icon: Bot,
    title: "AI integrations",
    description:
      "Chatbots, resume parsing, PDF extraction, scoring workflows, LLM API integrations, and fallback handling.",
    outcome: "Best for repetitive analysis, data extraction, and support flows.",
  },
  {
    icon: Zap,
    title: "Automation systems",
    description:
      "Small internal tools, form-to-email flows, reporting helpers, and task automations that remove manual work.",
    outcome: "Best for teams losing time to copy-paste operations.",
  },
  {
    icon: MonitorSmartphone,
    title: "PC cleanup and setup",
    description:
      "Remote Windows cleanup, startup/app review, software installs, developer environment setup, and troubleshooting.",
    outcome: "Best for non-technical clients who need guided support.",
  },
  {
    icon: Table2,
    title: "Data cleanup and spreadsheet automation",
    description:
      "Messy Excel/CSV cleanup, duplicate removal, formatting, PDF-to-sheet extraction, Google Forms to Sheets flows, and simple reporting helpers.",
    outcome:
      "Best for clients with messy data, manual reports, or repeated copy-paste work.",
  },
  {
    icon: FileText,
    title: "Documentation and guides",
    description:
      "Setup guides, clean PDFs, formatting, typing, handoff docs, and English/Hindi support.",
    outcome: "Best for making technical work easy to maintain.",
  },
];

export const projects = [
  {
    title: "SynapseCV",
    type: "AI Resume Intelligence Platform",
    description:
      "A Flask-based platform that parses resumes, extracts structured candidate data, scores against job descriptions, supports batch processing, API access, saved history, OAuth, rate limits, hashed API keys, and fallback handling.",
    proof:
      "Shows I can build practical AI workflows with auth, data modeling, APIs, and defensive handling.",
    tech: [
      "Python",
      "Flask",
      "PostgreSQL",
      "SQLAlchemy",
      "LLM APIs",
      "OAuth",
      "REST APIs",
    ],
    liveUrl: "https://synapsecv.onrender.com",
    githubUrl: "https://github.com/BaariAbdul03/SynapseCV",
  },
  {
    title: "Rhymic",
    type: "Music Streaming App with AI Recommendations",
    description:
      "A full-stack music app with React, Flask, Supabase, custom Web Audio API engine, Canvas visualizers, JWT login, TOTP 2FA, password reset, and AI recommendation fallback.",
    proof:
      "Shows frontend polish, secure login flows, media handling, and AI-assisted recommendations in one product.",
    tech: [
      "React",
      "Vite",
      "Flask",
      "Supabase",
      "Web Audio API",
      "Canvas",
      "JWT",
    ],
    liveUrl: "https://rhymic.onrender.com",
    githubUrl: "https://github.com/BaariAbdul03/Rhymic",
  },
];

export const packages = [
  {
    name: "Starter Fix",
    price: "INR 499+",
    description: "Quick bug fix, small layout change, or code task.",
    timeline: "Same day to 48h",
  },
  {
    name: "Landing Page",
    price: "INR 1,499+",
    description: "Responsive one-page site with sections and contact CTA.",
    timeline: "2-4 days",
  },
  {
    name: "PC Cleanup",
    price: "INR 299+",
    description: "Remote Windows cleanup, startup review, and setup help.",
    timeline: "30-60 min",
  },
  {
    name: "AI Automation",
    price: "INR 1,999+",
    description: "Basic AI workflow, chatbot, parser, or API integration.",
    timeline: "3-7 days",
  },
  {
    name: "Short Video",
    price: "INR 200+",
    description: "Reel or Short with captions, cuts, music, and export.",
    timeline: "Per video",
  },
];

export const trustStats = [
  { value: "2026", label: "B.Tech CSD graduate" },
  { value: "Remote", label: "Email-first delivery" },
  { value: "Clear", label: "Scope, quote, and handoff" },
];

export const trustPoints = [
  { icon: GraduationCap, text: "Computer Science and Design background" },
  { icon: BriefcaseBusiness, text: "Practical project-first development" },
  { icon: Shield, text: "Security-aware auth, APIs, headers, and data handling" },
  { icon: BookOpen, text: "Clean documentation and client handoff" },
  { icon: IndianRupee, text: "Beginner-friendly starter pricing" },
  { icon: Headset, text: "Remote support for India and global clients" },
];

export const processSteps = [
  {
    icon: Target,
    title: "Scope",
    text: "We define the exact result, deadline, references, and budget before work starts.",
  },
  {
    icon: Sparkles,
    title: "Build",
    text: "I share progress, keep the implementation focused, and test the core user path.",
  },
  {
    icon: BadgeCheck,
    title: "Handoff",
    text: "You get the files, deployment notes, credentials checklist, and next-step support.",
  },
];

export const contact = {
  email: "abdulbaarihindustani@gmail.com",
  github: "https://github.com/BaariAbdul03",
  linkedin: "https://www.linkedin.com/in/abdul-baari/",
  responseTime: "Usually replies within a few hours",
};
