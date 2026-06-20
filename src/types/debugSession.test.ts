import { describe, expect, it } from "vitest";

import {
  DebugAssistantResponseSchema,
  DebugRequestSchema,
  createEmptySessionSummary,
  debugStages,
} from "./debugSession";

describe("debug session schemas", () => {
  it("defines the guided debugging stages in order", () => {
    expect(debugStages).toEqual([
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
  });

  it("creates an empty nullable session summary", () => {
    expect(createEmptySessionSummary()).toEqual({
      problem: null,
      expectedBehavior: null,
      actualBehavior: null,
      relevantErrors: null,
      recentChanges: null,
      alreadyTried: null,
      currentHypothesis: null,
      nextStep: null,
    });
  });

  it("accepts a valid debug request shape", () => {
    const parsed = DebugRequestSchema.parse({
      messages: [
        {
          id: "msg-1",
          role: "user",
          content: "The build fails after I upgraded Next.",
          createdAt: "2026-06-20T12:00:00.000Z",
        },
      ],
      currentStage: "problem_description",
      summary: createEmptySessionSummary(),
    });

    expect(parsed.messages[0].role).toBe("user");
  });

  it("rejects an unknown stage", () => {
    expect(() =>
      DebugRequestSchema.parse({
        messages: [],
        currentStage: "guessing",
        summary: createEmptySessionSummary(),
      }),
    ).toThrow();
  });

  it("accepts structured assistant output for the UI", () => {
    const parsed = DebugAssistantResponseSchema.parse({
      assistantMessage: "What exact error do you see?",
      inferredStage: "errors_or_logs",
      updatedSummary: {
        ...createEmptySessionSummary(),
        problem: "Build fails after upgrade.",
      },
      hasEnoughContext: false,
    });

    expect(parsed.updatedSummary.problem).toBe("Build fails after upgrade.");
  });
});
