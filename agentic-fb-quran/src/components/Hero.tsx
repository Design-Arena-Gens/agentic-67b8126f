"use client";

import { useEffect, useMemo, useState } from "react";
import {
  SURAH_PROGRESS_STORAGE_KEY,
  SURAH_PROGRESS_UPDATED_EVENT,
} from "@/lib/constants";
import { surahs } from "@/lib/surahs";

const sampleReflections = [
  "Sabr aur tawakkul ka paighaam har qari ko dil say mehsoos hota hai.",
  "Yeh soorah Allah ki rehmat aur hidayat ko yaad dilati hai.",
  "Is paighaam ke zariye rozana zindagi me sakoon aur yaqeen paida hota hai.",
];

type StoredProgress = Record<
  number,
  {
    posted: boolean;
  }
>;

const readNextSurahIndex = (): number | null => {
  const cached = window.localStorage.getItem(SURAH_PROGRESS_STORAGE_KEY);
  if (!cached) {
    return surahs[0]?.index ?? null;
  }

  try {
    const parsed = JSON.parse(cached) as StoredProgress;
    const nextPending =
      surahs.find((surah) => !parsed?.[surah.index]?.posted) ?? null;
    return nextPending?.index ?? null;
  } catch (error) {
    console.error("Failed to parse surah progress in hero", error);
    return surahs[0]?.index ?? null;
  }
};

export function Hero() {
  const [reflectionIndex, setReflectionIndex] = useState(0);
  const [nextSurahIndex, setNextSurahIndex] = useState<number | null>(null);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setReflectionIndex(
        (previous) => (previous + 1) % sampleReflections.length,
      );
    }, 4200);

    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const syncSurah = () => setNextSurahIndex(readNextSurahIndex());
    syncSurah();

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== SURAH_PROGRESS_STORAGE_KEY) return;
      syncSurah();
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener(SURAH_PROGRESS_UPDATED_EVENT, syncSurah);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(SURAH_PROGRESS_UPDATED_EVENT, syncSurah);
    };
  }, []);

  const nextSurah = useMemo(() => {
    if (nextSurahIndex == null) return null;
    return surahs.find((surah) => surah.index === nextSurahIndex) ?? null;
  }, [nextSurahIndex]);

  return (
    <section className="relative overflow-hidden rounded-3xl border border-transparent bg-[radial-gradient(circle_at_top,_#e0f4ec,_#ffffff)] p-10 text-slate-900 shadow-lg dark:bg-[radial-gradient(circle_at_top,_#0f1c18,_#02060a)] dark:text-slate-50">
      <div className="absolute inset-0 -z-10 bg-[url('https://images.unsplash.com/photo-1528804081785-7b347c642c75?auto=format&fit=crop&w=1300&q=80')] opacity-10 mix-blend-overlay dark:opacity-20" />
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.5em] text-emerald-700 dark:text-emerald-300">
            Facebook · Daily Qur&apos;an Agent
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
            Seamless Qur&apos;an Posting, One Surah Every Sunrise.
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-700 dark:text-slate-300">
            Deploy this master prompt with your favourite AI agent or automation
            stack. It ensures the entire Qur&apos;an is shared respectfully,
            sequentially, and without repetition—all the way to Surah An-Naas.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium text-emerald-700 dark:text-emerald-300">
            <span className="rounded-full bg-white/80 px-4 py-2 shadow-sm dark:bg-slate-900/60">
              Qur&apos;an-first curation
            </span>
            <span className="rounded-full bg-white/80 px-4 py-2 shadow-sm dark:bg-slate-900/60">
              Roman Urdu reflections
            </span>
            <span className="rounded-full bg-white/80 px-4 py-2 shadow-sm dark:bg-slate-900/60">
              Automation-ready
            </span>
          </div>
        </div>
        <div className="flex w-full max-w-sm flex-col gap-4 rounded-2xl bg-white/80 p-6 text-sm shadow-xl backdrop-blur-sm dark:bg-slate-950/70 lg:w-80">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-300">
              Daily Reminder
            </p>
            <p className="mt-2 text-base leading-6 text-slate-700 dark:text-slate-200">
              {sampleReflections[reflectionIndex]}
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/70 p-4 text-slate-700 shadow-inner dark:border-emerald-400/30 dark:bg-emerald-600/10 dark:text-slate-200">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-200">
              Today&apos;s Focus
            </p>
            <p className="mt-2 text-lg font-semibold">
              {nextSurah
                ? `Surah ${nextSurah.title} (${nextSurah.titleAr})`
                : "All Surahs Posted · Alhamdulillah!"}
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              The tracker below keeps the official order and saves progress in
              this browser.
            </p>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Tip: Sync the tracker with your automation memory store so the agent
            always knows the next Surah in line.
          </p>
        </div>
      </div>
    </section>
  );
}
