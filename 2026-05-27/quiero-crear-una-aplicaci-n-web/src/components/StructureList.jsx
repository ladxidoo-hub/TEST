import { useMemo, useState } from "react";
import {
  ArrowDownUp,
  Pencil,
  PlusCircle,
  Search,
  Trash2,
  Waves,
} from "lucide-react";
import { Button } from "./Button";
import { StatusBadge, TimerBadge, TypeBadge } from "./Badges";
import { STATUS_OPTIONS } from "../data/constants";
import { cx } from "../utils/classNames";
import {
  formatCountdown,
  formatExactDate,
  getRemainingMs,
  isTimerActive,
  isVulnerable,
} from "../utils/time";

const filters = ["all", "active", "vulnerable", "safe", "timer", "pos", "citadel"];
const sortOptions = ["remaining", "name", "status", "region"];

export function StructureList({
  structures,
  now,
  language,
  t,
  onEdit,
  onDelete,
  onStatusChange,
  onNew,
}) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("remaining");

  const visibleStructures = useMemo(() => {
    const query = search.trim().toLowerCase();

    return structures
      .filter((structure) => {
        if (filter === "vulnerable" && !isVulnerable(structure.status)) {
          return false;
        }
        if (filter === "active" && structure.status !== "active") {
          return false;
        }
        if (filter === "safe" && structure.status !== "safe") {
          return false;
        }
        if (filter === "timer" && !isTimerActive(structure.timerAt, now)) {
          return false;
        }
        if (filter === "pos" && structure.type !== "pos") {
          return false;
        }
        if (filter === "citadel" && structure.type !== "citadel") {
          return false;
        }

        if (!query) {
          return true;
        }

        return [
          structure.system,
          structure.region,
          structure.name,
          structure.owner,
          structure.status,
          structure.type,
          structure.notes,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query);
      })
      .sort((a, b) => {
        if (sortBy === "remaining") {
          const aRemaining = isTimerActive(a.timerAt, now)
            ? getRemainingMs(a.timerAt, now)
            : Number.POSITIVE_INFINITY;
          const bRemaining = isTimerActive(b.timerAt, now)
            ? getRemainingMs(b.timerAt, now)
            : Number.POSITIVE_INFINITY;

          return aRemaining - bRemaining;
        }

        if (sortBy === "status") {
          return t(`status.${a.status}`).localeCompare(t(`status.${b.status}`));
        }

        const key = sortBy === "name" ? "name" : "region";
        return String(a[key]).localeCompare(String(b[key]));
      });
  }, [filter, now, search, sortBy, structures, t]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-lg border border-white/10 bg-white/5 p-4 backdrop-blur lg:flex-row lg:items-center">
        <div className="relative min-w-0 flex-1">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cyan-200"
          />
          <input
            className="h-11 w-full rounded-lg border border-white/10 bg-black/35 pl-10 pr-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/25"
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t("common.search")}
            type="search"
            value={search}
          />
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:w-[32rem]">
          <label className="relative">
            <span className="sr-only">{t("common.filter")}</span>
            <Waves
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cyan-200"
            />
            <select
              className="h-11 w-full rounded-lg border border-white/10 bg-black/35 pl-10 pr-3 text-sm font-semibold text-white outline-none transition focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/25"
              onChange={(event) => setFilter(event.target.value)}
              value={filter}
            >
              {filters.map((item) => (
                <option key={item} value={item}>
                  {t(`filters.${item}`)}
                </option>
              ))}
            </select>
          </label>

          <label className="relative">
            <span className="sr-only">{t("common.sortBy")}</span>
            <ArrowDownUp
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cyan-200"
            />
            <select
              className="h-11 w-full rounded-lg border border-white/10 bg-black/35 pl-10 pr-3 text-sm font-semibold text-white outline-none transition focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/25"
              onChange={(event) => setSortBy(event.target.value)}
              value={sortBy}
            >
              {sortOptions.map((item) => (
                <option key={item} value={item}>
                  {t(`sort.${item}`)}
                </option>
              ))}
            </select>
          </label>
        </div>

        <Button icon={PlusCircle} onClick={onNew} variant="amber">
          {t("nav.newStructure")}
        </Button>
      </div>

      {visibleStructures.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visibleStructures.map((structure) => (
            <StructureCard
              key={structure.id}
              language={language}
              now={now}
              onDelete={onDelete}
              onEdit={onEdit}
              onStatusChange={onStatusChange}
              structure={structure}
              t={t}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-white/10 bg-white/5 p-8 text-center text-slate-300">
          {t("common.noResults")}
        </div>
      )}
    </div>
  );
}

function StructureCard({
  structure,
  now,
  language,
  t,
  onEdit,
  onDelete,
  onStatusChange,
}) {
  const hasActiveTimer = isTimerActive(structure.timerAt, now);

  return (
    <article
      className={cx(
        "group relative overflow-hidden rounded-lg border bg-black/35 p-4 shadow-glow backdrop-blur transition hover:-translate-y-0.5 hover:border-cyan-300/45",
        isVulnerable(structure.status) ? "border-red-300/30" : "border-white/10",
      )}
    >
      <div
        className={cx(
          "absolute inset-x-0 top-0 h-1",
          structure.type === "citadel" ? "bg-violet-400/70" : "bg-sky-400/70",
        )}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase text-slate-400">
            {structure.system} / {structure.region}
          </p>
          <h2 className="mt-1 truncate text-xl font-black text-white">
            {structure.name || structure.system}
          </h2>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-2">
          <TypeBadge t={t} type={structure.type} />
          <StatusBadge status={structure.status} t={t} />
        </div>
      </div>

      <div className="mt-4 grid gap-3 text-sm text-slate-300">
        <DataRow label={t("structure.distanceAu")}>
          {Number(structure.distanceAu).toFixed(1)} AU
        </DataRow>
        <DataRow label={t("structure.owner")}>{structure.owner || "-"}</DataRow>
        <DataRow label={t("structure.timeRemaining")}>
          {structure.timerAt ? formatCountdown(structure.timerAt, now, t) : t("time.noTimer")}
        </DataRow>
        {structure.timerAt ? (
          <DataRow label={t("dashboard.exactTime")}>
            {formatExactDate(structure.timerAt, language)}
          </DataRow>
        ) : null}
      </div>

      {structure.notes ? (
        <p className="mt-4 line-clamp-3 rounded-lg border border-white/10 bg-white/5 p-3 text-sm text-slate-300">
          {structure.notes}
        </p>
      ) : null}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {hasActiveTimer ? <TimerBadge>{formatCountdown(structure.timerAt, now, t)}</TimerBadge> : null}
        <label className="min-w-44 flex-1">
          <span className="sr-only">{t("structure.status")}</span>
          <select
            className="h-10 w-full rounded-lg border border-white/10 bg-slate-950/90 px-3 text-sm font-semibold text-white outline-none transition focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/25"
            onChange={(event) => onStatusChange(structure.id, event.target.value)}
            value={structure.status}
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {t(`status.${status}`)}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button icon={Pencil} onClick={() => onEdit(structure)} variant="ghost">
          {t("common.edit")}
        </Button>
        <Button icon={Trash2} onClick={() => onDelete(structure.id)} variant="danger">
          {t("common.delete")}
        </Button>
      </div>
    </article>
  );
}

function DataRow({ label, children }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2 last:border-b-0 last:pb-0">
      <span className="text-slate-500">{label}</span>
      <span className="min-w-0 break-words text-right font-semibold text-slate-100">
        {children}
      </span>
    </div>
  );
}
