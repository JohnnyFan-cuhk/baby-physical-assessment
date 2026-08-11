"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { GradeBadge } from "@/components/GradeBadge";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import {
  DOMAIN_LABELS,
  STAGES,
} from "@/data/developmental-standards";
import { useI18n } from "@/i18n/provider";
import { gradeAssessment } from "@/lib/grading";
import { getBaby, getLatestAssessment } from "@/lib/storage";
import type { AssessmentSnapshot, BabyProfile } from "@/types/baby";

export default function ReportPage() {
  const { id } = useParams<{ id: string }>();
  const { m, locale } = useI18n();
  const [baby, setBaby] = useState<BabyProfile | null>(null);
  const [latest, setLatest] = useState<AssessmentSnapshot | undefined>();

  useEffect(() => {
    setBaby(getBaby(id) ?? null);
    setLatest(getLatestAssessment(id));
  }, [id]);

  const report = useMemo(
    () => (latest ? gradeAssessment(latest) : null),
    [latest]
  );

  if (!baby) {
    return (
      <div className="min-h-screen">
        <SiteHeader compact />
        <main className="shell py-12">
          <p className="panel">{m.noBabies}</p>
        </main>
      </div>
    );
  }

  if (!report || !latest) {
    return (
      <div className="min-h-screen flex flex-col">
        <SiteHeader compact />
        <main className="shell flex-1 py-12">
          <p className="panel">{m.baby.noAssessment}</p>
          <Link href={`/baby/${id}/assess`} className="btn btn-primary mt-4 inline-flex">
            {m.baby.assess}
          </Link>
        </main>
      </div>
    );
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
        <div className="flex flex-wrap items-end justify-between gap-4 mt-3 mb-8">
          <div>
            <h1 className="font-display text-3xl">{m.report.title}</h1>
            <p className="text-[var(--ink-muted)]">
              {baby.name} · {latest.ageMonths.toFixed(1)} {m.baby.months}
            </p>
          </div>
          <div className="text-center fade-up">
            <div className="text-xs text-[var(--ink-muted)] mb-1">
              {m.report.overall}
            </div>
            <GradeBadge grade={report.overall} size="lg" />
            <p className="text-sm mt-2 font-medium">
              {m.report.grades[report.overall]}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {report.domains.map((d, i) => {
            const expected = STAGES.find((s) => s.id === d.expectedStage);
            const achieved = d.achievedStage
              ? STAGES.find((s) => s.id === d.achievedStage)
              : null;
            return (
              <article
                key={d.domain}
                className="panel fade-up"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="flex items-start gap-4">
                  <GradeBadge grade={d.grade} />
                  <div className="flex-1 min-w-0">
                    <h2 className="font-display text-xl">
                      {DOMAIN_LABELS[d.domain][locale]}
                    </h2>
                    <p className="text-sm text-[var(--ink-muted)] mt-1">
                      {m.report.grades[d.grade]} · {d.explanation[locale]}
                    </p>
                    <dl className="mt-3 grid sm:grid-cols-3 gap-2 text-sm">
                      <div>
                        <dt className="text-[var(--ink-muted)]">
                          {m.report.expected}
                        </dt>
                        <dd className="font-medium">
                          {expected?.name[locale]} ({d.expectedStage})
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[var(--ink-muted)]">
                          {m.report.achieved}
                        </dt>
                        <dd className="font-medium">
                          {achieved ? achieved.name[locale] : m.assess.none}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[var(--ink-muted)]">{m.report.gap}</dt>
                        <dd className="font-medium">{d.stageGap}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <section className="panel mt-8">
          <h2 className="font-display text-xl mb-3">{m.report.tips}</h2>
          <ul className="space-y-3">
            {report.tips.map((tip, i) => (
              <li
                key={i}
                className="text-[var(--ink)] leading-relaxed border-l-4 border-[var(--teal)] pl-3"
              >
                {tip[locale]}
              </li>
            ))}
          </ul>
        </section>

        <p className="text-sm text-[var(--ink-muted)] mt-8 text-center max-w-2xl mx-auto">
          {m.report.disclaimer}
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
