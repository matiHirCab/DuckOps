import { afterEach, describe, expect, it, vi } from "vitest";

import { createEmptySessionSummary } from "@/types/debugSession";

vi.mock("@/ai/flows/duckDebugFlow", () => ({
  duckDebugFlow: vi.fn(async () => ({
    assistantMessage: "What exact error message do you see?",
    inferredStage: "errors_or_logs",
    updatedSummary: {
      ...createEmptySessionSummary(),
      problem: "The app fails during build.",
    },
    hasEnoughContext: false,
  })),
}));

import { duckDebugFlow } from "@/ai/flows/duckDebugFlow";
import { POST } from "./route";

const validPayload = {
  messages: [
    {
      id: "msg-1",
      role: "user",
      content: "The app fails during build.",
      createdAt: "2026-06-20T12:00:00.000Z",
    },
  ],
  currentStage: "problem_description",
  summary: createEmptySessionSummary(),
};

describe("POST /api/duck", () => {
  afterEach(() => {
    vi.clearAllMocks();
    delete process.env.GEMINI_API_KEY;
  });

  it("returns a clear setup error when GEMINI_API_KEY is missing", async () => {
    const response = await POST(
      new Request("http://localhost/api/duck", {
        method: "POST",
        body: JSON.stringify(validPayload),
      }),
    );
    const body = await response.json();

    expect(response.status).toBe(500);
    expect(body.error).toContain("GEMINI_API_KEY");
    expect(duckDebugFlow).not.toHaveBeenCalled();
  });

  it("returns a validation error for invalid request bodies", async () => {
    process.env.GEMINI_API_KEY = "test-key";

    const response = await POST(
      new Request("http://localhost/api/duck", {
        method: "POST",
        body: JSON.stringify({ currentStage: "guessing" }),
      }),
    );
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.error).toContain("Invalid debug request");
    expect(duckDebugFlow).not.toHaveBeenCalled();
  });

  it("returns structured assistant output for valid requests", async () => {
    process.env.GEMINI_API_KEY = "test-key";

    const response = await POST(
      new Request("http://localhost/api/duck", {
        method: "POST",
        body: JSON.stringify(validPayload),
      }),
    );
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.assistantMessage).toBe("What exact error message do you see?");
    expect(body.inferredStage).toBe("errors_or_logs");
    expect(duckDebugFlow).toHaveBeenCalledWith(validPayload);
  });
});
