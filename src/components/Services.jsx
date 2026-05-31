import { services } from "../data/siteData";
import { useInView } from "../hooks/useInView";

function ServiceCard({ service, index }) {
  const [ref, isInView] = useInView();
  const Icon = service.icon;

  return (
    <div
      ref={ref}
      className={`card-glow group flex min-h-[260px] flex-col rounded-lg border border-white/10 bg-zinc-900/55 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/35 hover:bg-zinc-900/85 ${
        isInView ? "animate-fade-in-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg border border-cyan-300/20 bg-cyan-300/10 transition-colors group-hover:bg-cyan-300/15">
        <Icon size={22} className="text-cyan-200" />
      </div>
      <h3 className="mb-3 text-lg font-bold text-white">{service.title}</h3>
      <p className="text-sm leading-7 text-zinc-400">
        {service.description}
      </p>
      <p className="mt-auto pt-5 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-300/90">
        {service.outcome}
      </p>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="px-5 py-24 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="text-sm font-semibold text-brand-400 uppercase tracking-widest mb-3">
            What I offer
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Services built for small teams and fast decisions
          </h2>
          <p className="mt-4 text-sm leading-7 text-zinc-400">
            Pick a focused task or combine web, AI, setup, and content support
            into one practical delivery plan.
          </p>
          <div className="mt-4 mx-auto w-16 glow-line" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
