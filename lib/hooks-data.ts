export type HookCategory =
  | "Security"
  | "Notifications"
  | "Formatting"
  | "Git"
  | "Testing"
  | "Context"
  | "Utilities";

export type TriggerEvent =
  | "PreToolUse"
  | "PostToolUse"
  | "UserPromptSubmit"
  | "SessionStart"
  | "SessionEnd";

export type Hook = {
  id: string;
  name: string;
  category: HookCategory;
  description: string;
  repoUrl: string;
  author: string;
  triggerEvent: TriggerEvent;
};

export const ALL_CATEGORIES: HookCategory[] = [
  "Security",
  "Notifications",
  "Formatting",
  "Git",
  "Testing",
  "Context",
  "Utilities",
];

export const hooks: Hook[] = [
  {
    id: "secret-protector",
    name: "Secret Protector",
    category: "Security",
    description:
      "Scans files before they are read or written and blocks access if secrets like API keys or tokens are detected. Prevents accidental exposure of credentials in Claude's context.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    author: "karanb192",
    triggerEvent: "PreToolUse",
  },
  {
    id: "dangerous-command-blocker",
    name: "Dangerous Command Blocker",
    category: "Security",
    description:
      "Intercepts shell commands before execution and blocks destructive operations like rm -rf, DROP TABLE, or force pushes to protected branches.",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
    author: "karanb192",
    triggerEvent: "PreToolUse",
  },
  {
    id: "slack-notifier",
    name: "Slack Notifier",
    category: "Notifications",
    description:
      "Posts a Slack message whenever Claude needs user input, keeping you informed without having to watch the terminal. Great for long-running autonomous tasks.",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
    author: "disler",
    triggerEvent: "UserPromptSubmit",
  },
  {
    id: "auto-formatter",
    name: "Auto Formatter",
    category: "Formatting",
    description:
      "Runs your project's formatter (Prettier, Black, gofmt, etc.) automatically after Claude writes or edits a file, keeping code style consistent without manual intervention.",
    repoUrl: "https://github.com/carlrannaberg/claudekit",
    author: "carlrannaberg",
    triggerEvent: "PostToolUse",
  },
  {
    id: "git-commit-guard",
    name: "Git Commit Guard",
    category: "Git",
    description:
      "Validates commit messages and staged diffs before a commit is made, enforcing conventional commit format and blocking commits to protected branches.",
    repoUrl: "https://github.com/decider/claude-hooks",
    author: "decider",
    triggerEvent: "PreToolUse",
  },
  {
    id: "test-runner",
    name: "Test Runner",
    category: "Testing",
    description:
      "Automatically runs the relevant test suite after Claude edits source files, surfacing failures immediately so Claude can fix them in the same session.",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
    author: "disler",
    triggerEvent: "PostToolUse",
  },
  {
    id: "session-context-injector",
    name: "Session Context Injector",
    category: "Context",
    description:
      "Injects project-specific context into every new session — current sprint goals, architecture notes, and team conventions — so Claude always starts informed.",
    repoUrl: "https://github.com/hesreallyhim/awesome-claude-code",
    author: "hesreallyhim",
    triggerEvent: "SessionStart",
  },
  {
    id: "desktop-notification",
    name: "Desktop Notification",
    category: "Notifications",
    description:
      "Sends a native OS desktop notification when Claude finishes a long task or needs input, so you can step away without missing a beat.",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
    author: "disler",
    triggerEvent: "SessionEnd",
  },
  {
    id: "lint-on-save",
    name: "Lint on Save",
    category: "Formatting",
    description:
      "Runs ESLint, Rubocop, or Ruff after every file write and feeds lint errors back to Claude, enabling it to self-correct style violations instantly.",
    repoUrl: "https://github.com/carlrannaberg/claudekit",
    author: "carlrannaberg",
    triggerEvent: "PostToolUse",
  },
  {
    id: "session-summary-logger",
    name: "Session Summary Logger",
    category: "Utilities",
    description:
      "Writes a structured markdown summary of every session — tools used, files changed, and decisions made — to a local log file for audit and review.",
    repoUrl: "https://github.com/johnlindquist/claude-hooks",
    author: "johnlindquist",
    triggerEvent: "SessionEnd",
  },
];
