"use client";

import { useState } from "react";
import { masterPrompt } from "@/lib/prompt";

export function MasterPrompt() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(masterPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (error) {
      console.error("Failed to copy master prompt", error);
    }
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/70">
      <div className="flex flex-col gap-4">
        <header>
          <p className="text-sm uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            Master Prompt
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-slate-50">
            Facebook Daily Qur&apos;an Agent
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-6 text-slate-600 dark:text-slate-300">
            Copy this prompt into ChatGPT, AutoGPT, Make, Zapier, or any other
            automation agent. It contains everything required to operate
            autonomously from Surah Al-Fatihah through Surah An-Naas.
          </p>
        </header>

        <div className="relative">
          <button
            onClick={handleCopy}
            className="absolute right-4 top-4 rounded-full bg-emerald-500 px-4 py-2 text-sm font-medium text-white shadow hover:bg-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            {copied ? "Copied!" : "Copy Prompt"}
          </button>
          <pre className="overflow-x-auto whitespace-pre-wrap rounded-2xl bg-slate-950 p-6 text-sm leading-6 text-slate-100 shadow-inner dark:bg-slate-950/90">
            {masterPrompt}
          </pre>
        </div>
      </div>
    </section>
  );
}
