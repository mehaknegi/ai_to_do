## 1. architecture prompt
Act as a Senior Frontend & AI Engineer. I have 45 minutes left to build a clean, single-page React Todo app for a take-home assignment. Keep everything inside `src/App.jsx` and `src/App.css` with no external UI libraries.Give me a concise Markdown plan with:
1. Data model for a todo item (`id`, `text`, `completed`, `subtasks`)
2. 4 small implementation checkpoints:
- Checkpoint 1: Add, toggle, and delete todos
- Checkpoint 2: Filter (All / Active / Completed) + active task counter
- Checkpoint 3: Persist todos in `localStorage`
- Checkpoint 4: A lightweight "Smart Breakdown" button on each todo that splits a task into 3 actionable subtasks (using a clean mock helper function so it works offline without exposed API keys, structured so an LLM API can plug right in)
3. 3 edge cases to test before shipping.

## 2. Checkpoint 1 Prompt
Read `#file:PLAN.md` and implement **Checkpoint 1 only** in `#file:src/App.jsx` and `#file:src/App.css`.Requirements:
- Build the input form to add a new todo (prevent adding empty/whitespace-only text).
- Display the list of todos with a checkbox/toggle to mark completed and a delete button.
- Add clean, modern, minimal CSS in `src/App.css` centered on the page.
- Do NOT implement filters, localStorage, or subtasks yet—keep it strictly to Checkpoint 1.

## 3. Checkpoint 2 Prompt
1. 
Read #file:PLAN.md and implement Checkpoint 2 only in #file:src/App.jsx and #file:src/App.css.Requirements:
	• Add filter buttons for All, Active, and Completed (highlight the currently active filter button).
	• Display a clear counter showing how many active (uncompleted) tasks remain (e.g., "2 items left").
	• Keep all Checkpoint 1 functionality intact. Do NOT implement localStorage or subtasks yet.

Update #file:src/App.css only—do not touch src/App.jsx.
Style the filter buttons (All, Active, Completed) so they match the exact dark green background color and hover state of the Add button, with proper horizontal spacing (gap) between the buttons and comfortable padding. Keep the active filter visually distinct (e.g., solid dark green for active, light/outlined dark green for inactive).    


## 4. Checkpoint 3 Prompt
Read #file:PLAN.md and implement Checkpoint 3 only in #file:src/App.jsx.Requirements:• Persist todos in localStorage under the key "ai-todo-sprint-items".
• Load initial todos safely using a lazy initializer in useState(() => ...) wrapped in try/catch so corrupted storage data never crashes the app.
• Save to localStorage whenever todos changes.
• Do NOT implement subtasks yet.

## 5. Checkpoint 4 Prompt
Read #file:PLAN.md and implement Checkpoint 4 only.Requirements:• Create a dedicated #file:src/aiHelper.js exporting an async breakDownTask(taskText) function that simulates a short 400ms latency and returns 3 context-aware, actionable subtask strings based on keywords in taskText (with a sensible 3-step fallback for any task). Structure it cleanly with a clear comment showing where a live LLM API fetch call plugs in.
• In #file:src/App.jsx, add a "Smart Breakdown" button on each todo (show a brief "Breaking down..." loading state while running, and disable it while loading or if subtasks already exist).
• Render generated subtasks indented below the parent todo, allowing each subtask to be toggled completed independently, and ensure subtasks persist in localStorage.
• Style the Smart Breakdown button and nested subtasks cleanly in #file:src/App.css matching our dark green theme.

## 6. QA Audit & Hardening Prompt
Act as a Senior QA & React Engineer. Audit #file:src/App.jsx, #file:src/aiHelper.js, and #file:src/App.css for bugs, accessibility issues, or edge cases.Specifically check:1. What happens if a user deletes a todo while Smart Breakdown is still loading?
2. What happens if a user enters a very long task title (does it overflow the card layout)?
3. Are there any unused imports, dead CSS rules, or missing aria-label / keyboard accessibility attributes?
Fix only genuine bugs or layout overflows cleanly without changing our core features or dark green theme.