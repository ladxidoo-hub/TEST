import { useEffect, useMemo, useState } from "react";
import { RotateCcw, Save, X } from "lucide-react";
import { Button } from "./Button";
import { STATUS_OPTIONS, TYPE_OPTIONS } from "../data/constants";
import { fromDatetimeLocalValue, toDatetimeLocalValue } from "../utils/time";

function blankForm() {
  return {
    system: "",
    region: "",
    distanceAu: "0",
    type: "pos",
    name: "",
    owner: "",
    status: "active",
    timerAt: "",
    notes: "",
  };
}

function structureToForm(structure) {
  if (!structure) {
    return blankForm();
  }

  return {
    system: structure.system ?? "",
    region: structure.region ?? "",
    distanceAu: String(structure.distanceAu ?? 0),
    type: structure.type ?? "pos",
    name: structure.name ?? "",
    owner: structure.owner ?? "",
    status: structure.status ?? "safe",
    timerAt: toDatetimeLocalValue(structure.timerAt),
    notes: structure.notes ?? "",
  };
}

export function StructureForm({ editingStructure, t, onSave, onCancel }) {
  const initialForm = useMemo(
    () => structureToForm(editingStructure),
    [editingStructure],
  );
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(initialForm);
    setError("");
  }, [initialForm]);

  function updateField(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
      ...(field === "status" && value === "active" ? { timerAt: "" } : {}),
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.system.trim() || !form.region.trim() || !form.type || !form.status) {
      setError(t("form.validation"));
      return;
    }

    onSave({
      ...editingStructure,
      ...form,
      distanceAu: Number(form.distanceAu) || 0,
      timerAt: fromDatetimeLocalValue(form.timerAt),
    });
  }

  return (
    <form
      className="mx-auto max-w-5xl rounded-lg border border-white/10 bg-white/5 p-4 shadow-glow backdrop-blur md:p-6"
      onSubmit={handleSubmit}
    >
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase text-cyan-200">
            {editingStructure ? t("common.update") : t("common.create")}
          </p>
          <h1 className="mt-1 text-2xl font-black text-white">
            {editingStructure ? t("form.titleEdit") : t("form.titleNew")}
          </h1>
        </div>
        {editingStructure ? (
          <Button icon={X} onClick={onCancel} type="button" variant="ghost">
            {t("common.cancel")}
          </Button>
        ) : null}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <TextField
          label={t("structure.system")}
          onChange={(value) => updateField("system", value)}
          required
          value={form.system}
        />
        <TextField
          label={t("structure.region")}
          onChange={(value) => updateField("region", value)}
          required
          value={form.region}
        />
        <TextField
          label={t("structure.distanceAu")}
          min="0"
          onChange={(value) => updateField("distanceAu", value)}
          step="0.1"
          type="number"
          value={form.distanceAu}
        />
        <SelectField
          label={t("structure.type")}
          onChange={(value) => updateField("type", value)}
          options={TYPE_OPTIONS.map((type) => ({
            label: t(`type.${type}`),
            value: type,
          }))}
          value={form.type}
        />
        <TextField
          label={t("structure.customName")}
          onChange={(value) => updateField("name", value)}
          value={form.name}
        />
        <TextField
          label={t("structure.owner")}
          onChange={(value) => updateField("owner", value)}
          value={form.owner}
        />
        <SelectField
          label={t("structure.status")}
          onChange={(value) => updateField("status", value)}
          options={STATUS_OPTIONS.map((status) => ({
            label: t(`status.${status}`),
            value: status,
          }))}
          value={form.status}
        />
        <TextField
          label={t("structure.timerAt")}
          disabled={form.status === "active"}
          onChange={(value) => updateField("timerAt", value)}
          type="datetime-local"
          value={form.timerAt}
        />
        <label className="md:col-span-2">
          <span className="mb-2 block text-sm font-semibold text-slate-300">
            {t("structure.notes")}{" "}
            <span className="text-slate-500">({t("common.optional")})</span>
          </span>
          <textarea
            className="min-h-28 w-full resize-y rounded-lg border border-white/10 bg-black/35 px-3 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/25"
            onChange={(event) => updateField("notes", event.target.value)}
            value={form.notes}
          />
        </label>
      </div>

      {error ? (
        <p className="mt-4 rounded-lg border border-red-300/35 bg-red-400/15 p-3 text-sm font-semibold text-red-100">
          {error}
        </p>
      ) : null}

      <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button
          icon={RotateCcw}
          onClick={() => setForm(editingStructure ? initialForm : blankForm())}
          type="button"
          variant="ghost"
        >
          {t("common.reset")}
        </Button>
        <Button icon={Save} type="submit" variant="amber">
          {editingStructure ? t("form.saveEdit") : t("form.saveNew")}
        </Button>
      </div>
    </form>
  );
}

function TextField({
  label,
  value,
  onChange,
  type = "text",
  required = false,
  ...props
}) {
  return (
    <label>
      <span className="mb-2 block text-sm font-semibold text-slate-300">
        {label}
      </span>
      <input
        className="h-11 w-full rounded-lg border border-white/10 bg-black/35 px-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/25"
        onChange={(event) => onChange(event.target.value)}
        required={required}
        type={type}
        value={value}
        {...props}
      />
    </label>
  );
}

function SelectField({ label, value, onChange, options }) {
  return (
    <label>
      <span className="mb-2 block text-sm font-semibold text-slate-300">
        {label}
      </span>
      <select
        className="h-11 w-full rounded-lg border border-white/10 bg-black/35 px-3 text-sm font-semibold text-white outline-none transition focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/25"
        onChange={(event) => onChange(event.target.value)}
        value={value}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
