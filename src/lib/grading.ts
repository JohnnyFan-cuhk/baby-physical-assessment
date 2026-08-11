import type {
  AssessmentReport,
  AssessmentSnapshot,
  Domain,
  DomainGradeResult,
  Grade,
  LocalizedText,
  StageId,
} from "@/types/baby";
import { DOMAINS, STAGES } from "@/data/developmental-standards";

export const GRADE_SCORE: Record<Grade, number> = {
  A: 5,
  B: 4,
  C: 3,
  D: 2,
  E: 1,
};

function scoreToGrade(score: number): Grade {
  if (score >= 4.5) return "A";
  if (score >= 3.5) return "B";
  if (score >= 2.5) return "C";
  if (score >= 1.5) return "D";
  return "E";
}

/**
 * Expected stage = highest stage whose *standard* months <= age.
 * Band within that stage: superior / standard / delayed vs next stage.
 */
export function expectedStageForAge(ageMonths: number): {
  stage: StageId;
  band: "superior" | "standard" | "delayed" | "beyond";
} {
  let stage: StageId = 1;
  for (const s of STAGES) {
    if (ageMonths >= s.standardMonths) stage = s.id;
  }

  const current = STAGES.find((s) => s.id === stage)!;
  const next = STAGES.find((s) => s.id === ((stage + 1) as StageId));

  if (next && ageMonths >= next.superiorMonths) {
    return { stage: next.id, band: "superior" };
  }
  if (ageMonths >= current.superiorMonths) {
    return { stage, band: "superior" };
  }
  if (ageMonths >= current.standardMonths) {
    return { stage, band: "standard" };
  }
  if (ageMonths >= current.delayedMonths * 0.35) {
    return { stage, band: "delayed" };
  }
  return { stage: 1, band: "delayed" };
}

function gradeFromGap(
  achieved: StageId | 0,
  expected: StageId,
  band: "superior" | "standard" | "delayed" | "beyond"
): Grade {
  if (achieved === 0) return "E";
  const gap = expected - achieved;

  if (gap <= -1) return "A";
  if (gap === 0) {
    if (band === "superior") return "A";
    if (band === "standard") return "B";
    return "C";
  }
  if (gap === 1) return "C";
  if (gap === 2) return "D";
  return "E";
}

function explanationFor(
  grade: Grade,
  achieved: StageId | 0,
  expected: StageId,
  gap: number
): LocalizedText {
  const achievedName = achieved
    ? STAGES.find((s) => s.id === achieved)
    : undefined;
  const stageName = STAGES.find((s) => s.id === expected);

  if (grade === "A") {
    return {
      "zh-CN": `该域达到或超过同龄优异水平（已达第${achieved}阶段，期望第${expected}阶段）。`,
      "zh-TW": `該域達到或超過同齡優異水平（已達第${achieved}階段，期望第${expected}階段）。`,
      en: `At or above superior for age (achieved stage ${achieved}, expected ${expected}).`,
    };
  }
  if (grade === "B") {
    return {
      "zh-CN": `该域符合同龄标准水平（期望 ${stageName?.name["zh-CN"] ?? expected}）。`,
      "zh-TW": `該域符合同齡標準水平（期望 ${stageName?.name["zh-TW"] ?? expected}）。`,
      en: `On track with standard for age (expected ${stageName?.name.en ?? expected}).`,
    };
  }
  if (grade === "C") {
    return {
      "zh-CN": `该域略低于标准，落后约 ${gap} 个阶段（现：${achievedName?.name["zh-CN"] ?? "未达成"}）。`,
      "zh-TW": `該域略低於標準，落後約 ${gap} 個階段（現：${achievedName?.name["zh-TW"] ?? "未達成"}）。`,
      en: `Slightly below standard (~${gap} stage gap; now: ${achievedName?.name.en ?? "none"}).`,
    };
  }
  if (grade === "D") {
    return {
      "zh-CN": `该域接近迟缓边界，建议加强该域训练并持续观察。`,
      "zh-TW": `該域接近遲緩邊界，建議加強該域訓練並持續觀察。`,
      en: `Near delayed boundary — intensify domain practice and monitor closely.`,
    };
  }
  return {
    "zh-CN": `该域显著落后于同龄期望，建议尽快寻求专业儿童发展评估。`,
    "zh-TW": `該域顯著落後於同齡期望，建議盡快尋求專業兒童發展評估。`,
    en: `Significantly below age expectation — seek professional developmental assessment.`,
  };
}

export function ageInMonths(birthDate: string, onDate = new Date()): number {
  const birth = new Date(birthDate + "T00:00:00");
  const years = onDate.getFullYear() - birth.getFullYear();
  const months = onDate.getMonth() - birth.getMonth();
  const days = onDate.getDate() - birth.getDate();
  let total = years * 12 + months + days / 30;
  if (total < 0) total = 0;
  return Math.round(total * 10) / 10;
}

export function gradeAssessment(snapshot: AssessmentSnapshot): AssessmentReport {
  const { ageMonths, achievements } = snapshot;
  const { stage: expectedStage, band } = expectedStageForAge(ageMonths);

  const domains: DomainGradeResult[] = DOMAINS.map((domain: Domain) => {
    const achieved = achievements[domain];
    const gap = expectedStage - (achieved || 0);
    const grade = gradeFromGap(achieved, expectedStage, band);
    return {
      domain,
      grade,
      expectedStage,
      achievedStage: achieved,
      stageGap: gap,
      expectedLabel: band,
      explanation: explanationFor(grade, achieved, expectedStage, gap),
    };
  });

  const avg =
    domains.reduce((sum, d) => sum + GRADE_SCORE[d.grade], 0) / domains.length;
  const overall = scoreToGrade(avg);

  const tipStageId = Math.max(
    1,
    Math.min(
      7,
      Math.round(
        domains.reduce((s, d) => s + (d.achievedStage || 1), 0) / domains.length
      )
    )
  ) as StageId;

  const tipStage = STAGES.find((s) => s.id === tipStageId)!;
  const weak = domains
    .filter((d) => GRADE_SCORE[d.grade] <= 2)
    .map((d) =>
      STAGES.find((s) => s.id === Math.max(1, (d.achievedStage || 1) as number))
    )
    .filter(Boolean);

  const tips: LocalizedText[] = [tipStage.tips];
  for (const s of weak.slice(0, 2)) {
    if (s && s.id !== tipStage.id) tips.push(s.tips);
  }

  return { overall, domains, tips };
}
