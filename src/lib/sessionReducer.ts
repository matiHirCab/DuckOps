import {
  createEmptySessionSummary,
  type DebugAssistantResponse,
  type DebugMessage,
  type DebugStage,
  type SessionSummary,
} from "@/types/debugSession";

export type DebugSessionState = {
  messages: DebugMessage[];
  currentStage: DebugStage;
  summary: SessionSummary;
  isLoading: boolean;
  error: string | null;
};

export type DebugSessionAction =
  | { type: "user_message_added"; message: DebugMessage }
  | { type: "request_started" }
  | { type: "assistant_result_received"; result: DebugAssistantResponse }
  | { type: "request_failed"; error: string }
  | { type: "reset" };

export const initialDebugSessionState: DebugSessionState = {
  messages: [],
  currentStage: "problem_description",
  summary: createEmptySessionSummary(),
  isLoading: false,
  error: null,
};

export function createDebugMessage(
  role: DebugMessage["role"],
  content: string,
): DebugMessage {
  return {
    id: crypto.randomUUID(),
    role,
    content,
    createdAt: new Date().toISOString(),
  };
}

export function sessionReducer(
  state: DebugSessionState,
  action: DebugSessionAction,
): DebugSessionState {
  switch (action.type) {
    case "user_message_added":
      return {
        ...state,
        messages: [...state.messages, action.message],
        error: null,
      };
    case "request_started":
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    case "assistant_result_received":
      return {
        ...state,
        messages: [
          ...state.messages,
          createDebugMessage("assistant", action.result.assistantMessage),
        ],
        currentStage: action.result.inferredStage,
        summary: action.result.updatedSummary,
        isLoading: false,
        error: null,
      };
    case "request_failed":
      return {
        ...state,
        isLoading: false,
        error: action.error,
      };
    case "reset":
      return initialDebugSessionState;
  }
}
