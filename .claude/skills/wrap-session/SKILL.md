---
name: wrap-session
description: End-of-session memory update for the B.C Racing site. Updates progress.md, logs decisions and syncs confirmed facts. Run when Ronald asks to wrap up or at the end of a work session.
disable-model-invocation: true
---

# Wrap session

1. Review what changed this session (`git status`, `git log` since the last wrap, and the conversation).
2. **`docs/memory/progress.md`**: set "Last updated" to today, set the current phase, rewrite Done / In progress / Next / Blockers. Roll older Done items into one-line History entries. Keep the whole file under about 40 lines.
3. **`docs/memory/decisions.md`**: add a row for every decision made this session. Use **Decided** only if Ronald explicitly decided it; otherwise **Proposed**. Mark reversed rows **Superseded**; never delete rows.
4. **Facts**: if Ronald confirmed any fact, move it to Confirmed in `docs/context/team.md` (with source and date) and update the matching `src/content/*.ts` entry to `status: 'confirmed'`.
5. **Docs drift**: if anything in `docs/context/*` or `docs/plan.md` no longer matches what was built or decided, fix the doc. Tick launch-checklist items in `docs/plan.md` that are now done.
6. Commit only the docs changes: `docs: wrap session YYYY-MM-DD`.
7. Reply with at most 5 lines: what got done, what's next, what you need from Ronald.
