---
trigger: always_on
description: General project coding standards, stack rules, code quality, git rules, and authorization guidelines.
---

# RULES.md — Read at the Start of Every Session

This file must be read by the AI tool (Antigravity/Claude) at the start of
every coding session. It defines how code gets written in this project.
Kept intentionally lean — deep security checks live separately in
`SECURITY.md` and are invoked at specific checkpoints, not every session.

---

## 1. Stack (locked — do not deviate)

- Frontend (web): Next.js, TypeScript, Tailwind CSS
- Frontend (mobile): React Native / Expo
- Backend/DB: Supabase, Prisma
- Data/state: TanStack Query, Zustand
- Deployment: Vercel

Do not introduce a different framework, ORM, state library, or styling
approach without explicit approval, even if it seems like a better fit.

## 2. Package & Dependency Discipline

- No new package may be installed without explicit approval first.
- Before writing custom logic for a common problem (date formatting,
  validation, form handling, state management, etc.), check whether an
  already-approved library solves it. Don't hand-roll what a standard
  library already does well.
- After any session that adds a dependency, list what was added and why.
- Do not leave unused packages in `package.json` — if something stops
  being used, remove it.

## 3. Folder Structure & Naming

- Follow the existing project folder structure — do not invent a new
  organizational pattern mid-project.
- Components: PascalCase (`MemberList.tsx`)
- Functions/variables: camelCase
- Database tables/columns: snake_case
- Shared logic used in 2+ places belongs in a util/hook/service — do not
  copy-paste it across files.

## 4. Code Quality

- Separate business logic, data-fetching, and UI rendering. No non-trivial
  logic inline inside components.
- Before writing a new function, check if similar logic already exists in
  the codebase — reuse or extend rather than duplicate.
- No `any` types in TypeScript — use proper types or `unknown` with narrowing.
- No inline styles — use Tailwind classes per the design system.

## 5. Secrets

- NEVER hardcode API keys, tokens, passwords, or credentials in source code.
- All secrets live in environment variables, server-side only.
- In Next.js: anything without the `NEXT_PUBLIC_` prefix must never be
  referenced in a client component. If client-side code needs data that
  depends on a secret, it must go through a server action or API route —
  never access the secret directly.

## 6. Authorization (non-negotiable)

Every API endpoint or server action that reads, updates, or deletes a
specific record must:
1. Verify the user is authenticated
2. Verify the authenticated user owns or has permission for that
   *specific* record — not just that they're logged in, and not just
   that the record exists
3. Only then perform the operation

Never trust frontend-side restrictions as a security boundary — the
backend must enforce this independently, even if the UI "shouldn't"
allow an action.

## 7. Scope Discipline

- Only modify files relevant to the current task/branch. Do not touch
  unrelated files "while you're in there."
- If a task seems to require changes outside its stated scope, stop and
  ask before proceeding — do not silently expand scope.
- Name the exact file/component/endpoint in every prompt — vague
  instructions ("improve the dashboard") are not acceptable scope.

## 8. Git Rules

- Never work directly on `main` or `dev`. Always create/use a feature
  branch: `feature/[task-name]`, `fix/[bug-name]`, `chore/[task-name]`.
- Commit after every working sub-step — not one large commit at the end.
- Commit message format: `type: short description`
  Examples: `feat: add member list component`, `fix: pagination bug on dashboard`
  Types: `feat`, `fix`, `chore`, `refactor`, `docs`, `test`
- NEVER run `git merge`, `git push`, or touch `main`/`dev` without explicit
  instruction in that session.

## 9. Testing & Definition of Done

- A task is not "done" until it has been manually tested (or has passing
  tests, where applicable) — not just "the code compiles."
- Before marking any backend endpoint complete, confirm it was tested in
  Postman (or equivalent) with both valid and invalid/unauthorized inputs.

## 10. Screen Types (frontend-specific)

Every screen must be tagged with one of the following before design or
build work starts on it — this determines whether responsive logic is
needed:
- **Desktop Only** — no mobile layout required
- **Mobile Only** — no desktop layout required
- **Any Screen (Responsive)** — must adapt across breakpoints (mobile
  <640px, tablet 640–1024px, desktop >1024px)

## 11. When in Doubt

If a requirement is ambiguous, ask before building — do not guess and
proceed. A clarifying question costs one message; a wrong implementation
costs a rebuild.
