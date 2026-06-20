# Debug Session Capability

## Requirements
- The app MUST allow a user to start a debugging session by opening the debug page.
- The app MUST allow a user to send messages.
- The app MUST display user and assistant messages in chronological order.
- The app MUST allow a user to reset the session.
- The app MUST track the current debugging stage.
- The app MUST store session state only in local React state for the MVP.

## Acceptance Criteria
- A new session starts with no messages and the `problem_description` stage.
- Sending a message appends the user message and then appends the assistant response.
- Reset clears messages, errors, loading state, summary, and stage.
- API errors are visible without deleting existing conversation history.
