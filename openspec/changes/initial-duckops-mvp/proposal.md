# Initial DuckOps MVP

## Why This Change Exists
Developers often ask AI assistants for direct answers before they have described the bug clearly. DuckOps exists to guide a better debugging process: describe the problem, collect evidence, form hypotheses, and test small experiments.

## What Will Be Built
- A Next.js MVP for DuckOps.
- OpenSpec documentation for the product and MVP capabilities.
- A landing page and single debug session page.
- A local-state chat workflow with reset support.
- A guided debugging stage indicator.
- A structured session summary panel.
- A server-side Genkit flow using Google Gemini.

## Out Of Scope
- User accounts.
- Billing.
- Persistent storage.
- File uploads.
- Multiple projects.
- Multiple sessions.
- IDE or repository integrations.

## Risks And Trade-Offs
- Local-only state keeps the MVP simple but loses sessions on refresh.
- The assistant relies on prompt and schema discipline; it may still need future evaluation tests.
- No streaming keeps implementation smaller but makes responses feel less live.
- A single API route is easy to understand but may need splitting when sessions become persistent.

## Success Criteria
- A developer can open DuckOps, start a session, answer guided questions, see stage and summary updates, and receive a hypothesis with experiments once enough context exists.
- The API key remains server-only.
- The MVP can be verified with lint, typecheck, build, and reducer/schema tests.
