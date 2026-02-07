"use client";

import { useEffect, useState } from "react";
import { SCHEDULE_SLOT_STORAGE_KEY } from "@/lib/constants";

const defaultSlots = [
  {
    label: "Post-Fajr (Recommended)",
    description:
      "Schedule the Surah upload 15 minutes after local sunrise for a serene morning reminder.",
    sampleTime: "05:45",
  },
  {
    label: "Post-Maghrib",
    description:
      "Share the daily Surah right after Maghrib when audiences are winding down for the evening.",
    sampleTime: "18:30",
  },
  {
    label: "Dual Posting (Optional)",
    description:
      "If engagement data suggests, mirror the post on Instagram or Threads via cross-posting automation.",
    sampleTime: "05:45 & 18:30",
  },
];

const getStoredSchedule = () => {
  if (typeof window === "undefined") {
    return {
      slot: defaultSlots[0],
      customTime: "",
    };
  }

  const cached = window.localStorage.getItem(SCHEDULE_SLOT_STORAGE_KEY);
  if (!cached) {
    return {
      slot: defaultSlots[0],
      customTime: "",
    };
  }

  try {
    const parsed = JSON.parse(cached) as {
      label: string;
      customTime?: string;
    };
    const slot =
      defaultSlots.find((item) => item.label === parsed.label) ??
      defaultSlots[0];

    return {
      slot,
      customTime: parsed.customTime ?? "",
    };
  } catch (error) {
    console.error("Failed to parse saved schedule slot", error);
    return {
      slot: defaultSlots[0],
      customTime: "",
    };
  }
};

export function ScheduleGuidance() {
  const [{ slot, customTime }, setSchedule] = useState(getStoredSchedule);

  const setSelectedSlot = (nextSlot: (typeof defaultSlots)[number]) =>
    setSchedule((current) => ({
      slot: nextSlot,
      customTime: current.customTime,
    }));

  const updateCustomTime = (time: string) =>
    setSchedule((current) => ({
      slot: current.slot,
      customTime: time,
    }));

  useEffect(() => {
    window.localStorage.setItem(
      SCHEDULE_SLOT_STORAGE_KEY,
      JSON.stringify({
        ...slot,
        customTime,
      }),
    );
  }, [slot, customTime]);

  return (
    <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-emerald-50 via-white to-slate-50 p-8 shadow-sm dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900">
      <header className="flex flex-col gap-2">
        <p className="text-sm uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
          Consistency
        </p>
        <h2 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">
          Daily Posting Rhythm
        </h2>
        <p className="max-w-3xl text-base leading-6 text-slate-600 dark:text-slate-300">
          Pick a slot and stick to it. The selected time becomes part of the
          agent’s operational memory and can be mirrored inside Make, Zapier, or
          native Facebook scheduling.
        </p>
      </header>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {defaultSlots.map((option) => (
          <button
            key={option.label}
            onClick={() => setSelectedSlot(option)}
            className={`rounded-2xl border p-5 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
              slot.label === option.label
                ? "border-emerald-400 bg-white shadow-lg dark:border-emerald-400/70 dark:bg-slate-950"
                : "border-slate-200 bg-white/70 hover:border-emerald-200 dark:border-slate-800 dark:bg-slate-950/50 dark:hover:border-emerald-300/40"
            }`}
          >
            <span className="text-xs font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-300">
              {option.label}
            </span>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {option.description}
            </p>
            <p className="mt-4 text-sm font-semibold text-slate-900 dark:text-slate-50">
              Example: {option.sampleTime}
            </p>
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-dashed border-emerald-300 bg-white/60 p-5 dark:border-emerald-400/60 dark:bg-slate-950/50">
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-300">
          Custom Time
        </p>
        <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-center">
          <input
            type="time"
            value={customTime}
            onChange={(event) => updateCustomTime(event.target.value)}
            className="w-36 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          />
          <p className="text-sm text-slate-600 dark:text-slate-300">
            The agent will prioritise this specific time if provided. Leave
            blank to stick with{" "}
            <span className="font-semibold text-emerald-600 dark:text-emerald-300">
              {slot.label}
            </span>{" "}
            guidance.
          </p>
        </div>
      </div>
    </section>
  );
}
