# HookHub — MVP Product Spec

## Context

Claude Code supports user-defined "hooks" — shell commands, HTTP endpoints, prompts, or agent scripts that fire at lifecycle events (PreToolUse, PostToolUse, UserPromptSubmit, SessionStart, SessionEnd). The open source community is actively building and sharing these hooks across GitHub, but there is no central place to discover them.

HookHub is that central place: a read-only discovery site where developers can browse curated, open source Claude hooks. The MVP is display-only — no auth, no submissions, no backend. Hooks are stored as static data in the repo.

---

## MVP Scope

**In scope**
- Home page: grid of all hooks
- Each hook card: name, category, description, link to GitHub repo
- Category filter bar to narrow the grid
- Minimal, clean UI using existing Tailwind CSS v4 setup

**Out of scope (post-MVP)**
- User-submitted hooks
- Search
- Hook detail pages
- Authentication
- Database / CMS
- Ratings, bookmarks, comments

---

## Data Model

Each hook is a static TypeScript object. File: `lib/hooks-data.ts`

```ts
type HookCategory =
  | "Security"        // block dangerous commands, protect secrets
  | "Notifications"   // Slack, email, desktop alerts
  | "Formatting"      // auto-format, lint on save
  | "Git"             // commit hooks, branch guards
  | "Testing"         // run tests post-edit
  | "Context"         // inject session context at start
  | "Utilities";      // misc productivity hooks

type Hook = {
  id: string;           // kebab-case unique identifier
  name: string;         // human-readable display name
  category: HookCategory;
  description: string;  // 1–2 sentences, what it does and why
  repoUrl: string;      // link to the GitHub repo/directory
  author: string;       // GitHub username of repo owner
  triggerEvent:         // which lifecycle event(s) it hooks
    | "PreToolUse"
    | "PostToolUse"
    | "UserPromptSubmit"
    | "SessionStart"
    | "SessionEnd";
};
```

**Seed data** — initial hooks to populate (from research):

| Name | Category | Trigger | Repo |
|---|---|---|---|
| Secret Protector | Security | PreToolUse | karanb192/claude-code-hooks |
| Dangerous Command Blocker | Security | PreToolUse | karanb192/claude-code-hooks |
| Slack Notifier | Notifications | UserPromptSubmit | disler/claude-code-hooks-mastery |
| Auto Formatter | Formatting | PostToolUse | claudekit (carlrannaberg) |
| Git Commit Guard | Git | PreToolUse | decider/claude-hooks |
| Test Runner | Testing | PostToolUse | disler/claude-code-hooks-mastery |
| Session Context Injector | Context | SessionStart | hesreallyhim/awesome-claude-code |

---

## Pages & Routes

### `/` — Home (the only MVP page)

Layout:
```
[Header]   "HookHub" wordmark + tagline
[Filter]   Category pill buttons (All | Security | Notifications | ...)
[Grid]     Responsive card grid
[Footer]   "Submit a hook" GitHub link placeholder
```

No other routes for MVP.

---

## Component Breakdown

All components live in `app/components/`.

| File | Responsibility |
|---|---|
| `app/page.tsx` | Orchestrates layout; passes filtered hooks to grid |
| `app/components/Header.tsx` | Wordmark, tagline |
| `app/components/CategoryFilter.tsx` | Pill filter buttons; active state; emits selected category |
| `app/components/HookGrid.tsx` | Responsive CSS grid wrapper |
| `app/components/HookCard.tsx` | Individual card: name, category badge, description, repo link |
| `lib/hooks-data.ts` | Static hook data + TypeScript types |

`CategoryFilter.tsx` is the only client component (`"use client"`) — it needs `useState` to track the active filter. All other components are React Server Components.

---

## UI Design Decisions

- **Grid**: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` — responsive, equal-height cards
- **Card**: surface with rounded corners and subtle shadow; category badge colored per category; external link icon on repo button
- **Colors**: Neutral base (existing CSS vars) + one accent per category via a `categoryColors` map in HookCard
- **Filter pills**: horizontal scrollable row; selected pill gets accent fill; "All" is always present
- **No pagination** for MVP — ~10–20 hooks fits on one page

---

## Verification

1. `npm run dev` → visit `http://localhost:3000`
2. Home page renders hook grid with all seed hooks visible
3. Clicking a category pill filters the grid to matching hooks only
4. Clicking "All" restores the full grid
5. Each card's repo link opens the correct GitHub URL in a new tab
6. `npm run build` → zero TypeScript or lint errors
7. Responsive check: 1-col mobile, 2-col tablet, 3-col desktop
