"use client";

import { FormEvent, useReducer, useState } from "react";
import Link from "next/link";

import {
  createDebugMessage,
  initialDebugSessionState,
  sessionReducer,
} from "@/lib/sessionReducer";
import { DebugAssistantResponseSchema } from "@/types/debugSession";
import { MessageBubble } from "@/components/MessageBubble";
import { StageIndicator } from "@/components/StageIndicator";
import { SessionSummary } from "@/components/SessionSummary";

export function Chat() {
  const [state, dispatch] = useReducer(
    sessionReducer,
    initialDebugSessionState,
  );
  const [draft, setDraft] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const content = draft.trim();

    if (!content || state.isLoading) {
      return;
    }

    const userMessage = createDebugMessage("user", content);
    const nextMessages = [...state.messages, userMessage];

    setDraft("");
    dispatch({ type: "user_message_added", message: userMessage });
    dispatch({ type: "request_started" });

    try {
      const response = await fetch("/api/duck", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: nextMessages,
          currentStage: state.currentStage,
          summary: state.summary,
        }),
      });
      const body = await response.json();

      if (!response.ok) {
        throw new Error(body.error ?? "DuckOps could not respond.");
      }

      const result = DebugAssistantResponseSchema.parse(body);
      dispatch({ type: "assistant_result_received", result });
    } catch (error) {
      dispatch({
        type: "request_failed",
        error:
          error instanceof Error
            ? error.message
            : "DuckOps could not respond.",
      });
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f7f2] text-[#1d1d1a]">
      <div className="mx-auto flex w-full max-w-7xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-4 border-b border-[#d8d2c2] pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              href="/"
              className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#8a6b16] focus:outline-2 focus:outline-offset-4"
            >
              DuckOps
            </Link>
            <h1 className="mt-2 text-2xl font-semibold tracking-normal">
              Debug session
            </h1>
          </div>
          <button
            type="button"
            onClick={() => dispatch({ type: "reset" })}
            className="self-start rounded-md border border-[#1d1d1a] px-4 py-2 text-sm font-semibold transition hover:bg-[#1d1d1a] hover:text-[#f7f7f2] focus:outline-2 focus:outline-offset-2 sm:self-auto"
          >
            Reset session
          </button>
        </header>

        <div className="grid gap-5 py-5 lg:grid-cols-[minmax(0,1fr)_360px]">
          <section className="flex min-h-[70vh] flex-col border border-[#1d1d1a] bg-[#fffdf4]">
            <div className="border-b border-[#d8d2c2] px-4 py-3 font-mono text-xs uppercase tracking-[0.18em] text-[#6b624d]">
              Conversation
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5">
              {state.messages.length === 0 ? (
                <div className="max-w-xl border-l-4 border-[#d99b16] bg-[#f7f1dd] px-4 py-3 text-sm leading-6 text-[#3d392f]">
                  Start by describing the problem in one or two sentences.
                  DuckOps will ask for the next useful detail.
                </div>
              ) : (
                state.messages.map((message) => (
                  <MessageBubble key={message.id} message={message} />
                ))
              )}
              {state.isLoading ? (
                <div className="mr-auto max-w-[88%] rounded-md border border-[#d8d2c2] bg-[#f7f1dd] px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#6b624d]">
                  DuckOps is thinking
                </div>
              ) : null}
            </div>

            {state.error ? (
              <div className="mx-4 mb-4 border border-[#b7472a] bg-[#fff1ec] px-4 py-3 text-sm text-[#74301f]">
                {state.error}
              </div>
            ) : null}

            <form
              onSubmit={handleSubmit}
              className="border-t border-[#d8d2c2] p-4"
            >
              <label
                htmlFor="debug-message"
                className="mb-2 block font-mono text-xs uppercase tracking-[0.16em] text-[#6b624d]"
              >
                Your answer
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <textarea
                  id="debug-message"
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="Paste the exact error, describe what changed, or answer DuckOps..."
                  rows={3}
                  className="min-h-24 flex-1 resize-y rounded-md border border-[#c9c0ad] bg-[#fffdf4] px-3 py-3 text-sm leading-6 text-[#1d1d1a] placeholder:text-[#8b8371] focus:outline-2 focus:outline-offset-2"
                />
                <button
                  type="submit"
                  disabled={!draft.trim() || state.isLoading}
                  className="rounded-md bg-[#d99b16] px-5 py-3 text-sm font-bold text-[#1d1d1a] transition hover:bg-[#c78b11] focus:outline-2 focus:outline-offset-2 disabled:cursor-not-allowed disabled:bg-[#d8d2c2] disabled:text-[#7a715f] sm:self-end"
                >
                  Send
                </button>
              </div>
            </form>
          </section>

          <aside className="space-y-5 lg:sticky lg:top-5 lg:self-start">
            <StageIndicator currentStage={state.currentStage} />
            <SessionSummary summary={state.summary} />
          </aside>
        </div>
      </div>
    </main>
  );
}
