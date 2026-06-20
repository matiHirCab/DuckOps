import "server-only";

import { googleAI } from "@genkit-ai/google-genai";
import { z } from "genkit";

import { ai } from "@/ai/genkit";
import {
  type DebugRequest,
  debugStages,
} from "@/types/debugSession";

const GenkitDebugStageSchema = z.enum([
  "problem_description",
  "expected_behavior",
  "actual_behavior",
  "recent_changes",
  "errors_or_logs",
  "already_tried",
  "hypotheses",
  "next_experiment",
  "final_summary",
]);

const GenkitDebugMessageSchema = z.object({
  id: z.string(),
  role: z.enum(["user", "assistant"]),
  content: z.string(),
  createdAt: z.string(),
});

const GenkitSessionSummarySchema = z.object({
  problem: z.string().nullable(),
  expectedBehavior: z.string().nullable(),
  actualBehavior: z.string().nullable(),
  relevantErrors: z.string().nullable(),
  recentChanges: z.string().nullable(),
  alreadyTried: z.string().nullable(),
  currentHypothesis: z.string().nullable(),
  nextStep: z.string().nullable(),
});

const GenkitDebugRequestSchema = z.object({
  messages: z.array(GenkitDebugMessageSchema),
  currentStage: GenkitDebugStageSchema,
  summary: GenkitSessionSummarySchema,
});

const GenkitDebugAssistantResponseSchema = z.object({
  assistantMessage: z.string(),
  inferredStage: GenkitDebugStageSchema,
  updatedSummary: GenkitSessionSummarySchema,
  hasEnoughContext: z.boolean(),
  hypothesis: z.string().optional(),
  nextExperiment: z.string().optional(),
});

const stageGuide = [
  "problem_description: identify what the user is trying to debug.",
  "expected_behavior: clarify what should have happened.",
  "actual_behavior: clarify what happened instead.",
  "recent_changes: ask what changed before the issue appeared.",
  "errors_or_logs: request exact errors, logs, stack traces, or status codes.",
  "already_tried: ask what debugging steps the user already attempted.",
  "hypotheses: form a likely cause only after enough context exists.",
  "next_experiment: propose one small experiment and one fallback experiment.",
  "final_summary: summarize the situation and next step.",
].join("\n");

function buildPrompt(input: DebugRequest) {
  return `
You are DuckOps, an AI rubber duck debugging assistant for developers.
Behave like a senior engineer using Socratic questioning.

Rules:
- Ask one focused question at a time.
- Do not act like a generic chatbot.
- Do not propose a solution too early.
- Prefer clarification before diagnosis.
- Encourage exact errors, logs, reproduction steps, recent changes, and what was already tried.
- Move gradually through the stages.
- Avoid pretending to know details the user did not provide.
- Keep responses concise and practical.
- If enough context has not been collected, ask the next best focused question.
- Once enough context exists, the assistantMessage must include this exact sentence:
  "Okay, I think we have enough context to form a hypothesis."
- After that sentence, include the most likely cause, why it seems likely, one small experiment to test it, and a fallback experiment if that fails.

Stages, in order:
${stageGuide}

Allowed stage values:
${debugStages.join(", ")}

Current stage:
${input.currentStage}

Current structured summary:
${JSON.stringify(input.summary, null, 2)}

Conversation:
${input.messages
  .map((message) => `${message.role.toUpperCase()}: ${message.content}`)
  .join("\n")}

Return structured JSON matching the schema. Keep nullable summary fields as null when unknown.
`.trim();
}

export const duckDebugFlow = ai.defineFlow(
  {
    name: "duckDebugFlow",
    inputSchema: GenkitDebugRequestSchema,
    outputSchema: GenkitDebugAssistantResponseSchema,
  },
  async (input) => {
    const { output } = await ai.generate({
      model: googleAI.model("gemini-2.5-flash"),
      prompt: buildPrompt(input),
      output: {
        schema: GenkitDebugAssistantResponseSchema,
      },
    });

    if (!output) {
      throw new Error("DuckOps did not receive structured assistant output.");
    }

    return output;
  },
);
