import { describe, expect, it } from "vitest";

import {
  createDebugMessage,
  initialDebugSessionState,
  sessionReducer,
} from "./sessionReducer";
import { createEmptySessionSummary } from "@/types/debugSession";

describe("sessionReducer", () => {
  it("starts with an empty session at the problem description stage", () => {
    expect(initialDebugSessionState).toEqual({
      messages: [],
      currentStage: "problem_description",
      summary: createEmptySessionSummary(),
      isLoading: false,
      error: null,
    });
  });

  it("appends user messages", () => {
    const message = createDebugMessage("user", "My API returns 500.");

    const state = sessionReducer(initialDebugSessionState, {
      type: "user_message_added",
      message,
    });

    expect(state.messages).toEqual([message]);
    expect(state.error).toBeNull();
  });

  it("merges assistant results into messages, stage, and summary", () => {
    const state = sessionReducer(
      { ...initialDebugSessionState, isLoading: true },
      {
        type: "assistant_result_received",
        result: {
          assistantMessage: "What changed before this started?",
          inferredStage: "recent_changes",
          updatedSummary: {
            ...createEmptySessionSummary(),
            problem: "API returns 500.",
          },
          hasEnoughContext: false,
        },
      },
    );

    expect(state.messages).toHaveLength(1);
    expect(state.messages[0].role).toBe("assistant");
    expect(state.currentStage).toBe("recent_changes");
    expect(state.summary.problem).toBe("API returns 500.");
    expect(state.isLoading).toBe(false);
  });

  it("stores API errors without dropping conversation history", () => {
    const message = createDebugMessage("user", "The page is blank.");
    const state = sessionReducer(
      { ...initialDebugSessionState, messages: [message], isLoading: true },
      {
        type: "request_failed",
        error: "Missing GEMINI_API_KEY. Add it to .env.local and restart.",
      },
    );

    expect(state.messages).toEqual([message]);
    expect(state.error).toBe(
      "Missing GEMINI_API_KEY. Add it to .env.local and restart.",
    );
    expect(state.isLoading).toBe(false);
  });

  it("resets the session", () => {
    const dirtyState = {
      messages: [createDebugMessage("assistant", "What did you expect?")],
      currentStage: "expected_behavior" as const,
      summary: {
        ...createEmptySessionSummary(),
        problem: "Something broke.",
      },
      isLoading: true,
      error: "Network error",
    };

    expect(sessionReducer(dirtyState, { type: "reset" })).toEqual(
      initialDebugSessionState,
    );
  });
});
