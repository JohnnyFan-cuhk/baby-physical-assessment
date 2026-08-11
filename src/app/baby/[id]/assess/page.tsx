"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import {
  DOMAIN_LABELS,
  DOMAINS,
  STAGES,
} from "@/data/developmental-standards";
import { useI18n } from "@/i18n/provider";
import { ageInMonths } from "@/lib/grading";
import {
  getBaby,
  getLatestAssessment,
  newId,
  saveAssessment,
} from "@/lib/storage";
import { templateConfig } from "@/lib/template";
import type {
  BabyProfile,
  Domain,
  DomainAchievements,
  StageId,
} from "@/types/baby";

export default function AssessPage() {
  const { id } = useParams<{ id: string }>();
  const { m, locale } = useI18n();
  const router = useRouter();
  const [baby, setBaby] = useState<BabyProfile | null>(null);
  const [step, setStep] = useState(0);
  const [achievements, setAchievements] = useState<DomainAchievements>({
    vision: 0,
    hearing: 0,
    tactile: 0,
    mobility: 0,
    language: 0,
    manual: 0,
  });
  const [notes, setNotes] = useState<Partial<Record<Domain, string>>>({});
  const [physio, setPhysio] = useState({
    sleepHours: "",
    feedingsPerDay: "",
    outdoorMinutes: "",
    weeklyWeightKg: "",
    weeklyHeightCm: "",
  });

  useEffect(() => {
    const b = getBaby(id);
    setBaby(b ?? null);
    const latest = getLatestAssessment(id);
    if (latest) {
      setAchievements(latest.achievements);
      if (latest.notes) setNotes(latest.notes);
    }
  }, [id]);

  const cfg = useMemo(
    () => (baby ? templateConfig(baby.templateLevel) : null),
    [baby]
  );

  const chunks = useMemo(() => {
    if (!cfg) return [] as Domain[][];
    const size = cfg.domainsPerStep;
    const out: Domain[][] = [];
    for (let i = 0; i < DOMAINS.length; i += size) {
      out.push(DOMAINS.slice(i, i + size));
    }
    return out;
  }, [cfg]);

  if (!baby || !cfg) {
    return (
      <div className="min-h-screen">
        <SiteHeader compact />
        <main className="shell py-12">
          <p className="panel">{m.noBabies}</p>
        </main>
      </div>
    );
  }

  const current = chunks[step] ?? [];
  const isLast = step >= chunks.length - 1;

  function setDomain(domain: Domain, value: StageId | 0) {
    setAchievements((prev) => ({ ...prev, [domain]: value }));
  }

  function save() {
    const snapshot = {
      id: newId("assess"),
      babyId: id,
      assessedAt: new Date().toISOString(),
      ageMonths: ageInMonths(baby!.birthDate),
      achievements,
      notes: cfg!.showOpenNotes ? notes : undefined,
      physiological: cfg!.showPhysiological
        ? {
            sleepHours: physio.sleepHours ? Number(physio.sleepHours) : undefined,
            feedingsPerDay: physio.feedingsPerDay
              ? Number(physio.feedingsPerDay)
              : undefined,
            outdoorMinutes: physio.outdoorMinutes
              ? Number(physio.outdoorMinutes)
              : undefined,
            weeklyWeightKg: physio.weeklyWeightKg
              ? Number(physio.weeklyWeightKg)
              : undefined,
            weeklyHeightCm: physio.weeklyHeightCm
              ? Number(physio.weeklyHeightCm)
              : undefined,
          }
        : undefined,
      source: "manual" as const,
    };
    saveAssessment(snapshot);
    router.push(`/baby/${id}/report`);
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader compact />
      <main className="shell flex-1 pb-12">
        <Link
          href={`/baby/${id}`}
          className="text-sm text-[var(--teal)] hover:underline"
        >
          ← {baby.name}
        </Link>
        <h1 className="font-display text-3xl mt-3 mb-2">{m.assess.title}</h1>
        <p className="text-[var(--ink-muted)] mb-6 max-w-2xl">
          {m.assess.instruction} · {m.template[baby.templateLevel]}
        </p>

        <div className="flex gap-1 mb-6">
          {chunks.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full ${
                i <= step ? "bg-[var(--teal)]" : "bg-[var(--line)]"
              }`}
            />
          ))}
        </div>

        <div className="space-y-5">
          {current.map((domain) => (
            <div key={domain} className="panel fade-up">
              <h2 className="font-display text-xl mb-3">
                {DOMAIN_LABELS[domain][locale]}
              </h2>
              <div className="field">
                <label>{m.assess.highestStage}</label>
                <select
                  value={achievements[domain]}
                  onChange={(e) =>
                    setDomain(domain, Number(e.target.value) as StageId | 0)
                  }
                >
                  <option value={0}>{m.assess.none}</option>
                  {STAGES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name[locale]} · {s.domains[domain][locale]}
                    </option>
                  ))}
                </select>
              </div>
              {cfg.showStageTipsInline && achievements[domain] > 0 && (
                <p className="mt-3 text-sm text-[var(--ink-muted)] leading-relaxed">
                  {STAGES.find((s) => s.id === achievements[domain])?.tips[locale]}
                </p>
              )}
              {cfg.showOpenNotes && (
                <div className="field mt-3">
                  <label>{m.assess.domainNotes}</label>
                  <textarea
                    value={notes[domain] || ""}
                    onChange={(e) =>
                      setNotes((prev) => ({ ...prev, [domain]: e.target.value }))
                    }
                    required={cfg.requireNotes}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {isLast && cfg.showPhysiological && (
          <div className="panel mt-5 space-y-3">
            <h2 className="font-display text-lg">{m.assess.physiological}</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {(
                [
                  ["sleepHours", m.assess.sleepHours],
                  ["feedingsPerDay", m.assess.feedings],
                  ["outdoorMinutes", m.assess.outdoor],
                  ["weeklyWeightKg", m.assess.weight],
                  ["weeklyHeightCm", m.assess.height],
                ] as const
              ).map(([key, label]) => (
                <div className="field" key={key}>
                  <label>{label}</label>
                  <input
                    type="number"
                    step="any"
                    value={physio[key]}
                    onChange={(e) =>
                      setPhysio((p) => ({ ...p, [key]: e.target.value }))
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-3 mt-8">
          {step > 0 && (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setStep((s) => s - 1)}
            >
              {m.assess.prev}
            </button>
          )}
          {!isLast ? (
            <button
              type="button"
              className="btn btn-primary flex-1"
              onClick={() => setStep((s) => s + 1)}
            >
              {m.assess.next}
            </button>
          ) : (
            <button type="button" className="btn btn-primary flex-1" onClick={save}>
              {m.assess.save}
            </button>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
