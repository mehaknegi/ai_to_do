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