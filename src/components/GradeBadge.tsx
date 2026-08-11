import type { Grade } from "@/types/baby";
import { GRADE_SCORE } from "@/lib/grading";

export function GradeBadge({
  grade,
  size = "md",
}: {
  grade: Grade;
  size?: "sm" | "md" | "lg";
}) {
  const dim =
    size === "lg"
      ? "w-16 h-16 text-3xl rounded-2xl"
      : size === "sm"
        ? "w-8 h-8 text-sm rounded-lg"
        : "w-11 h-11 text-xl rounded-xl";
  return (
    <span
      className={`inline-grid place-items-center font-bold text-white grade-${grade} ${dim}`}
      aria-label={`Grade ${grade}`}
    >
      {grade}
    </span>
  );
}

export function DomainBars({
  items,
}: {
  items: { label: string; grade: Grade }[];
}) {
  return (
    <div className="space-y-3">
      {items.map((item) => {
        const pct = (GRADE_SCORE[item.grade] / 5) * 100;
        return (
          <div key={item.label}>
            <div className="flex justify-between text-sm mb-1">
              <span>{item.label}</span>
              <span className="font-semibold">{item.grade}</span>
            </div>
            <div className="bar-track">
              <div
                className={`bar-fill grade-${item.grade}`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
