import { CircleAlert, CircleCheck } from "lucide-react";
import { cx } from "../utils/classNames";

export function Toast({ message }) {
  if (!message) {
    return null;
  }

  const Icon = message.type === "error" ? CircleAlert : CircleCheck;

  return (
    <div
      className={cx(
        "fixed bottom-4 left-4 right-4 z-50 mx-auto flex max-w-lg items-center gap-3 rounded-lg border px-4 py-3 text-sm font-semibold shadow-2xl backdrop-blur md:left-auto md:right-6 md:mx-0",
        message.type === "error"
          ? "border-red-300/45 bg-red-950/90 text-red-50"
          : "border-cyan-300/45 bg-slate-950/90 text-cyan-50",
      )}
      role="status"
    >
      <Icon aria-hidden="true" className="h-5 w-5 shrink-0" />
      <span>{message.text}</span>
    </div>
  );
}
