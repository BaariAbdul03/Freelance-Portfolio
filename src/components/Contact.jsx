import { ArrowRight, Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { contact, proofAssets } from "../data/siteData";
import { useInView } from "../hooks/useInView";

const projectMailHref = `mailto:${contact.email}?subject=${encodeURIComponent(
  "Project inquiry"
)}`;

export default function Contact() {
  const [ref, isInView] = useInView();

  return (
    <section id="contact" className="px-5 py-24 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-400">
            Let&apos;s work together
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Tell me what you need built, fixed, or automated
          </h2>
          <p className="mt-4 text-sm leading-7 text-zinc-400">
            Send the goal, deadline, and any reference links. I will reply with
            the next practical step.
          </p>
          <div className="mx-auto mt-4 w-16 glow-line" />
        </div>

        <div
          ref={ref}
          className={`card-glow rounded-lg border border-white/10 bg-zinc-900/60 p-6 sm:p-10 ${
            isInView ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_0.86fr]">
            <div>
              <p className="mb-4 inline-flex rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
                {contact.responseTime}
              </p>
              <h3 className="text-2xl font-black text-white">
                Ready to start with a clear quote?
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400">
                Share your requirement over email with the goal, deadline, and
                reference links. I can help with a small fix, a focused landing
                page, an AI workflow, or a complete full-stack build.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={projectMailHref}
                  className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-7 py-3.5 text-sm font-bold text-zinc-950 transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-100 hover:shadow-xl hover:shadow-cyan-500/20"
                >
                  Send Project Brief
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 px-7 py-3.5 text-sm font-semibold text-zinc-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-300/40 hover:bg-cyan-300/10 hover:text-white"
                >
                  <LinkedinIcon size={16} />
                  LinkedIn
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

            <div className="space-y-4">
              <ContactLink
                icon={Mail}
                label="Email"
                value={contact.email}
                href={`mailto:${contact.email}`}
              />
              <ContactLink
                icon={GithubIcon}
                label="GitHub"
                value="BaariAbdul03"
                href={contact.github}
              />
              <ContactLink
                icon={LinkedinIcon}
                label="LinkedIn"
                value="abdul-baari"
                href={contact.linkedin}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactLink({ icon: Icon, label, value, href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-4 rounded-lg border border-white/10 bg-white/[0.03] p-4 transition-all duration-200 hover:border-cyan-300/30 hover:bg-white/[0.055]"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-cyan-300/20 bg-cyan-300/10 transition-colors group-hover:bg-cyan-300/15">
        <Icon size={18} className="text-cyan-200" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-zinc-500">{label}</p>
        <p className="truncate text-sm font-semibold text-zinc-300 transition-colors group-hover:text-white">
          {value}
        </p>
      </div>
    </a>
  );
}
