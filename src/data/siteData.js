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
  { label: "Work", href: "#work" },
  { label: "Case Studies", href: "#projects" },
  { label: "Pricing", href: "#packages" },
  { label: "Process", href: "#trust" },
  { label: "Contact", href: "#contact" },
];

export const proofAssets = {
  serviceMenuFile: "/assets/proof/Abdul_Baari_Service_Menu.docx",
  serviceMenuPreview: "/assets/proof/service-menu.png",
  pcChecklistPdf: "/assets/proof/remote-pc-cleanup-checklist-final.pdf",
  pcChecklistPreview: "/assets/proof/remote-pc-cleanup-checklist-cover.png",
  dataBeforeCsv: "/assets/proof/data-cleanup-before.csv",
  dataBeforePreview: "/assets/proof/data-cleanup-before.png",
  dataAfterCsv: "/assets/proof/data-cleanup-after.csv",
  dataAfterPreview: "/assets/proof/data-cleanup-after.png",
  dataComparisonPreview: "/assets/proof/data-cleanup-comparison.png",
  dataSummaryPdf: "/assets/proof/data-cleanup-summary.pdf",
  dataSummaryPreview: "/assets/proof/data-cleanup-summary.png",
};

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

export const workSamples = [
  {
    title: "SynapseCV",
    type: "Full-stack AI web app",
    sample: false,
    description:
      "Resume intelligence platform with PDF parsing, job matching, AI scoring, saved history, API access, authentication, rate limits, and fallback handling.",
    supports: [
      "Full-stack web builds",
      "AI integrations",
      "Automation systems",
    ],
    links: [
      { label: "Live Demo", href: "https://synapsecv.onrender.com" },
      { label: "Case Study", href: "#projects" },
      { label: "Demo Video", href: "https://youtu.be/9ax3cTnfwu4" },
      { label: "GitHub", href: "https://github.com/BaariAbdul03/SynapseCV" },
    ],
  },
  {
    title: "Rhymic",
    type: "Full-stack music app",
    sample: false,
    description:
      "Music streaming app with React/Vite, Flask, Supabase, custom Web Audio API engine, Canvas visualizers, JWT login, TOTP 2FA, password reset, and AI recommendations.",
    supports: [
      "Full-stack web builds",
      "Authentication flows",
      "Interactive web apps",
    ],
    links: [
      { label: "Live Demo", href: "https://rhymic.onrender.com" },
      { label: "Case Study", href: "#projects" },
      { label: "Demo Video", href: "https://youtu.be/S5M5bU9gcKM" },
      { label: "GitHub", href: "https://github.com/BaariAbdul03/Rhymic" },
    ],
  },
  {
    title: "Lucknow Home Tutor Landing Page",
    type: "Sample landing page",
    sample: true,
    description:
      "A responsive small-business landing page sample with service sections, contact form, clear CTA, and mobile-first layout.",
    supports: [
      "Landing pages",
      "Portfolio websites",
      "Small business websites",
    ],
    links: [
      { label: "View Sample", href: "https://lucknow-home-tutor.netlify.app/" },
    ],
  },
  {
    title: "Coaching Center FAQ Chatbot",
    type: "Chatbot interface demo",
    sample: true,
    description:
      "A small-business FAQ chatbot demo with chat UI, suggested questions, predefined answers, fallback response, and responsive layout.",
    supports: ["AI integrations", "Automation systems", "Support flows"],
    links: [
      { label: "View Demo", href: "https://coaching-faq-assistant.netlify.app/" },
    ],
  },
  {
    title: "Remote PC Cleanup Checklist",
    type: "Process document",
    sample: true,
    image: proofAssets.pcChecklistPreview,
    description:
      "A sample checklist showing the safe process I follow for remote Windows cleanup, startup/app review, software setup, troubleshooting, and final reporting.",
    supports: ["PC cleanup and setup", "Documentation and guides"],
    links: [{ label: "View Checklist", href: proofAssets.pcChecklistPdf }],
  },
  {
    title: "Data Cleanup Demo",
    type: "Spreadsheet cleanup demo",
    sample: true,
    image: proofAssets.dataComparisonPreview,
    description:
      "A sample messy student-records sheet cleaned by removing duplicates, standardizing names, phone numbers, emails, courses, payment statuses, and preparing a summary report.",
    supports: ["Data cleanup", "Spreadsheet automation", "Reporting helpers"],
    links: [
      { label: "Before Sheet", href: proofAssets.dataBeforeCsv },
      { label: "After Sheet", href: proofAssets.dataAfterCsv },
    ],
  },
];

export const packages = [
  {
    name: "Starter Fix",
    price: "INR 499+",
    description: "Quick bug fix, small layout change, or code task.",
    timeline: "Onwards",
  },
  {
    name: "Landing Page",
    price: "INR 1,999+",
    description: "Responsive one-page site with sections and contact CTA.",
    timeline: "Onwards",
  },
  {
    name: "PC Cleanup",
    price: "INR 499",
    description: "Remote Windows cleanup, startup review, and setup help.",
    timeline: "Fixed",
  },
  {
    name: "AI Automation",
    price: "INR 2,999+",
    description: "Basic AI workflow, chatbot, parser, or API integration.",
    timeline: "Onwards",
  },
  {
    name: "Data Cleanup",
    price: "INR 499+",
    description: "Clean messy sheets, remove duplicates, and format reports.",
    timeline: "Onwards",
  },
  {
    name: "Docs / Guides",
    price: "INR 299+",
    description: "Clean PDFs, setup guides, formatting, and handoff notes.",
    timeline: "Onwards",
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
