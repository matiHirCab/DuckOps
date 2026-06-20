import { z } from "zod";

export const debugStages = [
  "problem_description",
  "expected_behavior",
  "actual_behavior",
  "recent_changes",
  "errors_or_logs",
  "already_tried",
  "hypotheses",
  "next_experiment",
  "final_summary",
] as const;

export const DebugStageSchema = z.enum(debugStages);

export type DebugStage = z.infer<typeof DebugStageSchema>;

export const DebugMessageSchema = z.object({
  id: z.string().min(1),
  role: z.enum(["user", "assistant"]),
  content: z.string().min(1),
  createdAt: z.string().min(1),
});

export type DebugMessage = z.infer<typeof DebugMessageSchema>;

export const SessionSummarySchema = z.object({
  problem: z.string().nullable(),
  expectedBehavior: z.string().nullable(),
  actualBehavior: z.string().nullable(),
  relevantErrors: z.string().nullable(),
  recentChanges: z.string().nullable(),
  alreadyTried: z.string().nullable(),
  currentHypothesis: z.string().nullable(),
  nextStep: z.string().nullable(),
});

export type SessionSummary = z.infer<typeof SessionSummarySchema>;

export const DebugRequestSchema = z.object({
  messages: z.array(DebugMessageSchema),
  currentStage: DebugStageSchema,
  summary: SessionSummarySchema,
});

export type DebugRequest = z.infer<typeof DebugRequestSchema>;

export const DebugAssistantResponseSchema = z.object({
  assistantMessage: z.string().min(1),
  inferredStage: DebugStageSchema,
  updatedSummary: SessionSummarySchema,
  hasEnoughContext: z.boolean(),
  hypothesis: z.string().optional(),
  nextExperiment: z.string().optional(),
});

export type DebugAssistantResponse = z.infer<
  typeof DebugAssistantResponseSchema
>;

export function createEmptySessionSummary(): SessionSummary {
  return {
    problem: null,
    expectedBehavior: null,
    actualBehavior: null,
    relevantErrors: null,
    recentChanges: null,
    alreadyTried: null,
    currentHypothesis: null,
    nextStep: null,
  };
}
