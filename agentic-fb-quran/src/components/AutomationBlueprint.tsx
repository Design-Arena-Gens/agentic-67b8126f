const integrations = [
  {
    name: "Content Assembly",
    tools: "ChatGPT Action / Custom Script",
    steps: [
      "Fetch the next pending Surah metadata from tracker storage.",
      "Gather full Arabic text via an authenticated Qur'an source (e.g., quran.com API or in-house database).",
      "Generate Roman Urdu translation: line-by-line for short Surahs, thematic summary for long Surahs.",
      "Compose the reflection + dua, following tone guidelines.",
      "Return a Facebook-ready caption payload.",
    ],
  },
  {
    name: "Scheduling",
    tools: "Meta Graph API / Make.com / Zapier",
    steps: [
      "Receive caption payload.",
      "Attach an Islamic calligraphy image (optional) generated earlier the same week.",
      "Set the publish time using the selected slot or custom override.",
      "Queue the post to Facebook Page / Instagram if mirrored.",
    ],
  },
  {
    name: "Post-Publish Memory",
    tools: "Airtable / Supabase / Notion API",
    steps: [
      "Mark Surah as posted with timestamp + URL.",
      "Log performance metrics after 24h (reach, saves, shares).",
      "Store insights for future reflection drafts.",
    ],
  },
];

export function AutomationBlueprint() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/70">
      <header>
        <p className="text-sm uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
          Automation Blueprint
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-slate-50">
          End-to-End Agent Workflow
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-6 text-slate-600 dark:text-slate-300">
          Plug these swimlanes into Make, Zapier, AutoGPT, or your Node.js
          orchestrator. The structure keeps the agent fully autonomous while
          guaranteeing respectful, repeatable output.
        </p>
      </header>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {integrations.map((integration) => (
          <article
            key={integration.name}
            className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-inner dark:border-slate-800 dark:bg-slate-900/60"
          >
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
              {integration.name}
            </h3>
            <p className="mt-1 text-sm font-medium uppercase tracking-wide text-emerald-600 dark:text-emerald-300">
              {integration.tools}
            </p>
            <ol className="mt-4 space-y-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {integration.steps.map((step, index) => (
                <li key={step}>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-300">
                    {index + 1}.
                  </span>{" "}
                  {step}
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </section>
  );
}
