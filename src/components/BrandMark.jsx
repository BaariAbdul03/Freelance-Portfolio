export default function BrandMark({ compact = false }) {
  return (
    <span className="group inline-flex items-center gap-3">
      <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-lg border border-cyan-300/30 bg-zinc-950 shadow-[0_0_28px_rgba(34,211,238,0.12)] transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
        <span className="absolute inset-x-2 top-2 h-px bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
        <span className="absolute bottom-1.5 right-1.5 h-2 w-2 rounded-sm bg-emerald-400/80" />
        <span className="text-sm font-black tracking-tight text-white">AB</span>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-sm font-black tracking-wide text-white">
            Abdul Baari
          </span>
        </span>
      )}
    </span>
  );
}
