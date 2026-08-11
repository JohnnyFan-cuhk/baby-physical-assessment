import type {
  CityTier,
  EducationLevel,
  TemplateLevel,
} from "@/types/baby";

/**
 * Maps city tier × parent education → participation template depth.
 * Same grading engine for all; template only controls question density.
 */
export function resolveTemplate(
  cityTier: CityTier,
  education: EducationLevel
): TemplateLevel {
  const eduScore =
    education === "graduate"
      ? 4
      : education === "college"
        ? 3
        : education === "secondary"
          ? 2
          : 1;

  const cityScore = 6 - cityTier; // tier 1 → 5, tier 5 → 1
  const combined = cityScore + eduScore;

  if (combined >= 8 || (cityTier === 1 && eduScore >= 3)) return "deep";
  if (combined <= 4 || cityTier >= 4 || eduScore === 1) return "lite";
  return "standard";
}

export function templateConfig(level: TemplateLevel) {
  switch (level) {
    case "lite":
      return {
        showOpenNotes: false,
        showPhysiological: false,
        showStageTipsInline: false,
        domainsPerStep: 6, // all at once, yes/no only
        requireNotes: false,
      };
    case "standard":
      return {
        showOpenNotes: true,
        showPhysiological: false,
        showStageTipsInline: true,
        domainsPerStep: 2,
        requireNotes: false,
      };
    case "deep":
      return {
        showOpenNotes: true,
        showPhysiological: true,
        showStageTipsInline: true,
        domainsPerStep: 1,
        requireNotes: true,
      };
  }
}
