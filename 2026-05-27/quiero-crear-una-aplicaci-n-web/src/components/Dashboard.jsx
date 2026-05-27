import {
  AlertTriangle,
  Building2,
  Clock3,
  MapPin,
  RadioTower,
  ShieldCheck,
  Siren,
  TimerReset,
} from "lucide-react";
import { StatCard } from "./StatCard";
import { StatusBadge, TimerBadge, TypeBadge } from "./Badges";
import {
  formatCountdown,
  formatExactDate,
  getRemainingMs,
  isTimerActive,
  isStable,
  isVulnerable,
} from "../utils/time";

export function Dashboard({ structures, now, language, t }) {
  const activeTimers = structures.filter((structure) =>
    isTimerActive(structure.timerAt, now),
  );
  const vulnerableStructures = structures.filter((structure) =>
    isVulnerable(structure.status),
  );
  const nextTimer = [...activeTimers].sort(
    (a, b) => getRemainingMs(a.timerAt, now) - getRemainingMs(b.timerAt, now),
  )[0];
  const upcomingTimers = [...activeTimers]
    .sort((a, b) => getRemainingMs(a.timerAt, now) - getRemainingMs(b.timerAt, now))
    .slice(0, 4);

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={RadioTower}
          title={t("dashboard.totalStructures")}
          value={structures.length}
        />
        <StatCard
          icon={Clock3}
          title={t("dashboard.activeTimers")}
          tone="amber"
          value={activeTimers.length}
        />
        <StatCard
          icon={AlertTriangle}
          title={t("dashboard.vulnerableStructures")}
          tone="red"
          value={vulnerableStructures.length}
        />
        <StatCard
          icon={ShieldCheck}
          title={t("dashboard.stableFleet")}
          tone="green"
          value={structures.filter((structure) => isStable(structure.status)).length}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
        <section className="relative overflow-hidden rounded-lg border border-amber-300/30 bg-black/35 p-5 shadow-amberGlow backdrop-blur">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-200/70 to-transparent" />
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase text-amber-200">
                {nextTimer ? t("dashboard.timerAlert") : t("dashboard.stableFleet")}
              </p>
              <h1 className="mt-1 text-2xl font-black text-white md:text-3xl">
                {t("dashboard.nextTimer")}
              </h1>
            </div>
            <span className="grid h-12 w-12 place-items-center rounded-lg border border-amber-300/40 bg-amber-300/15 text-amber-100">
              <Siren aria-hidden="true" className="h-6 w-6" />
            </span>
          </div>

          {nextTimer ? (
            <div className="grid gap-4 md:grid-cols-[0.75fr_1.25fr]">
              <div className="rounded-lg border border-amber-300/25 bg-amber-300/10 p-4">
                <p className="text-sm font-semibold text-amber-100">
                  {t("structure.timeRemaining")}
                </p>
                <p className="mt-3 font-mono text-4xl font-black text-white">
                  {formatCountdown(nextTimer.timerAt, now, t)}
                </p>
                <p className="mt-3 text-sm text-slate-300">
                  {t("dashboard.exactTime")}:{" "}
                  <span className="text-slate-100">
                    {formatExactDate(nextTimer.timerAt, language)}
                  </span>
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <InfoLine icon={MapPin} label={t("structure.system")}>
                  {nextTimer.system}
                </InfoLine>
                <InfoLine icon={Building2} label={t("structure.region")}>
                  {nextTimer.region}
                </InfoLine>
                <InfoLine icon={RadioTower} label={t("structure.owner")}>
                  {nextTimer.owner || "-"}
                </InfoLine>
                <InfoLine icon={TimerReset} label={t("dashboard.vulnerabilityType")}>
                  {t(`vulnerability.${nextTimer.status}`)}
                </InfoLine>
                <div className="flex flex-wrap gap-2 sm:col-span-2">
                  <TypeBadge t={t} type={nextTimer.type} />
                  <StatusBadge status={nextTimer.status} t={t} />
                  <TimerBadge>{formatCountdown(nextTimer.timerAt, now, t)}</TimerBadge>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-lg border border-emerald-300/25 bg-emerald-300/10 p-5 text-emerald-50">
              <p className="font-semibold">{t("dashboard.noTimers")}</p>
              <p className="mt-2 text-sm text-emerald-100/80">{t("settings.localOnly")}</p>
            </div>
          )}
        </section>

        <section className="rounded-lg border border-white/10 bg-white/5 p-5 backdrop-blur">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-lg font-black text-white">
              {t("dashboard.upcomingTimers")}
            </h2>
            <Clock3 aria-hidden="true" className="h-5 w-5 text-amber-200" />
          </div>

          <div className="space-y-3">
            {upcomingTimers.length ? (
              upcomingTimers.map((structure) => (
                <div
                  className="rounded-lg border border-white/10 bg-black/25 p-3"
                  key={structure.id}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-bold text-white">{structure.name}</p>
                      <p className="mt-1 truncate text-xs text-slate-400">
                        {structure.system} / {structure.region}
                      </p>
                    </div>
                    <TimerBadge>{formatCountdown(structure.timerAt, now, t)}</TimerBadge>
                  </div>
                </div>
              ))
            ) : (
              <p className="rounded-lg border border-white/10 bg-black/20 p-4 text-sm text-slate-300">
                {t("dashboard.noTimers")}
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function InfoLine({ icon: Icon, label, children }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/5 p-3">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase text-slate-400">
        <Icon aria-hidden="true" className="h-4 w-4 text-cyan-200" />
        {label}
      </div>
      <p className="mt-2 min-w-0 break-words font-semibold text-slate-100">{children}</p>
    </div>
  );
}
