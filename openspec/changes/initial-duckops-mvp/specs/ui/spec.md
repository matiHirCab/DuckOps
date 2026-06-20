# UI Capability

## Requirements
- The app MUST include:
  - landing page
  - debug session page
  - chat interface
  - stage indicator
  - session summary panel
  - reset session button
  - responsive layout
- The debug page MUST use the Split Workbench layout.
- The UI MUST feel like a quiet developer tool with a restrained duck accent.
- The UI MUST provide accessible focus states and readable contrast.

## Acceptance Criteria
- Landing CTA navigates to `/debug`.
- Desktop debug layout shows chat and side panel at the same time.
- Mobile debug layout stacks content without overlap.
- Loading and error states are visible.
- Text fits within controls and panels across common viewport sizes.
