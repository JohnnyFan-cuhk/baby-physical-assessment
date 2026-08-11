"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { DomainBars, GradeBadge } from "@/components/GradeBadge";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { DOMAIN_LABELS } from "@/data/developmental-standards";
import { useI18n } from "@/i18n/provider";
import { ageInMonths, gradeAssessment } from "@/lib/grading";
import { getBaby, getLatestAssessment } from "@/lib/storage";
import type { AssessmentSnapshot, BabyProfile } from "@/types/baby";

export default function BabyHomePage() {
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
      <div className="min-h-screen flex flex-col">
        <SiteHeader compact />
        <main className="shell flex-1 py-12">
          <p className="panel">{m.noBabies}</p>
          <Link href="/" className="btn btn-ghost mt-4 inline-flex">
            {m.baby.backHome}
          </Link>
        </main>
      </div>
    );
  }

  const months = ageInMonths(baby.birthDate).toFixed(1);

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader compact />
      <main className="shell flex-1 pb-12">
        <div className="mb-6">
          <Link href="/" className="text-sm text-[var(--teal)] hover:underline">
            ← {m.baby.backHome}
          </Link>
        </div>

        <section className="panel fade-up mb-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)] mb-2">
            {m.baby.profile}
          </p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl text-[var(--teal)]">
                {baby.name}
              </h1>
              <p className="text-[var(--ink-muted)] mt-1">
                {m.baby.age}: {months} {m.baby.months} · {m.template.label}:{" "}
                {m.template[baby.templateLevel]} · {m.form.cityTiers[baby.cityTier]}
              </p>
              {baby.notes && (
                <p className="text-sm mt-3 text-[var(--ink)]">{baby.notes}</p>
              )}
            </div>
            {report && (
              <div className="text-center">
                <div className="text-xs text-[var(--ink-muted)] mb-1">
                  {m.baby.overall}
                </div>
                <GradeBadge grade={report.overall} size="lg" />
              </div>
            )}
          </div>
        </section>

        <div className="grid gap-3 sm:grid-cols-3 mb-8 fade-up" style={{ animationDelay: "0.08s" }}>
          <Link href={`/baby/${id}/assess`} className="btn btn-primary">
            {m.baby.assess}
          </Link>
          <Link href={`/baby/${id}/import`} className="btn btn-ghost">
            {m.baby.import}
          </Link>
          <Link
            href={`/baby/${id}/report`}
            className={`btn btn-ghost ${!latest ? "opacity-50 pointer-events-none" : ""}`}
          >
            {m.baby.report}
          </Link>
        </div>

        <section className="panel fade-up" style={{ animationDelay: "0.14s" }}>
          <h2 className="font-display text-xl mb-4">{m.baby.domains}</h2>
          {!report ? (
            <p className="text-[var(--ink-muted)]">{m.baby.noAssessment}</p>
          ) : (
            <DomainBars
              items={report.domains.map((d) => ({
                label: DOMAIN_LABELS[d.domain][locale],
                grade: d.grade,
              }))}
            />
          )}
          {latest && (
            <p className="text-xs text-[var(--ink-muted)] mt-4">
              {m.baby.lastAssessment}:{" "}
              {new Date(latest.assessedAt).toLocaleString(locale)}
            </p>
          )}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
