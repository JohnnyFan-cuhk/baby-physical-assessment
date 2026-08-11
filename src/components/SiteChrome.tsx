"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/provider";
import type { Locale } from "@/types/baby";

export function SiteHeader({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, m } = useI18n();
  const locales: Locale[] = ["zh-CN", "zh-TW", "en"];

  return (
    <header className="shell py-5 flex items-center justify-between gap-4">
      <Link href="/" className="group">
        <div
          className={`font-display tracking-tight text-[var(--teal)] ${
            compact ? "text-lg" : "text-xl sm:text-2xl"
          }`}
        >
          {m.brand}
        </div>
        {!compact && (
          <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-0.5 group-hover:text-[var(--ink)] transition-colors">
            {m.tagline}
          </p>
        )}
      </Link>
      <div className="flex items-center gap-2" role="group" aria-label={m.language}>
        {locales.map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => setLocale(l)}
            className={`px-2.5 py-1.5 rounded-full text-xs sm:text-sm border transition-colors ${
              locale === l
                ? "bg-[var(--teal)] text-white border-transparent"
                : "border-[var(--line)] text-[var(--ink-muted)] hover:bg-white/50"
            }`}
          >
            {m.locales[l]}
          </button>
        ))}
      </div>
    </header>
  );
}

export function SiteFooter() {
  const { m } = useI18n();
  return (
    <footer className="shell py-10 text-center text-sm text-[var(--ink-muted)]">
      <p>{m.footer}</p>
    </footer>
  );
}
