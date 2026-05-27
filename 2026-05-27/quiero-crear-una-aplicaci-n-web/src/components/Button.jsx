import { cx } from "../utils/classNames";

const variants = {
  primary:
    "border-cyan-300/40 bg-cyan-300/15 text-cyan-50 shadow-glow hover:border-cyan-200/70 hover:bg-cyan-300/25",
  amber:
    "border-amber-300/40 bg-amber-300/15 text-amber-50 shadow-amberGlow hover:border-amber-200/70 hover:bg-amber-300/25",
  danger:
    "border-red-300/40 bg-red-400/15 text-red-50 shadow-dangerGlow hover:border-red-200/70 hover:bg-red-400/25",
  ghost:
    "border-white/10 bg-white/5 text-slate-100 hover:border-white/25 hover:bg-white/10",
  quiet:
    "border-transparent bg-transparent text-slate-300 hover:bg-white/10 hover:text-white",
};

export function Button({
  children,
  icon: Icon,
  variant = "primary",
  className,
  ...props
}) {
  return (
    <button
      className={cx(
        "inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border px-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-cyan-300/60 disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        className,
      )}
      {...props}
    >
      {Icon ? <Icon aria-hidden="true" className="h-4 w-4 shrink-0" /> : null}
      {children ? <span>{children}</span> : null}
    </button>
  );
}
