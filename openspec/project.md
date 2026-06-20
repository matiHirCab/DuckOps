# DuckOps Project Overview

## Product Vision
DuckOps is an AI rubber duck debugging assistant for developers. It helps users slow down, describe the problem precisely, and move through a structured debugging conversation before jumping to solutions.

## Core User Flow
1. User opens DuckOps and starts a debugging session.
2. DuckOps asks one focused question at a time.
3. User answers with problem context, expected behavior, actual behavior, recent changes, errors, logs, and prior attempts.
4. DuckOps updates the current debugging stage and session summary.
5. Once enough context exists, DuckOps states that enough context has been collected, proposes a hypothesis, and suggests one small experiment plus a fallback experiment.
6. User can reset the session and start again.

## MVP Scope
- Single local debugging session.
- Landing page and debug session page.
- Chat interface with conversation history.
- Stage indicator for the guided debugging flow.
- Structured session summary panel.
- Server-side Genkit flow using Google Gemini.
- Local React state only.

## Non-Goals
- Authentication.
- Payments.
- Database persistence.
- File uploads.
- Multiple projects or multiple sessions.
- Team collaboration.
- IDE integrations.
- Automated codebase analysis.

## Acceptance Criteria
- The app can be run locally with Next.js.
- The landing page presents the DuckOps product name, tagline, description, and start CTA.
- The debug page lets a user send messages, view history, see the current stage, see a structured summary, and reset the session.
- The AI route runs only on the server and does not expose the Gemini API key.
- The assistant asks one focused question at a time and avoids early diagnosis.
- Missing Gemini configuration results in a clear setup error.

## Technical Constraints
- Use Next.js App Router, TypeScript, and Tailwind CSS.
- Use Genkit with the Google AI Gemini plugin.
- Store session state in local React state.
- Use strict shared TypeScript types across UI, API, reducer, and AI flow.
- Keep the MVP small and readable.

## AI Assistant Behavior
DuckOps behaves like a senior engineer using Socratic debugging. It should ask clarifying questions before diagnosing, request exact errors and reproduction details, move gradually through the debugging stages, and only propose a likely cause after enough context exists.

When enough context exists, the assistant must say: "Okay, I think we have enough context to form a hypothesis."

After that phrase, it should provide the most likely cause, why it seems likely, one small experiment to test it, and one fallback experiment.

## Genkit Usage
DuckOps uses Genkit as the server-side AI orchestration layer. The app defines a reusable Genkit instance, a `duckDebugFlow` flow, structured input and output schemas, and a server-only API route that invokes the flow.
