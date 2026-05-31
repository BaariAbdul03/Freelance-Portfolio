import { processSteps, trustPoints, trustStats } from "../data/siteData";
import { useInView } from "../hooks/useInView";

function TrustBadge({ point, index }) {
  const [ref, isInView] = useInView();
  const Icon = point.icon;

  return (
    <div
      ref={ref}
      className={`flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-4 ${
        isInView ? "animate-fade-in-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-cyan-300/20 bg-cyan-300/10">
        <Icon size={18} className="text-cyan-200" />
      </div>
      <span className="text-sm font-medium leading-6 text-zinc-300">
        {point.text}
      </span>
    </div>
  );
}

function ProcessStep({ step, index }) {
  const [ref, isInView] = useInView();
  const Icon = step.icon;

  return (
    <div
      ref={ref}
      className={`rounded-lg border border-white/10 bg-zinc-900/55 p-6 ${
        isInView ? "animate-fade-in-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${index * 120}ms` }}
    >
      <div className="mb-5 flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-300/20 bg-emerald-300/10">
          <Icon size={20} className="text-emerald-300" />
        </div>
        <span className="text-xs font-black text-zinc-700">0{index + 1}</span>
      </div>
      <h3 className="text-lg font-bold text-white">{step.title}</h3>
      <p className="mt-3 text-sm leading-7 text-zinc-400">{step.text}</p>
    </div>
  );
}

export default function Trust() {
  return (
    <section id="trust" className="px-5 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-400">
            Proof and process
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            A clearer way to hire a freelance developer
          </h2>
          <p className="mt-4 text-sm leading-7 text-zinc-400">
            You get direct communication, scoped deliverables, practical
            pricing, and handoff notes that make the work easy to use.
          </p>
          <div className="mx-auto mt-4 w-16 glow-line" />
        </div>

        <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {trustStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-white/10 bg-white/[0.03] p-5 text-center"
            >
              <p className="text-2xl font-black text-white">{stat.value}</p>
              <p className="mt-2 text-sm text-zinc-500">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mb-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {processSteps.map((step, i) => (
            <ProcessStep key={step.title} step={step} index={i} />
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trustPoints.map((point, i) => (
            <TrustBadge key={point.text} point={point} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
