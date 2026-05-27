import {
  APP_VERSION,
  DEFAULT_SETTINGS,
  makeId,
  STATUS_OPTIONS,
  TYPE_OPTIONS,
  createDefaultTaxLedger,
} from "../data/constants";
import { languages } from "../data/i18n";

const validLanguages = new Set(languages.map((language) => language.code));

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function cleanText(value) {
  return typeof value === "string" ? value.trim() : "";
}

function cleanTimer(value) {
  if (!value) {
    return "";
  }

  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? date.toISOString() : "";
}

function cleanDate(value) {
  if (!value || typeof value !== "string") {
    return "";
  }

  const date = new Date(`${value}T00:00:00`);
  return Number.isFinite(date.getTime()) ? value.slice(0, 10) : "";
}

function cleanPeriod(value) {
  if (typeof value === "string" && /^\d{4}-\d{2}$/.test(value)) {
    return value;
  }

  return new Date().toISOString().slice(0, 7);
}

function cleanAmount(value) {
  const amount = Number(value);
  return Number.isFinite(amount) && amount >= 0 ? amount : 0;
}

export function normalizeStructure(structure) {
  const now = new Date().toISOString();
  const status = STATUS_OPTIONS.includes(structure.status) ? structure.status : "safe";

  return {
    id: cleanText(structure.id) || makeId(),
    system: cleanText(structure.system),
    region: cleanText(structure.region),
    distanceAu: Number.isFinite(Number(structure.distanceAu))
      ? Number(structure.distanceAu)
      : 0,
    type: TYPE_OPTIONS.includes(structure.type) ? structure.type : "pos",
    name: cleanText(structure.name),
    owner: cleanText(structure.owner),
    status,
    timerAt: status === "active" ? "" : cleanTimer(structure.timerAt),
    notes: cleanText(structure.notes),
    createdAt: cleanTimer(structure.createdAt) || now,
    updatedAt: cleanTimer(structure.updatedAt) || now,
  };
}

export function normalizeTaxLedger(taxLedger) {
  const defaults = createDefaultTaxLedger();

  if (!isPlainObject(taxLedger)) {
    return defaults;
  }

  const debtors = Array.isArray(taxLedger.debtors)
    ? taxLedger.debtors
        .filter(isPlainObject)
        .map((debtor) => ({
          id: cleanText(debtor.id) || makeId(),
          name: cleanText(debtor.name) || "Unnamed",
          paid: Boolean(debtor.paid),
          paidAt: cleanDate(debtor.paidAt),
        }))
    : defaults.debtors;

  return {
    period: cleanPeriod(taxLedger.period),
    dueDate: cleanDate(taxLedger.dueDate) || defaults.dueDate,
    monthlyAmount: cleanAmount(taxLedger.monthlyAmount),
    debtors,
    updatedAt: cleanTimer(taxLedger.updatedAt) || new Date().toISOString(),
  };
}

export function createExportPayload({ structures, settings, language, taxLedger }) {
  const normalizedStructures = structures.map(normalizeStructure);

  return {
    version: APP_VERSION,
    language,
    structures: normalizedStructures,
    timers: normalizedStructures
      .filter((structure) => structure.timerAt)
      .map((structure) => ({
        id: structure.id,
        system: structure.system,
        region: structure.region,
        owner: structure.owner,
        type: structure.type,
        status: structure.status,
        timerAt: structure.timerAt,
      })),
    settings: {
      ...DEFAULT_SETTINGS,
      ...settings,
    },
    taxLedger: normalizeTaxLedger(taxLedger),
    exportedAt: new Date().toISOString(),
  };
}

export function downloadJson(payload, filename) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function validateImportPayload(payload) {
  if (!isPlainObject(payload)) {
    return { ok: false, reason: "invalidFormat" };
  }

  if (
    typeof payload.version !== "string" ||
    typeof payload.language !== "string" ||
    !Array.isArray(payload.structures) ||
    !isPlainObject(payload.settings)
  ) {
    return { ok: false, reason: "invalidFormat" };
  }

  const invalidStructure = payload.structures.some((structure) => {
    if (!isPlainObject(structure)) {
      return true;
    }

    return (
      typeof structure.system !== "string" ||
      typeof structure.region !== "string" ||
      !TYPE_OPTIONS.includes(structure.type) ||
      !STATUS_OPTIONS.includes(structure.status)
    );
  });

  if (invalidStructure) {
    return { ok: false, reason: "invalidFormat" };
  }

  return {
    ok: true,
    data: {
      language: validLanguages.has(payload.language) ? payload.language : "es",
      structures: payload.structures.map(normalizeStructure),
      settings: {
        ...DEFAULT_SETTINGS,
        ...payload.settings,
      },
      taxLedger: normalizeTaxLedger(payload.taxLedger),
    },
  };
}
