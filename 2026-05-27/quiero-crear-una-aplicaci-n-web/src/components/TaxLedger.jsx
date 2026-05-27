import {
  CalendarDays,
  CheckCircle2,
  CircleDollarSign,
  Plus,
  Trash2,
  Users,
} from "lucide-react";
import { Button } from "./Button";
import { getLanguageMeta } from "../data/i18n";
import { makeId } from "../data/constants";
import { cx } from "../utils/classNames";

export function TaxLedger({ taxLedger, onChange, language, t }) {
  const debtors = taxLedger.debtors ?? [];
  const monthlyAmount = Number(taxLedger.monthlyAmount) || 0;
  const paidDebtors = debtors.filter((debtor) => debtor.paid);
  const totalExpected = debtors.length * monthlyAmount;
  const paidAmount = paidDebtors.length * monthlyAmount;
  const remainingAmount = Math.max(totalExpected - paidAmount, 0);
  const progress = totalExpected > 0 ? Math.round((paidAmount / totalExpected) * 100) : 0;
  const formatter = new Intl.NumberFormat(getLanguageMeta(language).locale, {
    maximumFractionDigits: 0,
  });

  function updateLedger(patch) {
    onChange({
      ...taxLedger,
      ...patch,
      updatedAt: new Date().toISOString(),
    });
  }

  function updateDebtor(id, patch) {
    updateLedger({
      debtors: debtors.map((debtor) =>
        debtor.id === id ? { ...debtor, ...patch } : debtor,
      ),
    });
  }

  function addDebtor() {
    updateLedger({
      debtors: [
        ...debtors,
        {
          id: makeId(),
          name: `${t("taxes.debtorName")} ${debtors.length + 1}`,
          paid: false,
          paidAt: "",
        },
      ],
    });
  }

  function deleteDebtor(id) {
    if (!window.confirm(t("confirm.deleteDebtor"))) {
      return;
    }

    updateLedger({
      debtors: debtors.filter((debtor) => debtor.id !== id),
    });
  }

  function togglePaid(debtor) {
    const paid = !debtor.paid;

    updateDebtor(debtor.id, {
      paid,
      paidAt: paid
        ? debtor.paidAt || new Date().toISOString().slice(0, 10)
        : "",
    });
  }

  return (
    <div className="mx-auto max-w-6xl space-y-4">
      <section className="rounded-lg border border-white/10 bg-white/5 p-5 shadow-glow backdrop-blur">
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-lg border border-emerald-300/35 bg-emerald-300/10 text-emerald-100">
              <CircleDollarSign aria-hidden="true" className="h-6 w-6" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase text-emerald-200">
                {t("taxes.subtitle")}
              </p>
              <h1 className="mt-1 text-2xl font-black text-white">
                {t("taxes.title")}
              </h1>
            </div>
          </div>

          <div className="grid gap-2 sm:grid-cols-3 lg:w-[36rem]">
            <Field label={t("taxes.month")}>
              <input
                className="h-11 w-full rounded-lg border border-white/10 bg-black/35 px-3 text-sm text-white outline-none transition focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/25"
                onChange={(event) => updateLedger({ period: event.target.value })}
                type="month"
                value={taxLedger.period}
              />
            </Field>
            <Field label={t("taxes.monthlyAmount")}>
              <input
                className="h-11 w-full rounded-lg border border-white/10 bg-black/35 px-3 text-sm text-white outline-none transition focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/25"
                min="0"
                onChange={(event) =>
                  updateLedger({ monthlyAmount: Number(event.target.value) || 0 })
                }
                step="1"
                type="number"
                value={taxLedger.monthlyAmount}
              />
            </Field>
            <Field label={t("taxes.dueDate")}>
              <input
                className="h-11 w-full rounded-lg border border-white/10 bg-black/35 px-3 text-sm text-white outline-none transition focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/25"
                onChange={(event) => updateLedger({ dueDate: event.target.value })}
                type="date"
                value={taxLedger.dueDate}
              />
            </Field>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-4">
          <Metric
            icon={CircleDollarSign}
            label={t("taxes.totalExpected")}
            value={formatter.format(totalExpected)}
          />
          <Metric
            icon={CheckCircle2}
            label={t("taxes.paidThisMonth")}
            tone="green"
            value={formatter.format(paidAmount)}
          />
          <Metric
            icon={CalendarDays}
            label={t("taxes.remaining")}
            tone="amber"
            value={formatter.format(remainingAmount)}
          />
          <Metric
            icon={Users}
            label={`${t("taxes.paidCount")} / ${t("taxes.owedCount")}`}
            tone="cyan"
            value={`${paidDebtors.length} / ${debtors.length - paidDebtors.length}`}
          />
        </div>

        <div className="mt-5 rounded-lg border border-white/10 bg-black/25 p-4">
          <div className="mb-2 flex items-center justify-between gap-3 text-sm font-semibold">
            <span className="text-slate-300">{t("taxes.progress")}</span>
            <span className="font-mono text-emerald-100">{progress}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-300 via-cyan-300 to-amber-300 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-white/10 bg-white/5 p-4 backdrop-blur md:p-5">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase text-cyan-200">
              {t("taxes.debtors")}
            </p>
            <h2 className="text-xl font-black text-white">{t("taxes.title")}</h2>
          </div>
          <Button icon={Plus} onClick={addDebtor} type="button" variant="amber">
            {t("taxes.addDebtor")}
          </Button>
        </div>

        {debtors.length ? (
          <div className="space-y-3">
            {debtors.map((debtor) => (
              <article
                className={cx(
                  "grid gap-3 rounded-lg border bg-black/30 p-3 transition md:grid-cols-[minmax(12rem,1.4fr)_minmax(9rem,0.8fr)_auto_auto]",
                  debtor.paid
                    ? "border-emerald-300/30"
                    : "border-amber-300/25",
                )}
                key={debtor.id}
              >
                <Field label={t("taxes.debtorName")}>
                  <input
                    className={cx(
                      "h-11 w-full rounded-lg border border-white/10 bg-black/35 px-3 text-sm text-white outline-none transition focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/25",
                      debtor.paid && "text-emerald-100 line-through",
                    )}
                    onChange={(event) =>
                      updateDebtor(debtor.id, { name: event.target.value })
                    }
                    value={debtor.name}
                  />
                </Field>

                <Field label={t("taxes.paymentDate")}>
                  <input
                    className="h-11 w-full rounded-lg border border-white/10 bg-black/35 px-3 text-sm text-white outline-none transition focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/25"
                    onChange={(event) =>
                      updateDebtor(debtor.id, { paidAt: event.target.value })
                    }
                    type="date"
                    value={debtor.paidAt}
                  />
                </Field>

                <label className="flex min-h-11 items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-3 text-sm font-bold text-slate-100 md:self-end">
                  <input
                    checked={debtor.paid}
                    className="h-4 w-4 accent-emerald-300"
                    onChange={() => togglePaid(debtor)}
                    type="checkbox"
                  />
                  <span className={debtor.paid ? "text-emerald-100" : "text-amber-100"}>
                    {debtor.paid ? t("common.paid") : t("common.owed")}
                  </span>
                </label>

                <Button
                  icon={Trash2}
                  onClick={() => deleteDebtor(debtor.id)}
                  type="button"
                  variant="danger"
                >
                  {t("common.delete")}
                </Button>
              </article>
            ))}
          </div>
        ) : (
          <p className="rounded-lg border border-white/10 bg-black/25 p-5 text-sm text-slate-300">
            {t("taxes.empty")}
          </p>
        )}
      </section>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-300">
        {label}
      </span>
      {children}
    </label>
  );
}

function Metric({ icon: Icon, label, value, tone = "cyan" }) {
  const tones = {
    cyan: "border-cyan-300/30 bg-cyan-300/10 text-cyan-100",
    green: "border-emerald-300/30 bg-emerald-300/10 text-emerald-100",
    amber: "border-amber-300/30 bg-amber-300/10 text-amber-100",
  };

  return (
    <div className={cx("rounded-lg border p-4", tones[tone])}>
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase text-slate-400">{label}</p>
          <p className="mt-2 truncate font-mono text-2xl font-black text-white">
            {value}
          </p>
        </div>
        <Icon aria-hidden="true" className="h-5 w-5 shrink-0" />
      </div>
    </div>
  );
}
