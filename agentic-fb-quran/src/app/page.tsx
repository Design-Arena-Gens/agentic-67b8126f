import { AutomationBlueprint } from "@/components/AutomationBlueprint";
import { Hero } from "@/components/Hero";
import { MasterPrompt } from "@/components/MasterPrompt";
import { ScheduleGuidance } from "@/components/ScheduleGuidance";
import { SurahTracker } from "@/components/SurahTracker";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-100/60 pb-16 pt-10 dark:bg-slate-950">
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-6 sm:px-10">
        <Hero />
        <MasterPrompt />
        <ScheduleGuidance />
        <SurahTracker />
        <AutomationBlueprint />
        <footer className="border-t border-slate-200 pt-6 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>
              Built for respectful, daily Qur&apos;an sharing on Facebook. Keep
              the automation gentle and authentic.
            </p>
            <p>
              Suggested tools: Make.com, Zapier, OpenAI Assistants, Meta Graph
              API.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
