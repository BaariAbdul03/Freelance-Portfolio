import { Download, ExternalLink } from "lucide-react";
import { workSamples } from "../data/siteData";
import { useInView } from "../hooks/useInView";

function isDownload(href) {
  return /\.(csv|docx|pdf|xlsx)$/i.test(href);
}

function WorkSampleCard({ item, index }) {
  const [ref, isInView] = useInView();

  return (
    <article
      ref={ref}
      className={`card-glow group flex min-h-[520px] flex-col rounded-lg border border-white/10 bg-zinc-900/55 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/35 hover:bg-zinc-900/85 ${
        isInView ? "animate-fade-in-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${index * 90}ms` }}
    >
      {item.image ? (
        <div className="mb-5 overflow-hidden rounded-lg border border-white/10 bg-black/30">
          <img
            src={item.image}
            alt={`${item.title} preview`}
            className="h-56 w-full object-cover object-center"
            loading="lazy"
          />
        </div>
      ) : (
        <div className="mb-5 flex h-52 items-center justify-center rounded-lg border border-white/10 bg-[linear-gradient(135deg,rgba(103,232,249,0.10),rgba(52,211,153,0.05),rgba(255,255,255,0.03))] p-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">
              {item.type}
            </p>
            <h3 className="mt-3 text-2xl font-black leading-tight text-white">
              {item.title}
            </h3>
          </div>
        </div>
      )}

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-200">
          {item.type}
        </span>
        {item.sample ? (
          <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-semibold text-emerald-300">
            Sample
          </span>
        ) : null}
      </div>

      <h3 className="mb-3 text-xl font-black text-white">{item.title}</h3>
      <p className="mb-5 text-sm leading-7 text-zinc-400">{item.description}</p>

      <div className="mb-6 flex flex-wrap gap-2">
        {item.supports.map((support) => (
          <span
            key={support}
            className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-zinc-300"
          >
            {support}
          </span>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap gap-3">
        {item.links.map((link) => {
          const Icon = isDownload(link.href) ? Download : ExternalLink;
          const isPlaceholder = link.href.startsWith("#replace");
          return (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                isPlaceholder
                  ? "text-zinc-500 hover:text-zinc-300"
                  : "text-cyan-200 hover:text-white"
              }`}
              aria-label={
                isPlaceholder
                  ? `${link.label} placeholder link`
                  : `${link.label} for ${item.title}`
              }
            >
              <Icon size={14} />
              {link.label}
            </a>
          );
        })}
      </div>
    </article>
  );
}

export default function WorkSamples() {
  return (
    <section id="work" className="px-5 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-400">
            Work samples
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Proof you can check before hiring me
          </h2>
          <p className="mt-4 text-sm leading-7 text-zinc-400">
            A mix of deployed projects, sample client work, process documents,
            and demos that show how I build, explain, and deliver practical
            work.
          </p>
          <div className="mx-auto mt-4 w-16 glow-line" />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {workSamples.map((item, i) => (
            <WorkSampleCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
