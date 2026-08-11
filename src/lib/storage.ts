import type {
  AssessmentSnapshot,
  BabyProfile,
  Locale,
} from "@/types/baby";

const BABIES_KEY = "bpa.babies";
const ASSESSMENTS_KEY = "bpa.assessments";
const LOCALE_KEY = "bpa.locale";

function canUseStorage() {
  return typeof window !== "undefined" && !!window.localStorage;
}

export function getLocale(): Locale {
  if (!canUseStorage()) return "zh-CN";
  const v = localStorage.getItem(LOCALE_KEY);
  if (v === "zh-CN" || v === "zh-TW" || v === "en") return v;
  return "zh-CN";
}

export function setLocale(locale: Locale) {
  if (!canUseStorage()) return;
  localStorage.setItem(LOCALE_KEY, locale);
}

export function listBabies(): BabyProfile[] {
  if (!canUseStorage()) return [];
  try {
    return JSON.parse(localStorage.getItem(BABIES_KEY) || "[]") as BabyProfile[];
  } catch {
    return [];
  }
}

export function getBaby(id: string): BabyProfile | undefined {
  return listBabies().find((b) => b.id === id);
}

export function saveBaby(baby: BabyProfile) {
  if (!canUseStorage()) return;
  const all = listBabies();
  const idx = all.findIndex((b) => b.id === baby.id);
  if (idx >= 0) all[idx] = baby;
  else all.unshift(baby);
  localStorage.setItem(BABIES_KEY, JSON.stringify(all));
}

export function deleteBaby(id: string) {
  if (!canUseStorage()) return;
  localStorage.setItem(
    BABIES_KEY,
    JSON.stringify(listBabies().filter((b) => b.id !== id))
  );
  localStorage.setItem(
    ASSESSMENTS_KEY,
    JSON.stringify(listAssessments().filter((a) => a.babyId !== id))
  );
}

export function listAssessments(babyId?: string): AssessmentSnapshot[] {
  if (!canUseStorage()) return [];
  try {
    const all = JSON.parse(
      localStorage.getItem(ASSESSMENTS_KEY) || "[]"
    ) as AssessmentSnapshot[];
    return babyId ? all.filter((a) => a.babyId === babyId) : all;
  } catch {
    return [];
  }
}

export function getLatestAssessment(
  babyId: string
): AssessmentSnapshot | undefined {
  return listAssessments(babyId).sort((a, b) =>
    a.assessedAt < b.assessedAt ? 1 : -1
  )[0];
}

export function saveAssessment(snapshot: AssessmentSnapshot) {
  if (!canUseStorage()) return;
  const all = listAssessments();
  const idx = all.findIndex((a) => a.id === snapshot.id);
  if (idx >= 0) all[idx] = snapshot;
  else all.unshift(snapshot);
  localStorage.setItem(ASSESSMENTS_KEY, JSON.stringify(all));
}

export function newId(prefix = "id") {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
