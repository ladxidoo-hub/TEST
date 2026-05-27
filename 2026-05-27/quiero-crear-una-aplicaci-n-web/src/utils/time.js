import { getLanguageMeta } from "../data/i18n";

export function isTimerActive(timerAt, now = new Date()) {
  if (!timerAt) {
    return false;
  }

  const date = new Date(timerAt);
  return Number.isFinite(date.getTime()) && date.getTime() > now.getTime();
}

export function isVulnerable(status) {
  return ["shield", "armor", "hull"].includes(status);
}

export function isStable(status) {
  return status === "active" || status === "safe";
}

export function getRemainingMs(timerAt, now = new Date()) {
  if (!timerAt) {
    return Number.POSITIVE_INFINITY;
  }

  return new Date(timerAt).getTime() - now.getTime();
}

export function formatCountdown(timerAt, now, t) {
  if (!timerAt) {
    return t("time.noTimer");
  }

  const remaining = getRemainingMs(timerAt, now);

  if (!Number.isFinite(remaining) || remaining <= 0) {
    return t("time.expired");
  }

  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (days > 0) {
    return `${days}${t("time.d")} ${hours}${t("time.h")} ${minutes}${t("time.m")}`;
  }

  if (hours > 0) {
    return `${hours}${t("time.h")} ${minutes}${t("time.m")} ${seconds}${t("time.s")}`;
  }

  return `${minutes}${t("time.m")} ${seconds}${t("time.s")}`;
}

export function formatExactDate(timerAt, language) {
  if (!timerAt) {
    return "";
  }

  const date = new Date(timerAt);

  if (!Number.isFinite(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat(getLanguageMeta(language).locale, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export function toDatetimeLocalValue(isoDate) {
  if (!isoDate) {
    return "";
  }

  const date = new Date(isoDate);

  if (!Number.isFinite(date.getTime())) {
    return "";
  }

  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}

export function fromDatetimeLocalValue(value) {
  if (!value) {
    return "";
  }

  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? date.toISOString() : "";
}
