import { cx } from "../utils/classNames";

const toneClasses = {
  cyan: "border-cyan-300/30 bg-cyan-300/10 text-cyan-100",
  amber: "border-amber-300/35 bg-amber-300/10 text-amber-100",
  red: "border-red-300/35 bg-red-400/10 text-red-100",
  green: "border-emerald-300/30 bg-emerald-400/10 text-emerald-100",
};

export function StatCard({ icon: Icon, title, value, tone = "cyan" }) {
  return (
    <section
      className={cx(
        "rounded-lg border p-4 shadow-glow backdrop-blur",
        toneClasses[tone],
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase text-slate-400">
            {title}
          </p>
          <p className="mt-2 font-mono text-3xl font-black text-white">{value}</p>
        </div>
        <span className="grid h-11 w-11 place-items-center rounded-lg border border-current/25 bg-black/20">
          <Icon aria-hidden="true" className="h-5 w-5" />
        </span>
      </div>
    </section>
  );
}
