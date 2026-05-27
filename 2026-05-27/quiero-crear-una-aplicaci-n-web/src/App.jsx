import { useCallback, useEffect, useMemo, useState } from "react";
import { Dashboard } from "./components/Dashboard";
import { SettingsPanel } from "./components/SettingsPanel";
import { StructureForm } from "./components/StructureForm";
import { StructureList } from "./components/StructureList";
import { TaxLedger } from "./components/TaxLedger";
import { Toast } from "./components/Toast";
import { TopBar } from "./components/TopBar";
import {
  DEFAULT_SETTINGS,
  STORAGE_KEYS,
  createDefaultTaxLedger,
  createDemoStructures,
  makeId,
} from "./data/constants";
import { createTranslator } from "./data/i18n";
import { useLocalStorage } from "./hooks/useLocalStorage";
import {
  createExportPayload,
  downloadJson,
  normalizeStructure,
  validateImportPayload,
} from "./utils/dataExchange";

export default function App() {
  const [language, setLanguage] = useLocalStorage(STORAGE_KEYS.language, "es");
  const [structures, setStructures] = useLocalStorage(
    STORAGE_KEYS.structures,
    createDemoStructures,
  );
  const [settings, setSettings] = useLocalStorage(
    STORAGE_KEYS.settings,
    DEFAULT_SETTINGS,
  );
  const [taxLedger, setTaxLedger] = useLocalStorage(
    STORAGE_KEYS.taxLedger,
    createDefaultTaxLedger,
  );
  const [activeView, setActiveView] = useState("dashboard");
  const [editingStructure, setEditingStructure] = useState(null);
  const [now, setNow] = useState(() => new Date());
  const [toast, setToast] = useState(null);

  const t = useMemo(() => createTranslator(language), [language]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const showToast = useCallback((text, type = "success") => {
    setToast({ text, type, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timeout = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  function handleViewChange(view) {
    if (view === "new") {
      setEditingStructure(null);
    }

    if (view !== "new") {
      setEditingStructure(null);
    }

    setActiveView(view);
  }

  function handleLanguageChange(nextLanguage) {
    setLanguage(nextLanguage);
    showToast(createTranslator(nextLanguage)("messages.languageChanged"));
  }

  function handleEdit(structure) {
    setEditingStructure(structure);
    setActiveView("new");
  }

  function handleCancelEdit() {
    setEditingStructure(null);
    setActiveView("structures");
  }

  function handleSaveStructure(data) {
    const timestamp = new Date().toISOString();
    const existingId = data.id;
    const normalized = normalizeStructure({
      ...data,
      id: existingId || makeId(),
      createdAt: data.createdAt || timestamp,
      updatedAt: timestamp,
    });

    setStructures((current) => {
      const exists = current.some((structure) => structure.id === existingId);

      if (exists) {
        return current.map((structure) =>
          structure.id === existingId ? normalized : structure,
        );
      }

      return [normalized, ...current];
    });

    setEditingStructure(null);
    setActiveView("structures");
    showToast(t("messages.saved"));
  }

  function handleStatusChange(id, status) {
    setStructures((current) =>
      current.map((structure) =>
        structure.id === id
          ? {
              ...structure,
              status,
              timerAt: status === "active" ? "" : structure.timerAt,
              updatedAt: new Date().toISOString(),
            }
          : structure,
      ),
    );
  }

  function handleDelete(id) {
    if (!window.confirm(t("confirm.delete"))) {
      return;
    }

    setStructures((current) => current.filter((structure) => structure.id !== id));
    showToast(t("messages.deleted"));
  }

  function handleExport() {
    const payload = createExportPayload({
      structures,
      settings,
      language,
      taxLedger,
    });
    const date = new Date().toISOString().slice(0, 10);

    downloadJson(payload, `voidwatch-pos-tracker-${date}.json`);
    showToast(t("messages.exported"));
  }

  async function handleImport(file) {
    let payload;

    try {
      payload = JSON.parse(await file.text());
    } catch {
      showToast(t("messages.invalidJson"), "error");
      return;
    }

    const result = validateImportPayload(payload);

    if (!result.ok) {
      showToast(t("messages.invalidFormat"), "error");
      return;
    }

    if (!window.confirm(t("confirm.import"))) {
      showToast(t("messages.importCanceled"), "error");
      return;
    }

    setStructures(result.data.structures);
    setSettings(result.data.settings);
    setTaxLedger(result.data.taxLedger);
    setLanguage(result.data.language);
    setActiveView("dashboard");
    setEditingStructure(null);
    showToast(createTranslator(result.data.language)("messages.imported"));
  }

  function handleClear() {
    if (!window.confirm(t("confirm.clear"))) {
      return;
    }

    setStructures([]);
    setSettings(DEFAULT_SETTINGS);
    setTaxLedger(createDefaultTaxLedger());
    setEditingStructure(null);
    setActiveView("dashboard");
    showToast(t("messages.cleared"));
  }

  return (
    <div className="min-h-screen bg-star-grid text-slate-100">
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:42px_42px]" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.2)_58%,rgba(0,0,0,0.72)_100%)]" />

      <div className="relative z-10">
        <TopBar
          activeView={activeView}
          language={language}
          onLanguageChange={handleLanguageChange}
          onViewChange={handleViewChange}
          t={t}
        />

        <main className="mx-auto max-w-7xl px-4 py-5 md:px-6 md:py-8">
          {activeView === "dashboard" ? (
            <Dashboard
              language={language}
              now={now}
              structures={structures}
              t={t}
            />
          ) : null}

          {activeView === "structures" ? (
            <StructureList
              language={language}
              now={now}
              onDelete={handleDelete}
              onEdit={handleEdit}
              onNew={() => handleViewChange("new")}
              onStatusChange={handleStatusChange}
              structures={structures}
              t={t}
            />
          ) : null}

          {activeView === "new" ? (
            <StructureForm
              editingStructure={editingStructure}
              onCancel={handleCancelEdit}
              onSave={handleSaveStructure}
              t={t}
            />
          ) : null}

          {activeView === "taxes" ? (
            <TaxLedger
              language={language}
              onChange={setTaxLedger}
              t={t}
              taxLedger={taxLedger}
            />
          ) : null}

          {activeView === "settings" ? (
            <SettingsPanel
              language={language}
              onClear={handleClear}
              onExport={handleExport}
              onImport={handleImport}
              onLanguageChange={handleLanguageChange}
              t={t}
            />
          ) : null}
        </main>
      </div>

      <Toast message={toast} />
    </div>
  );
}
