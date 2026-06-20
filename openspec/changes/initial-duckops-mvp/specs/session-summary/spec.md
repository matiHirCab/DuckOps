# Session Summary Capability

## Requirements
- The app MUST maintain a structured session summary with:
  - problem
  - expected behavior
  - actual behavior
  - relevant errors/logs
  - recent changes
  - things already tried
  - current hypothesis
  - next step
- The app MUST display the summary during the debugging session.
- Empty summary fields MUST be visibly distinct from filled fields.

## Acceptance Criteria
- Summary state starts with all fields empty.
- Assistant responses can update any summary field.
- Reset returns the summary to its empty state.
- The summary panel remains visible on desktop and accessible below the chat on mobile.
