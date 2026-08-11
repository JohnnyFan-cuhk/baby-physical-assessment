export type Locale = "zh-CN" | "zh-TW" | "en";
export type CityTier = 1 | 2 | 3 | 4 | 5;
export type EducationLevel = "primary" | "secondary" | "college" | "graduate";
export type TemplateLevel = "lite" | "standard" | "deep";
export type Domain =
  | "vision"
  | "hearing"
  | "tactile"
  | "mobility"
  | "language"
  | "manual";
export type Grade = "A" | "B" | "C" | "D" | "E";
export type StageId = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface LocalizedText {
  "zh-CN": string;
  "zh-TW": string;
  en: string;
}

export interface StageStandard {
  id: StageId;
  name: LocalizedText;
  brainArea: LocalizedText;
  superiorMonths: number;
  standardMonths: number;
  delayedMonths: number;
  domains: Record<Domain, LocalizedText>;
  tips: LocalizedText;
  references?: string[];
}

export interface BabyProfile {
  id: string;
  name: string;
  birthDate: string; // YYYY-MM-DD
  sex: "female" | "male" | "unspecified";
  cityTier: CityTier;
  educationLevel: EducationLevel;
  templateLevel: TemplateLevel;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

/** Highest achieved stage per domain (1-7). 0 = not yet stage 1. */
export type DomainAchievements = Record<Domain, StageId | 0>;

export interface AssessmentSnapshot {
  id: string;
  babyId: string;
  assessedAt: string;
  ageMonths: number;
  achievements: DomainAchievements;
  notes?: Partial<Record<Domain, string>>;
  physiological?: {
    sleepHours?: number;
    feedingsPerDay?: number;
    outdoorMinutes?: number;
    weeklyWeightKg?: number;
    weeklyHeightCm?: number;
  };
  source: "manual" | "csv";
}

export interface DomainGradeResult {
  domain: Domain;
  grade: Grade;
  expectedStage: StageId;
  achievedStage: StageId | 0;
  stageGap: number;
  expectedLabel: "superior" | "standard" | "delayed" | "beyond";
  explanation: LocalizedText;
}

export interface AssessmentReport {
  overall: Grade;
  domains: DomainGradeResult[];
  tips: LocalizedText[];
}
