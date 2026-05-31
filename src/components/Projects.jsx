import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./icons";
import { projects } from "../data/siteData";
import { useInView } from "../hooks/useInView";

function ProjectCard({ project, index }) {
  const [ref, isInView] = useInView();

  return (
    <article
      ref={ref}
      className={`card-glow group flex min-h-[460px] flex-col rounded-lg border border-white/10 bg-zinc-900/55 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/35 hover:bg-zinc-900/85 sm:p-8 ${
        isInView ? "animate-fade-in-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <span className="mb-5 inline-flex w-fit items-center rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-200">
        {project.type}
      </span>

      <h3 className="mb-3 text-2xl font-black text-white transition-colors group-hover:text-cyan-100">
        {project.title}
      </h3>

      <p className="mb-5 text-sm leading-7 text-zinc-400">
        {project.description}
      </p>

      <div className="mb-6 rounded-lg border border-emerald-300/15 bg-emerald-300/10 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
          Why it matters
        </p>
        <p className="mt-2 text-sm leading-6 text-zinc-300">{project.proof}</p>
      </div>

      <div className="mb-7 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-zinc-300"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap gap-4">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-200 transition-colors hover:text-white"
        >
          <ExternalLink size={14} />
          Live Project
        </a>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-400 transition-colors hover:text-white"
        >
          <GithubIcon size={14} />
          GitHub
        </a>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="px-5 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-400">
            Case studies
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Proof that I can handle real product complexity
          </h2>
          <p className="mt-4 text-sm leading-7 text-zinc-400">
            These projects show the kind of full-stack thinking clients need:
            UX, backend logic, APIs, AI integration, security, and handoff.
          </p>
          <div className="mx-auto mt-4 w-16 glow-line" />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
