export const APP_VERSION = "1.1";

export const STORAGE_KEYS = {
  structures: "voidwatch.structures",
  language: "voidwatch.language",
  settings: "voidwatch.settings",
  taxLedger: "voidwatch.taxLedger",
};

export const TYPE_OPTIONS = ["pos", "citadel"];
export const STATUS_OPTIONS = ["active", "safe", "shield", "armor", "hull"];

export const DEFAULT_SETTINGS = {
  visualTheme: "void",
  notificationsEnabled: true,
};

export function makeId() {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }

  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function createDemoStructures() {
  const now = Date.now();

  return [
    {
      id: makeId(),
      system: "Jita",
      region: "The Forge",
      distanceAu: 12.4,
      type: "citadel",
      name: "Perimeter Watch Array",
      owner: "Ishukone Forward Office",
      status: "armor",
      timerAt: new Date(now + 1000 * 60 * 48).toISOString(),
      notes: "High priority timer window.",
      createdAt: new Date(now - 1000 * 60 * 60 * 8).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 11).toISOString(),
    },
    {
      id: makeId(),
      system: "Amarr",
      region: "Domain",
      distanceAu: 3.8,
      type: "pos",
      name: "Moon 4 Reactor POS",
      owner: "Imperial Logistics Wing",
      status: "active",
      timerAt: "",
      notes: "Stable after last scout pass.",
      createdAt: new Date(now - 1000 * 60 * 60 * 26).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 60 * 3).toISOString(),
    },
    {
      id: makeId(),
      system: "Tama",
      region: "The Citadel",
      distanceAu: 19.7,
      type: "citadel",
      name: "Lowsec Astrahus",
      owner: "Black Rise Freeport",
      status: "shield",
      timerAt: new Date(now + 1000 * 60 * 60 * 7 + 1000 * 60 * 12).toISOString(),
      notes: "Confirm reinforcement route before fleet form-up.",
      createdAt: new Date(now - 1000 * 60 * 60 * 54).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 43).toISOString(),
    },
    {
      id: makeId(),
      system: "Dodixie",
      region: "Sinq Laison",
      distanceAu: 8.1,
      type: "pos",
      name: "Industrial Control Tower",
      owner: "Federation Mining Combine",
      status: "hull",
      timerAt: new Date(now + 1000 * 60 * 60 * 24 + 1000 * 60 * 3).toISOString(),
      notes: "Hull timer likely contested.",
      createdAt: new Date(now - 1000 * 60 * 60 * 12).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 17).toISOString(),
    },
  ];
}

export function createDefaultTaxLedger() {
  const today = new Date();
  const period = today.toISOString().slice(0, 7);
  const dueDate = new Date(today.getFullYear(), today.getMonth() + 1, 0)
    .toISOString()
    .slice(0, 10);

  return {
    period,
    dueDate,
    monthlyAmount: 100000000,
    debtors: [
      {
        id: makeId(),
        name: "Industrial Wing",
        paid: true,
        paidAt: today.toISOString().slice(0, 10),
      },
      {
        id: makeId(),
        name: "Moon Mining Team",
        paid: false,
        paidAt: "",
      },
      {
        id: makeId(),
        name: "Logistics Office",
        paid: false,
        paidAt: "",
      },
    ],
    updatedAt: today.toISOString(),
  };
}
