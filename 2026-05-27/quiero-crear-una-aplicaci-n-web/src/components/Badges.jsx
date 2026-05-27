import { Clock3 } from "lucide-react";
import { cx } from "../utils/classNames";

const statusClasses = {
  active: "border-cyan-300/45 bg-cyan-400/10 text-cyan-100",
  safe: "border-emerald-300/40 bg-emerald-400/10 text-emerald-200",
  shield: "border-red-300/40 bg-red-400/15 text-red-100",
  armor: "border-red-300/50 bg-red-500/15 text-red-100",
  hull: "border-red-200/60 bg-red-600/20 text-red-50",
};

const typeClasses = {
  pos: "border-sky-300/45 bg-sky-400/10 text-sky-100",
  citadel: "border-violet-300/45 bg-violet-400/15 text-violet-100",
};

export function StatusBadge({ status, t }) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-md border px-2 py-1 text-xs font-bold uppercase",
        statusClasses[status] ?? statusClasses.safe,
      )}
    >
      {t(`status.${status}`)}
    </span>
  );
}

export function TypeBadge({ type, t }) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-md border px-2 py-1 text-xs font-bold uppercase",
        typeClasses[type] ?? typeClasses.pos,
      )}
    >
      {t(`type.${type}`)}
    </span>
  );
}

export function TimerBadge({ children }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-md border border-amber-300/45 bg-amber-300/15 px-2 py-1 text-xs font-bold uppercase text-amber-100">
      <Clock3 aria-hidden="true" className="h-3.5 w-3.5" />
      {children}
    </span>
  );
}
