"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { useI18n } from "@/i18n/provider";
import { ageInMonths } from "@/lib/grading";
import { deleteBaby, listBabies } from "@/lib/storage";
import type { BabyProfile } from "@/types/baby";

export default function HomePage() {
  const { m, locale } = useI18n();
  const [babies, setBabies] = useState<BabyProfile[]>([]);

  useEffect(() => {
    setBabies(listBabies());
  }, []);

  function handleDelete(id: string) {
    if (!confirm(locale === "en" ? "Delete this profile?" : "确定删除该档案？")) return;
    deleteBaby(id);
    setBabies(listBabies());
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="shell flex-1 pb-12">
        <section className="fade-up relative overflow-hidden rounded-[2rem] border border-[var(--line)] px-6 py-14 sm:px-12 sm:py-20 mb-10"
          style={{
            background:
              "linear-gradient(135deg, rgba(31,111,91,0.12) 0%, rgba(255,252,247,0.9) 40%, rgba(196,92,62,0.08) 100%)",
          }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231f6f5b' fill-opacity='0.08'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
            }}
          />
          <div className="relative max-w-2xl">
            <h1 className="font-display text-4xl sm:text-6xl text-[var(--teal)] leading-[1.05] mb-4">
              {m.brand}
            </h1>
            <p className="text-lg sm:text-xl text-[var(--ink)] mb-3">{m.tagline}</p>
            <p className="text-[var(--ink-muted)] mb-8 max-w-xl">{m.subtitle}</p>
            <Link href="/new" className="btn btn-primary">
              {m.createBaby}
            </Link>
          </div>
        </section>

        <section className="fade-up" style={{ animationDelay: "0.12s" }}>
          <h2 className="font-display text-2xl mb-4">{m.myBabies}</h2>
          {babies.length === 0 ? (
            <p className="panel text-[var(--ink-muted)]">{m.noBabies}</p>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2">
              {babies.map((b) => {
                const months = ageInMonths(b.birthDate).toFixed(1);
                return (
                  <li key={b.id} className="panel flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl">{b.name}</h3>
                        <p className="text-sm text-[var(--ink-muted)]">
                          {m.baby.age}: {months} {m.baby.months} ·{" "}
                          {m.template[b.templateLevel]}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-auto">
                      <Link href={`/baby/${b.id}`} className="btn btn-primary flex-1">
                        {m.open}
                      </Link>
                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => handleDelete(b.id)}
                      >
                        {m.delete}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="panel mt-10 fade-up" style={{ animationDelay: "0.2s" }}>
          <h2 className="font-display text-lg mb-2">{m.sources.title}</h2>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed mb-4">{m.sources.body}</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/iahp-overview.png"
            alt="IAHP developmental overview chart"
            className="w-full rounded-xl border border-[var(--line)]"
          />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
