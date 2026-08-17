---
description: Kick off the multi-agent Ultreia website build harness with the MAIN AGENT (orchestrator).
agent: orchestrator
---

Run the Ultreia multi-agent build workflow from the start. Read repo-root AGENTS.md first to ground yourself in the real codebase, then:

1. Dispatch the `designer` subagent for the design system + wireframe spec for the full user journey (Home, Collections, Product Detail, About, Contact).
2. Evaluate the spec. Approve it or send it back to `designer` with specific feedback.
3. Hand the approved spec to the `frontend` subagent to implement in `ultreia-astro/`.
4. Route the result to the `qa` subagent; iterate `frontend`↔`qa` until QA passes.
5. Once the frontend is solid, dispatch `cicd` to finalize deployment and CI.

$ARGUMENTS
