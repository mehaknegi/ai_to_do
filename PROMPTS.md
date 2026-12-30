#1 architecture prompt
Act as a Senior Frontend & AI Engineer. I have 45 minutes left to build a clean, single-page React Todo app for a take-home assignment. Keep everything inside `src/App.jsx` and `src/App.css` with no external UI libraries.Give me a concise Markdown plan with:
1. Data model for a todo item (`id`, `text`, `completed`, `subtasks`)
2. 4 small implementation checkpoints:
- Checkpoint 1: Add, toggle, and delete todos
- Checkpoint 2: Filter (All / Active / Completed) + active task counter
- Checkpoint 3: Persist todos in `localStorage`
- Checkpoint 4: A lightweight "Smart Breakdown" button on each todo that splits a task into 3 actionable subtasks (using a clean mock helper function so it works offline without exposed API keys, structured so an LLM API can plug right in)
3. 3 edge cases to test before shipping.