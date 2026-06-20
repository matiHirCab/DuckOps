# Genkit AI Assistant Capability

## Requirements
- The assistant MUST be implemented as a Genkit flow named `duckDebugFlow`.
- The flow MUST use Google Gemini through the Genkit Google AI plugin.
- The flow MUST accept the current conversation, current debugging stage, and session summary.
- The flow MUST return structured output containing:
  - assistant message
  - inferred current stage
  - updated session summary
  - whether enough context has been collected
  - optional hypothesis
  - optional next experiment
- The flow MUST use server-side environment variables for the Gemini API key.

## Acceptance Criteria
- The client never imports or executes Genkit code.
- The API route returns a clear setup error when `GEMINI_API_KEY` is missing.
- Invalid request bodies return validation errors.
- Valid flow output is easy for the UI reducer to consume.
