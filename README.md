---

# 🧠 AI Coding Teacher Pro
*A modular platform for AI-assisted programming education.*

---

## 📚 Overview

**AI Coding Teacher Pro** is a full-stack learning platform that teaches coding through *progressive project building* and *AI-guided mentorship*.
It’s designed to help beginners learn by **doing** — starting from simple DOM exercises and advancing to full-stack web applications — with the AI tutor revealing *just enough* help at each step.

The system provides:
- 🧩 A structured **curriculum of scaffolded projects**
- 🤖 An **AI tutor** offering tiered hints (concept → API → code pattern)
- 🧪 A **sandbox evaluator** for live testing
- 📈 **Progress tracking** with mastery scoring (Elo-style)
- 💬 An extendable **chat interface** with gated “reveal pattern” hints
- 🔐 **Auth + persistence** scaffolding (Clerk + Prisma/Postgres)
- 🧰 Modular services for **Tutor**, **Evaluator**, and **Planner**

---

## 🧱 Architecture

```
ai-coding-teacher-pro/
├─ apps/
│ └─ web/ # Next.js 15 front-end (App Router)
│ ├─ app/
│ │ ├─ api/
│ │ │ ├─ eval/route.ts # Evaluator API stub
│ │ │ └─ tutor/route.ts # Tutor API stub
│ │ ├─ components/
│ │ │ └─ ChatPanel.tsx # Chat + hint-level selector
│ │ ├─ layout.tsx # App layout + auth placeholder
│ │ └─ page.tsx # Main editor/test/chat view
│ ├─ prisma/
│ │ └─ schema.prisma # DB schema (Prisma)
│ └─ public/tasks.json # 20+ scaffolded app projects
│
├─ packages/
│ ├─ core/ # Types, concept graph, system prompts
│ └─ services/ # Tutor, Evaluator, Planner, Mastery utils
│
├─ tasks/ # (Optional) additional JSON task sources
├─ .env.example # Environment variable template
├─ pnpm-workspace.yaml
├─ tsconfig.base.json
└─ README.md (you’re reading this)
```

---

## 🧩 Core Modules

### 1️⃣ Tutor (`packages/services/src/tutor.ts`)
- Returns the next hint step based on prior messages.
- Escalates from level 1→3 (concept → API → code pattern).
- In production, connect it to an LLM (OpenAI, Anthropic, etc.) and include the **System Prompt** from `@aict/core`.

### 2️⃣ Evaluator (`apps/web/app/api/eval/route.ts`)
- Runs student code against lightweight checks.
- Production replacement: containerized **Jest/Vitest + Playwright** runner returning `{passedIds, failedIds, messages}`.

### 3️⃣ Planner (`packages/services/src/planner.ts`)
- Selects the next task based on completed prerequisites.
- Uses an **Elo-like mastery score** (`updateMastery()`) to adjust difficulty.

### 4️⃣ Database (Prisma / PostgreSQL)
Tracks:
- Users
- Concepts and progress
- Attempts
- Dialogs (for fine-tuning future models)

### 5️⃣ Frontend (Next.js)
- **Editor** with textarea input for code.
- **Test Runner** calling `/api/eval`.
- **Chat Panel** with hint controls + reveal gate.
- **Task Sidebar** listing all exercises.

---

## 🚀 Setup

### 1. Clone & Install
```bash
pnpm install
```

### 2. Configure Environment
```bash
cp .env.example .env
# then edit:
# DATABASE_URL="postgresql://user:pass@localhost:5432/aict"
# CLERK_PUBLISHABLE_KEY="your_clerk_key"
# CLERK_SECRET_KEY="your_clerk_secret"
# OPENAI_API_KEY="your_openai_key"
```

### 3. Initialize Database
```bash
pnpm --filter @aict/web dlx prisma migrate dev
```

### 4. Run Dev Server
```bash
pnpm --filter @aict/web dev
# Visit http://localhost:3000
```

---

## 🧑‍🏫 Learning Flow

Each **task** in `apps/web/public/tasks.json` represents one learning milestone.
Each includes:
- Title & prompt
- Requirements
- Concept tags
- Scaffold files (HTML, JS)
- Tests (unit & DOM)
- Hints (three levels)

Example:
```json
{
"task_id": "4.todo-add",
"title": "Todo: Add items",
"prompt": "Add items to a visible list stored in memory.",
"concept_tags": ["array-basics","dom-query","events","render-loop"],
"hints": [
{"level":1,"text":"What structure stores an ordered, growing collection?"},
{"level":2,"text":"Use an array and `push` to add; then re-render DOM."},
{"level":3,"text":"`const items=[]; button.onclick=()=>{items.push(input.value); render();}`"}
]
}
```

---

## 📈 Mastery Model

Each time a student submits code:
1. Evaluator runs tests.
2. Tutor provides feedback/hints.
3. Planner updates concept mastery using:
```ts
updateMastery(currentScore, success)
```
The score adjusts ±32 points per success/failure (range 600–1800).

---

## 🔐 Authentication (Clerk)

Clerk integration is scaffolded in `layout.tsx`:
```tsx
// Replace placeholder comments with:
import { ClerkProvider, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
```
Once configured, `User.id` is stored in `Attempt`, `Progress`, and `Dialog` tables.

---

## 🧪 Extending Evaluation (Server)

For robust auto-grading:
1. Create `/api/eval` job that spins up a lightweight Node sandbox (vm2 / Docker).
2. Run Jest or Vitest tests defined in each task.
3. Return per-test results and console output.
4. Store results in `Attempt` table.

Example shape:
```json
{
"passed": false,
"passedIds": ["adds-item"],
"failedIds": ["renders"],
"messages": { "renders": "List not updating after push()" }
}
```

---

## 🧠 Extending the Tutor (LLM Integration)

Replace the stubbed `llm()` in `apps/web/app/api/tutor/route.ts`:
```ts
import OpenAI from "openai";
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const completion = await openai.chat.completions.create({
model: "gpt-4o-mini",
messages: [
{ role: "system", content: SystemPrompt },
...dialog
]
});
```

You can log (student state → best hint) pairs to fine-tune your own model later.

---

## 🧠 Curriculum Overview (Progressive Difficulty)

| Level | Project | Core Concepts |
|:--:|:--|:--|
| 1 | JS Watch | DOM, setInterval |
| 2 | Click Counter | Events, state |
| 3 | Number Guesser | Conditionals |
| 4 | Todo List | Arrays, rendering |
| 5 | Calculator | Pure functions |
| 6 | Flashcards | Objects, localStorage |
| 7 | Gallery | Async fetch |
| 8 | Stoplight | State machine |
| 9 | Typeahead | Debounce, filter |
| 10 | Notes App | Routing, persistence |
| 11 | Kanban | Drag & drop |
| 12 | Weather | Caching, TTL |
| 13 | Chat Widget | Streams, backoff |
| 14 | Quiz Builder | Schema validation |
| 15 | Recipe Planner | Sorting/filtering |
| 16 | Tic-Tac-Toe | Sync logic |
| 17 | E-Commerce Lite | Cart logic, totals |
| 18 | Auth Playground | UI guards |
| 19 | Forms | Inline validation |
| 20 | Web Worker | Offloading |
| 21 | Pagination | Cursor logic |

---

## 🛠 Development Tips

- Use **pnpm** for workspaces.
- Use **Prettier + ESLint** for consistency.
- Keep tasks modular — each task file should be self-contained and independently runnable.
- Use **Playwright** or **Vitest** for real testing.
- Keep hints short (<5 lines) and conceptual.

---

## 🧩 Future Enhancements

| Area | Description |
|------|--------------|
| 🧠 Fine-tuning | Train a custom model on your hint dialogues. |
| 🧑‍🎓 Cohorts | Add student grouping + admin dashboards. |
| 📚 Content Authoring | Build an internal “Task Builder” UI. |
| 🧾 Certificates | Auto-generate completion badges via API. |
| 🧰 Plugins | Integrate voice (ElevenLabs) or translation (DeepL). |
| 🔐 RBAC | Role-based access for instructors/admins. |
| 🧠 Vector DB | Use pgvector for semantic hint retrieval. |

---

## ⚖️ License

MIT — free for educational, commercial, and experimental use.
Attribution appreciated: *“Built with AI Coding Teacher Pro scaffold.”*