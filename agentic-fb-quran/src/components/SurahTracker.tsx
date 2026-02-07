"use client";

import { startTransition, useEffect, useMemo, useState } from "react";
import {
  SURAH_PROGRESS_STORAGE_KEY,
  SURAH_PROGRESS_UPDATED_EVENT,
} from "@/lib/constants";
import { SurahMeta, surahs } from "@/lib/surahs";

type SurahProgress = {
  posted: boolean;
  scheduledTime?: string;
  notes?: string;
};

type ProgressState = Record<number, SurahProgress>;

const createEmptyProgress = (): ProgressState =>
  Object.fromEntries(
    surahs.map((surah) => [
      surah.index,
      {
        posted: false,
        scheduledTime: "",
        notes: "",
      },
    ])
  );

const formatSurahLabel = (surah: SurahMeta) =>
  `${surah.index.toString().padStart(3, "0")} — ${surah.title}`;

const mapRevelationLabel = (type: string) =>
  type.toLowerCase().includes("mad") ? "Madani" : "Makki";

export function SurahTracker() {
  const [progress, setProgress] = useState<ProgressState | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "posted" | "pending">(
    "pending",
  );
  const [showScheduledColumn, setShowScheduledColumn] = useState(false);

  useEffect(() => {
    const cached = window.localStorage.getItem(SURAH_PROGRESS_STORAGE_KEY);
    if (!cached) {
      const empty = createEmptyProgress();
      startTransition(() => {
        setProgress(empty);
      });
      window.localStorage.setItem(
        SURAH_PROGRESS_STORAGE_KEY,
        JSON.stringify(empty),
      );
      return;
    }

    try {
      const parsed = JSON.parse(cached) as ProgressState;
      const normalized = { ...createEmptyProgress(), ...parsed };
      startTransition(() => {
        setProgress(normalized);
      });
    } catch (error) {
      console.error("Failed to parse stored surah progress", error);
      const empty = createEmptyProgress();
      startTransition(() => {
        setProgress(empty);
      });
      window.localStorage.setItem(
        SURAH_PROGRESS_STORAGE_KEY,
        JSON.stringify(empty),
      );
    }
  }, []);

  useEffect(() => {
    if (!progress) return;
    window.localStorage.setItem(
      SURAH_PROGRESS_STORAGE_KEY,
      JSON.stringify(progress),
    );
    window.dispatchEvent(new Event(SURAH_PROGRESS_UPDATED_EVENT));
  }, [progress]);

  const filteredSurahs = useMemo(() => {
    const term = search.trim().toLowerCase();
    return surahs.filter((surah) => {
      if (!progress) return false;
      const state = progress[surah.index];

      if (statusFilter === "posted" && !state?.posted) return false;
      if (statusFilter === "pending" && state?.posted) return false;

      if (!term) return true;

      return (
        surah.title.toLowerCase().includes(term) ||
        surah.titleAr.includes(term) ||
        surah.index.toString().padStart(3, "0").includes(term)
      );
    });
  }, [progress, search, statusFilter]);

  const postedCount = useMemo(() => {
    if (!progress) return 0;
    return Object.values(progress).filter((item) => item.posted).length;
  }, [progress]);

  const nextPending = useMemo(() => {
    if (!progress) return null;
    return surahs.find((surah) => !progress[surah.index]?.posted) ?? null;
  }, [progress]);

  if (!progress) {
    return (
      <section className="rounded-3xl border border-slate-200 bg-white/80 p-8 text-slate-600 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/70">
        Loading tracker…
      </section>
    );
  }

  const handleProgressUpdate = (
    surahIndex: number,
    updater: (state: SurahProgress) => SurahProgress,
  ) => {
    setProgress((prev) => {
      if (!prev) return prev;
      const current = prev[surahIndex];
      return {
        ...prev,
        [surahIndex]: updater(current),
      };
    });
  };

  const handleReset = () => {
    const fresh = createEmptyProgress();
    setProgress(fresh);
    window.localStorage.setItem(
      SURAH_PROGRESS_STORAGE_KEY,
      JSON.stringify(fresh),
    );
    window.dispatchEvent(new Event(SURAH_PROGRESS_UPDATED_EVENT));
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/70">
      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              Posting Roadmap
            </p>
            <h2 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">
              Qur&apos;an Surah Tracker
            </h2>
          </div>
          <button
            onClick={handleReset}
            className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-emerald-300 hover:text-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 dark:border-slate-700 dark:text-slate-300"
          >
            Reset Progress
          </button>
        </div>
        <p className="max-w-3xl text-base leading-6 text-slate-600 dark:text-slate-300">
          Track which Surahs have already been posted, plan the next upload, and
          store gentle reminder notes for Roman Urdu summaries or reflections.
          All data lives in your browser only.
        </p>
        <div className="flex flex-wrap gap-3 text-sm text-slate-600 dark:text-slate-300">
          <span className="rounded-full bg-emerald-50 px-4 py-1 font-medium text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300">
            Posted: {postedCount} / 114
          </span>
          {nextPending ? (
            <span className="rounded-full bg-slate-100 px-4 py-1 font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              Next Surah: {formatSurahLabel(nextPending)} ({nextPending.titleAr})
            </span>
          ) : (
            <span className="rounded-full bg-amber-100 px-4 py-1 font-medium text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
              All Surahs posted – Alhamdulillah!
            </span>
          )}
        </div>
      </header>

      <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/60 lg:flex-row">
        <label className="flex grow items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-sm dark:bg-slate-900">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Search
          </span>
          <input
            className="w-full border-none bg-transparent text-sm text-slate-700 focus:outline-none dark:text-slate-200"
            placeholder="Al-Fatiha, 001, الفاتحة…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setStatusFilter("pending")}
            className={`rounded-full px-4 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
              statusFilter === "pending"
                ? "bg-emerald-500 text-white"
                : "bg-white text-slate-600 shadow-sm dark:bg-slate-900 dark:text-slate-300"
            }`}
          >
            Pending
          </button>
          <button
            onClick={() => setStatusFilter("posted")}
            className={`rounded-full px-4 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
              statusFilter === "posted"
                ? "bg-emerald-500 text-white"
                : "bg-white text-slate-600 shadow-sm dark:bg-slate-900 dark:text-slate-300"
            }`}
          >
            Posted
          </button>
          <button
            onClick={() => setStatusFilter("all")}
            className={`rounded-full px-4 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
              statusFilter === "all"
                ? "bg-emerald-500 text-white"
                : "bg-white text-slate-600 shadow-sm dark:bg-slate-900 dark:text-slate-300"
            }`}
          >
            All
          </button>
        </div>
        <label className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
          <input
            type="checkbox"
            checked={showScheduledColumn}
            onChange={(event) => setShowScheduledColumn(event.target.checked)}
            className="h-4 w-4 accent-emerald-500"
          />
          Show scheduled time
        </label>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
          <thead className="bg-slate-50 dark:bg-slate-900/80">
            <tr className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
              <th className="px-4 py-3 font-semibold">Surah</th>
              <th className="px-4 py-3 font-semibold">Arabic</th>
              <th className="px-4 py-3 font-semibold">Ayahs</th>
              <th className="px-4 py-3 font-semibold">Type</th>
              {showScheduledColumn && (
                <th className="px-4 py-3 font-semibold">Daily Slot</th>
              )}
              <th className="px-4 py-3 font-semibold">Roman Urdu Notes</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredSurahs.map((surah) => {
              const state = progress[surah.index];
              return (
                <tr key={surah.index} className="align-top">
                  <td className="px-4 py-3 text-slate-900 dark:text-slate-50">
                    <div className="font-semibold">
                      {formatSurahLabel(surah)}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Revelation: {surah.revelationPlace} (
                      {surah.revelationType})
                    </div>
                  </td>
                  <td className="px-4 py-3 text-lg text-slate-900 dark:text-slate-100">
                    {surah.titleAr}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {surah.ayahCount}
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {mapRevelationLabel(surah.revelationType)}
                    </span>
                  </td>
                  {showScheduledColumn && (
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                      <input
                        type="time"
                        value={state.scheduledTime ?? ""}
                        onChange={(event) =>
                          handleProgressUpdate(surah.index, (current) => ({
                            ...current,
                            scheduledTime: event.target.value,
                          }))
                        }
                        className="w-28 rounded-lg border border-slate-200 bg-white px-2 py-1 text-sm text-slate-700 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                      />
                    </td>
                  )}
                  <td className="px-4 py-3">
                    <textarea
                      value={state.notes ?? ""}
                      placeholder="Roman Urdu summary or reflection ideas…"
                      onChange={(event) =>
                        handleProgressUpdate(surah.index, (current) => ({
                          ...current,
                          notes: event.target.value,
                        }))
                      }
                      className="h-20 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-inner focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                      <input
                        type="checkbox"
                        checked={state.posted}
                        onChange={(event) =>
                          handleProgressUpdate(surah.index, (current) => ({
                            ...current,
                            posted: event.target.checked,
                          }))
                        }
                        className="h-4 w-4 accent-emerald-500"
                      />
                      {state.posted ? "Shared" : "Pending"}
                    </label>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filteredSurahs.length === 0 && (
          <p className="px-4 py-6 text-center text-sm text-slate-500 dark:text-slate-400">
            No Surahs match your filters. Clear the search field or adjust the
            status filter.
          </p>
        )}
      </div>
    </section>
  );
}
