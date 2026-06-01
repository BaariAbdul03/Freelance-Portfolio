import { ArrowRight, ChevronDown, Download, Mail, Sparkles } from "lucide-react";
import { contact, hero, proofAssets } from "../data/siteData";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pb-16 pt-28 sm:px-6"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="hero-grid absolute inset-0 opacity-45" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-cyan-400/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
        <div className="hero-copy min-w-0 max-w-3xl">
          <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.8)]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cyan-200 sm:text-xs sm:tracking-[0.22em]">
              {hero.availability}
            </span>
          </div>

          <h1 className="animate-fade-in-up delay-100 mt-8 max-w-full text-2xl font-black leading-[1.12] tracking-normal text-white sm:text-6xl lg:text-7xl">
            Freelance builds that look sharp and solve real work.
          </h1>

          <p className="animate-fade-in-up delay-200 mt-6 text-lg font-semibold text-cyan-200 sm:text-xl">
            {hero.name} - {hero.headline}
          </p>

          <p className="animate-fade-in-up delay-300 mt-6 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
            {hero.subheadline}
          </p>

          <div className="animate-fade-in-up delay-400 mt-7 flex flex-wrap gap-3">
            {hero.highlights.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-300"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="animate-fade-in-up delay-500 mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              id="cta-contact"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-7 py-3.5 text-sm font-bold text-zinc-950 transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-100 hover:shadow-xl hover:shadow-cyan-500/20"
            >
              Start a Project
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="#work"
              id="cta-projects"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 px-7 py-3.5 text-sm font-semibold text-zinc-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-300/50 hover:bg-white/[0.04] hover:text-white"
            >
              View Proof
            </a>
            <a
              href={proofAssets.serviceMenuFile}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-300/20 px-7 py-3.5 text-sm font-semibold text-emerald-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300/50 hover:bg-emerald-300/10 hover:text-white"
            >
              <Download size={16} />
              Service Menu
            </a>
          </div>
        </div>

        <div className="animate-slide-in-right delay-300 relative min-w-0">
          <div className="signal-panel hero-copy w-full max-w-full rounded-lg border border-white/10 bg-zinc-950/70 p-5 shadow-2xl shadow-black/35 backdrop-blur">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">
                  Project roadmap
                </p>
                <p className="mt-1 text-sm text-zinc-500">
                  How your work moves from idea to launch
                </p>
              </div>
              <Sparkles size={20} className="text-emerald-300" />
            </div>

            <div className="space-y-3">
              {[
                ["Discovery", "Requirements, budget, timeline"],
                ["Build", "UI, backend, AI/API workflows"],
                ["Ship", "Deployment, docs, handoff"],
              ].map(([title, text], index) => (
                <div
                  key={title}
                  className="group rounded-lg border border-white/10 bg-white/[0.035] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/30 hover:bg-white/[0.06]"
                  style={{ animationDelay: `${600 + index * 120}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-cyan-300/10 text-sm font-black text-cyan-200">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-bold text-white">{title}</h3>
                      <p className="mt-1 text-sm text-zinc-400">{text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {hero.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-white/10 bg-black/20 p-3"
                >
                  <p className="text-xl font-black text-white">{stat.value}</p>
                  <p className="mt-1 text-[11px] leading-4 text-zinc-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <a
              href={`mailto:${contact.email}`}
              className="mt-5 flex items-center justify-between rounded-lg border border-emerald-300/20 bg-emerald-300/10 px-4 py-3 text-sm font-semibold text-emerald-100 transition-colors hover:bg-emerald-300/15"
            >
              <span className="inline-flex min-w-0 items-center gap-2">
                <Mail size={16} className="shrink-0" />
                <span className="truncate">{contact.email}</span>
              </span>
              <ArrowRight size={15} className="ml-3 shrink-0" />
            </a>
          </div>
        </div>
      </div>

      <a
        href="#services"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-zinc-500 transition-colors hover:text-zinc-300"
        aria-label="Scroll down"
      >
        <ChevronDown size={24} className="scroll-cue" />
      </a>
    </section>
  );
}
