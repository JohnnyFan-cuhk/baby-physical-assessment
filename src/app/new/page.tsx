"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { useI18n } from "@/i18n/provider";
import { newId, saveBaby } from "@/lib/storage";
import { resolveTemplate } from "@/lib/template";
import type {
  BabyProfile,
  CityTier,
  EducationLevel,
} from "@/types/baby";

export default function NewBabyPage() {
  const { m } = useI18n();
  const router = useRouter();
  const [name, setName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [sex, setSex] = useState<BabyProfile["sex"]>("unspecified");
  const [cityTier, setCityTier] = useState<CityTier>(2);
  const [education, setEducation] = useState<EducationLevel>("college");
  const [notes, setNotes] = useState("");

  const templateLevel = useMemo(
    () => resolveTemplate(cityTier, education),
    [cityTier, education]
  );

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !birthDate) return;
    const now = new Date().toISOString();
    const baby: BabyProfile = {
      id: newId("baby"),
      name: name.trim(),
      birthDate,
      sex,
      cityTier,
      educationLevel: education,
      templateLevel,
      notes: notes.trim() || undefined,
      createdAt: now,
      updatedAt: now,
    };
    saveBaby(baby);
    router.push(`/baby/${baby.id}`);
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader compact />
      <main className="shell flex-1 pb-12 max-w-xl">
        <h1 className="font-display text-3xl mb-6 fade-up">{m.createBaby}</h1>
        <form onSubmit={onSubmit} className="panel space-y-4 fade-up">
          <div className="field">
            <label htmlFor="name">{m.form.name}</label>
            <input
              id="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="birth">{m.form.birthDate}</label>
            <input
              id="birth"
              type="date"
              required
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="sex">{m.form.sex}</label>
            <select
              id="sex"
              value={sex}
              onChange={(e) => setSex(e.target.value as BabyProfile["sex"])}
            >
              <option value="female">{m.form.female}</option>
              <option value="male">{m.form.male}</option>
              <option value="unspecified">{m.form.unspecified}</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="city">{m.form.cityTier}</label>
            <select
              id="city"
              value={cityTier}
              onChange={(e) => setCityTier(Number(e.target.value) as CityTier)}
            >
              {([1, 2, 3, 4, 5] as CityTier[]).map((t) => (
                <option key={t} value={t}>
                  {m.form.cityTiers[t]}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="edu">{m.form.education}</label>
            <select
              id="edu"
              value={education}
              onChange={(e) => setEducation(e.target.value as EducationLevel)}
            >
              {(
                ["primary", "secondary", "college", "graduate"] as EducationLevel[]
              ).map((ed) => (
                <option key={ed} value={ed}>
                  {m.form.educationLevels[ed]}
                </option>
              ))}
            </select>
          </div>
          <div className="rounded-xl bg-[rgba(31,111,91,0.08)] px-4 py-3 text-sm">
            <div className="font-semibold text-[var(--teal)]">
              {m.template.label}: {m.template[templateLevel]}
            </div>
            <p className="text-[var(--ink-muted)] mt-1">
              {m.template[`${templateLevel}Desc` as "liteDesc"]}
            </p>
          </div>
          <div className="field">
            <label htmlFor="notes">{m.form.notes}</label>
            <textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="btn btn-primary flex-1">
              {m.form.save}
            </button>
            <Link href="/" className="btn btn-ghost">
              {m.form.cancel}
            </Link>
          </div>
        </form>
      </main>
      <SiteFooter />
    </div>
  );
}
