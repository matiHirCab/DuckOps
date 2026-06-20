# Guided Debugging Capability

## Requirements
- The assistant MUST guide the user through these stages:
  - problem description
  - expected behavior
  - actual behavior
  - recent changes
  - error messages or logs
  - what the user already tried
  - hypotheses
  - next debugging experiment
  - final summary
- The assistant MUST ask one focused question at a time.
- The assistant MUST prefer clarification before diagnosis.
- The assistant MUST not propose a solution too early.
- The assistant MUST encourage exact errors, logs, reproduction steps, and recent changes.

## Acceptance Criteria
- The UI displays the current stage.
- The assistant output includes an inferred stage.
- The app updates the stage from the assistant result.
- Once enough context exists, the assistant uses the required hypothesis phrase and proposes experiments.
