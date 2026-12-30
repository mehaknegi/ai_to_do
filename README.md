# Focus Todo

A single-page React Todo app built as a one-hour take-home sprint. It combines everyday task management with an offline **Smart Breakdown** flow that turns a task into three actionable steps.

## Project Overview

The app is built with React and Vite, without external UI libraries. The interface supports task entry, completion, deletion, filtering, and a lightweight AI-ready task breakdown.

## Features

- Create, complete, and delete tasks; whitespace-only entries are ignored.
- Filter tasks by **All**, **Active**, or **Completed**, with a live active-task counter.
- Persist tasks and subtask completion safely in `localStorage`; malformed saved data falls back gracefully.
- Generate three keyword-aware subtasks asynchronously with a 400 ms mock service, ready to be replaced by an LLM-backed service.
- Toggle each generated subtask independently.

## Architecture & AI Workflow

Work was organized in [`PLAN.md`](PLAN.md) as four incremental checkpoints: core task actions, filtering and count, persistence, then Smart Breakdown. Task state and UI behavior live in `src/App.jsx`, presentation is isolated in `src/App.css`, and the async mock is exported from `src/aiHelper.js` behind a small `breakDownTask(taskText)` interface.

The final QA pass considered in-flight breakdowns when deleting a task, long task titles, and keyboard and screen-reader access. The prompts and checkpoint history are recorded in [`PROMPTS.md`](PROMPTS.md).

## Local Setup

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Next Steps for Production

- Replace the mock implementation in `src/aiHelper.js` with a request to a backend proxy that calls the chosen LLM API. Keep provider credentials on the server; do not expose API keys in the browser.
- Add Vitest unit tests for task actions, filtering, storage recovery, keyword-specific breakdowns, and fallback behavior.
