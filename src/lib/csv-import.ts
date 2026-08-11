import type { Domain, DomainAchievements, StageId } from "@/types/baby";
import { DOMAINS } from "@/data/developmental-standards";
import { ageInMonths } from "@/lib/grading";
import { newId } from "@/lib/storage";
import type { AssessmentSnapshot } from "@/types/baby";

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(cell.trim());
      cell = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cell.trim());
      cell = "";
      if (row.some((c) => c.length)) rows.push(row);
      row = [];
    } else {
      cell += ch;
    }
  }
  row.push(cell.trim());
  if (row.some((c) => c.length)) rows.push(row);
  return rows;
}

const DOMAIN_ALIASES: Record<Domain, string[]> = {
  vision: ["vision", "视觉", "視覺", "視力", "视力"],
  hearing: ["hearing", "听觉", "聽覺", "聽力", "听力"],
  tactile: ["tactile", "touch", "触觉", "觸覺"],
  mobility: ["mobility", "motor", "肢体", "肢體", "肢体动作", "肢體動作"],
  language: ["language", "语言", "語言", "語言能力", "语言能力"],
  manual: ["manual", "hand", "手", "手的灵活度", "手的靈活度"],
};

function matchDomain(header: string): Domain | null {
  const h = header.toLowerCase().replace(/\s/g, "");
  for (const d of DOMAINS) {
    if (DOMAIN_ALIASES[d].some((a) => h.includes(a.toLowerCase()))) return d;
  }
  return null;
}

function parseStageCell(value: string): StageId | 0 {
  const n = parseInt(value.replace(/[^\d]/g, ""), 10);
  if (!n || n < 1) return 0;
  if (n > 7) return 7;
  return n as StageId;
}

function truthyStage(value: string, fallbackStage: StageId): StageId | 0 {
  const v = value.trim().toLowerCase();
  if (!v) return 0;
  const asNum = parseStageCell(v);
  if (asNum) return asNum;
  if (["1", "y", "yes", "true", "是", "有", "达成", "達成", "✓", "√"].includes(v)) {
    return fallbackStage;
  }
  if (["0", "n", "no", "false", "否", "无", "無"].includes(v)) return 0;
  return 0;
}

/**
 * Flexible CSV importer for workshop-style questionnaires.
 * Accepts a header row with domain columns and optional stage column,
 * or a simple flat row of 6 domain stage numbers.
 */
export function parseAssessmentCsv(
  text: string,
  babyId: string,
  birthDate: string
): AssessmentSnapshot {
  const rows = parseCsv(text.replace(/^\uFEFF/, ""));
  if (rows.length === 0) throw new Error("empty");

  const achievements: DomainAchievements = {
    vision: 0,
    hearing: 0,
    tactile: 0,
    mobility: 0,
    language: 0,
    manual: 0,
  };

  const header = rows[0];
  const domainCols: Partial<Record<Domain, number>> = {};
  let stageCol = -1;

  header.forEach((h, i) => {
    const d = matchDomain(h);
    if (d) domainCols[d] = i;
    if (/stage|阶段|階段|階段編號|阶段编号/i.test(h)) stageCol = i;
  });

  const hasDomainHeaders = Object.keys(domainCols).length > 0;

  if (hasDomainHeaders) {
    // Use first data row that looks filled
    for (let r = 1; r < rows.length; r++) {
      const row = rows[r];
      const stageHint =
        stageCol >= 0 ? parseStageCell(row[stageCol] || "") || 1 : 1;
      let any = false;
      for (const d of DOMAINS) {
        const col = domainCols[d];
        if (col === undefined) continue;
        const val = truthyStage(row[col] || "", stageHint as StageId);
        if (val) {
          achievements[d] = Math.max(achievements[d], val) as StageId | 0;
          any = true;
        }
      }
      if (any) break;
    }
  } else {
    // Assume columns are the six domains in order, optionally with a leading stage
    const data = rows.length > 1 ? rows[1] : rows[0];
    let offset = 0;
    if (data.length >= 7 && parseStageCell(data[0])) offset = 1;
    DOMAINS.forEach((d, i) => {
      achievements[d] = parseStageCell(data[i + offset] || "");
    });
  }

  return {
    id: newId("assess"),
    babyId,
    assessedAt: new Date().toISOString(),
    ageMonths: ageInMonths(birthDate),
    achievements,
    source: "csv",
  };
}
