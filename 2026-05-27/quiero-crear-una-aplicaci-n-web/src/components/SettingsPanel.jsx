import { useRef } from "react";
import { Download, Languages, Palette, Trash2, Upload } from "lucide-react";
import { Button } from "./Button";
import { languages } from "../data/i18n";

export function SettingsPanel({
  language,
  onLanguageChange,
  onExport,
  onImport,
  onClear,
  t,
}) {
  const inputRef = useRef(null);

  function handleFileChange(event) {
    const file = event.target.files?.[0];

    if (file) {
      onImport(file);
    }

    event.target.value = "";
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-4 lg:grid-cols-[0.9fr_1.1fr]">
      <section className="rounded-lg border border-white/10 bg-white/5 p-5 shadow-glow backdrop-blur">
        <div className="mb-5 flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg border border-cyan-300/35 bg-cyan-300/15 text-cyan-100">
            <Languages aria-hidden="true" className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase text-cyan-200">
              {t("common.language")}
            </p>
            <h1 className="text-2xl font-black text-white">{t("settings.title")}</h1>
          </div>
        </div>

        <label>
          <span className="mb-2 block text-sm font-semibold text-slate-300">
            {t("common.language")}
          </span>
          <select
            className="h-11 w-full rounded-lg border border-white/10 bg-black/35 px-3 text-sm font-semibold text-white outline-none transition focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/25"
            onChange={(event) => onLanguageChange(event.target.value)}
            value={language}
          >
            {languages.map((item) => (
              <option key={item.code} value={item.code}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
      </section>

      <section className="rounded-lg border border-white/10 bg-white/5 p-5 shadow-glow backdrop-blur">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase text-amber-200">
              {t("settings.dataOps")}
            </p>
            <h2 className="text-2xl font-black text-white">{t("settings.localOnly")}</h2>
          </div>
          <span className="grid h-10 w-10 place-items-center rounded-lg border border-amber-300/35 bg-amber-300/15 text-amber-100">
            <Download aria-hidden="true" className="h-5 w-5" />
          </span>
        </div>

        <input
          accept="application/json,.json"
          className="hidden"
          onChange={handleFileChange}
          ref={inputRef}
          type="file"
        />

        <div className="grid gap-2 sm:grid-cols-3">
          <Button icon={Download} onClick={onExport} type="button" variant="amber">
            {t("settings.exportData")}
          </Button>
          <Button
            icon={Upload}
            onClick={() => inputRef.current?.click()}
            type="button"
            variant="primary"
          >
            {t("settings.importData")}
          </Button>
          <Button icon={Trash2} onClick={onClear} type="button" variant="danger">
            {t("settings.clearData")}
          </Button>
        </div>
      </section>

      <section className="rounded-lg border border-white/10 bg-white/5 p-5 backdrop-blur lg:col-span-2">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg border border-violet-300/35 bg-violet-300/15 text-violet-100">
              <Palette aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase text-violet-200">
                {t("settings.themeFuture")}
              </p>
              <h2 className="text-xl font-black text-white">
                {t("settings.currentTheme")}
              </h2>
            </div>
          </div>
          <span className="rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm font-semibold text-slate-300">
            {t("settings.themeHint")}
          </span>
        </div>
      </section>
    </div>
  );
}
