"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { useI18n } from "@/i18n/provider";
import { parseAssessmentCsv } from "@/lib/csv-import";
import { getBaby, saveAssessment } from "@/lib/storage";
import type { BabyProfile } from "@/types/baby";

export default function ImportPage() {
  const { id } = useParams<{ id: string }>();
  const { m } = useI18n();
  const router = useRouter();
  const [baby, setBaby] = useState<BabyProfile | null>(null);
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    setBaby(getBaby(id) ?? null);
  }, [id]);

  async function onFile(file: File | null) {
    if (!file || !baby) return;
    try {
      const text = await file.text();
      const snapshot = parseAssessmentCsv(text, baby.id, baby.birthDate);
      saveAssessment(snapshot);
      setStatus("ok");
      setMessage(m.import.success);
      setTimeout(() => router.push(`/baby/${id}/report`), 600);
    } catch {
      setStatus("err");
      setMessage(m.import.error);
    }
  }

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

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader compact />
      <main className="shell flex-1 pb-12 max-w-xl">
        <Link
          href={`/baby/${id}`}
          className="text-sm text-[var(--teal)] hover:underline"
        >
          ← {baby.name}
        </Link>
        <h1 className="font-display text-3xl mt-3 mb-2">{m.import.title}</h1>
        <p className="text-[var(--ink-muted)] mb-6">{m.import.hint}</p>

        <div className="panel fade-up space-y-4">
          <label className="btn btn-primary cursor-pointer inline-flex">
            {m.import.button}
            <input
              type="file"
              accept=".csv,text/csv"
              className="hidden"
              onChange={(e) => onFile(e.target.files?.[0] ?? null)}
            />
          </label>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
            {m.import.sample}
          </p>
          {status !== "idle" && (
            <p
              className={`text-sm font-medium ${
                status === "ok" ? "text-[var(--teal)]" : "text-[var(--grade-e)]"
              }`}
            >
              {message}
            </p>
          )}
        </div>

        <div className="panel mt-6 text-sm text-[var(--ink-muted)]">
          <p className="font-semibold text-[var(--ink)] mb-2">Sample CSV</p>
          <pre className="overflow-x-auto whitespace-pre-wrap text-xs leading-relaxed">
{`stage,vision,hearing,tactile,mobility,language,manual
3,3,3,2,3,2,3`}
          </pre>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
