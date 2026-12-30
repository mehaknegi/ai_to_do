# Todo App Plan

## Data Model

```js
{
  id: string,
  text: string,
  completed: boolean,
  subtasks: [
	 {
		id: string,
		text: string,
		completed: boolean
	 }
  ]
}
```

## Implementation Checkpoints

1. **Add, toggle, and delete todos**
	Build the core todo list and input in `src/App.jsx`; style it in `src/App.css`. *(12 min)*

2. **Filter and active task counter**
	Add All / Active / Completed filters and display the number of active tasks. *(8 min)*

3. **Persist todos**
	Load todos from `localStorage` on startup and save changes when the list updates. *(8 min)*

4. **Smart Breakdown**
	Add a button to each todo that calls an offline mock helper and returns three actionable subtasks. Keep the helper's input and output easy to connect to an LLM API later; do not expose API keys. *(12 min)*

Reserve 5 minutes for a final check.

## Edge Cases to Test

- Reject empty or whitespace-only todos.
- Deleting a todo also removes its subtasks.
- Empty, malformed, or outdated `localStorage` data does not crash the app.
