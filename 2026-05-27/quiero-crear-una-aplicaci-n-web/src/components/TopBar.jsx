import {
  Languages,
  LayoutDashboard,
  PlusCircle,
  RadioTower,
  ReceiptText,
  Satellite,
  Settings,
} from "lucide-react";
import { languages, getLanguageMeta } from "../data/i18n";
import { cx } from "../utils/classNames";

const navItems = [
  { id: "dashboard", label: "nav.dashboard", icon: LayoutDashboard },
  { id: "structures", label: "nav.structures", icon: RadioTower },
  { id: "new", label: "nav.newStructure", icon: PlusCircle },
  { id: "taxes", label: "nav.taxes", icon: ReceiptText },
  { id: "settings", label: "nav.settings", icon: Settings },
];

export function TopBar({ activeView, onViewChange, language, onLanguageChange, t }) {
  const currentLanguage = getLanguageMeta(language);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 md:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-3">
          <button
            className="group flex min-w-0 items-center gap-3 text-left"
            onClick={() => onViewChange("dashboard")}
            type="button"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-cyan-300/45 bg-cyan-300/15 text-cyan-100 shadow-glow">
              <Satellite aria-hidden="true" className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-base font-bold text-white">
                {t("app.name")}
              </span>
              <span className="block truncate text-xs text-slate-400">
                {t("app.subtitle")}
              </span>
            </span>
          </button>
          <span className="inline-flex items-center gap-2 rounded-lg border border-emerald-300/30 bg-emerald-300/10 px-2.5 py-1 text-xs font-bold text-emerald-100 lg:hidden">
            <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_14px_rgba(110,231,183,0.8)]" />
            {currentLanguage.short}
          </span>
        </div>

        <nav className="flex gap-2 overflow-x-auto pb-1 lg:pb-0" aria-label="Main">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;

            return (
              <button
                className={cx(
                  "inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg border px-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-cyan-300/60",
                  active
                    ? "border-cyan-300/60 bg-cyan-300/15 text-white shadow-glow"
                    : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:bg-white/10 hover:text-white",
                )}
                key={item.id}
                onClick={() => onViewChange(item.id)}
                type="button"
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
                <span>{t(item.label)}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <label className="sr-only" htmlFor="language-select">
            {t("common.language")}
          </label>
          <span
            className="hidden h-10 items-center gap-2 rounded-lg border border-emerald-300/30 bg-emerald-300/10 px-2.5 text-xs font-bold text-emerald-100 lg:inline-flex"
            title={`${t("common.currentLanguage")}: ${currentLanguage.short}`}
          >
            <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_14px_rgba(110,231,183,0.8)]" />
            {currentLanguage.short}
          </span>
          <div className="relative min-w-36 flex-1 lg:flex-none">
            <Languages
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cyan-200"
            />
            <select
              className="h-10 w-full rounded-lg border border-white/10 bg-slate-950/90 py-0 pl-9 pr-3 text-sm font-semibold text-slate-100 outline-none transition focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/30"
              id="language-select"
              onChange={(event) => onLanguageChange(event.target.value)}
              value={language}
            >
              {languages.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  );
}
