import { ArrowRight, Download } from "lucide-react";
import { packages, proofAssets } from "../data/siteData";
import { useInView } from "../hooks/useInView";

function PackageCard({ pkg, index }) {
  const [ref, isInView] = useInView();

  return (
    <div
      ref={ref}
      className={`card-glow group flex min-h-[245px] flex-col rounded-lg border border-white/10 bg-zinc-900/55 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/35 hover:bg-zinc-900/85 ${
        isInView ? "animate-fade-in-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
        {pkg.timeline}
      </p>
      <h3 className="mb-2 text-base font-bold text-white">{pkg.name}</h3>
      <p className="mb-3 text-2xl font-black text-cyan-200">
        {pkg.price}
      </p>
      <p className="text-sm leading-6 text-zinc-400">{pkg.description}</p>
      <a
        href="#contact"
        className="group/link mt-auto inline-flex items-center gap-1 pt-5 text-xs font-bold uppercase tracking-[0.14em] text-emerald-300 transition-colors hover:text-emerald-100"
      >
        Get Started
        <ArrowRight
          size={12}
          className="transition-transform group-hover/link:translate-x-0.5"
        />
      </a>
    </div>
  );
}

export default function Packages() {
  return (
    <section id="packages" className="px-5 py-24 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="text-sm font-semibold text-brand-400 uppercase tracking-widest mb-3">
            Transparent pricing
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Starter packages clients can understand quickly
          </h2>
          <p className="mt-4 text-sm leading-7 text-zinc-400">
            Simple entry points for small jobs. Bigger work gets a clear custom
            quote after scope is defined.
          </p>
          <div className="mt-4 mx-auto w-16 glow-line" />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {packages.map((pkg, i) => (
            <PackageCard key={pkg.name} pkg={pkg} index={i} />
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 text-center">
          <p className="text-xs text-zinc-500">
            All prices are starting rates unless marked fixed. Final quote
            depends on scope and complexity.
          </p>
          <a
            href={proofAssets.serviceMenuFile}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-300/20 px-5 py-3 text-sm font-semibold text-emerald-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300/50 hover:bg-emerald-300/10 hover:text-white"
          >
            <Download size={16} />
            Download Service Menu
          </a>
        </div>
      </div>
    </section>
  );
}
