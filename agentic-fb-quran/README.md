## Facebook Daily Qur'an Agent Toolkit

This project delivers a complete control center for a Qur'an-focused automation agent. It includes:

- **Master Prompt**: A copy-ready instruction set for ChatGPT Agents, AutoGPT, Make, Zapier, or any orchestration stack.
- **Daily Rhythm Planner**: Guidance on consistent scheduling with optional custom time storage.
- **Surah Tracker**: Local-only progress tracker with note-taking fields and filters to avoid repeated posts.
- **Automation Blueprint**: Swimlanes that map how to connect OpenAI, Meta Graph API, and third-party automation services.

### Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to explore the dashboard.

### Production Build

```bash
npm run build
npm start
```

### Deploying

The app is Vercel-ready. Set `VERCEL_TOKEN` and run:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-67b8126f
```

### Local Storage Keys

- `agentic-surah-progress`: Stores tracker state (posted flag, notes, optional time).
- `agentic-schedule-slot`: Remembers the preferred daily posting slot.

No data is sent to external services—everything stays in the browser unless you wire the tracker into your automation memory.
