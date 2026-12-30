import { useEffect, useState } from 'react'
import { breakDownTask } from './aiHelper.js'
import './App.css'

const TODO_STORAGE_KEY = 'ai-todo-sprint-items'

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const savedTodos = localStorage.getItem(TODO_STORAGE_KEY)
      if (!savedTodos) return []

      const parsedTodos = JSON.parse(savedTodos)
      if (!Array.isArray(parsedTodos)) return []

      return parsedTodos
        .filter(
          (todo) =>
            todo &&
            typeof todo.id === 'string' &&
            typeof todo.text === 'string' &&
            typeof todo.completed === 'boolean',
        )
        .map((todo) => ({
          ...todo,
          subtasks: Array.isArray(todo.subtasks)
            ? todo.subtasks.filter(
                (subtask) =>
                  subtask &&
                  typeof subtask.id === 'string' &&
                  typeof subtask.text === 'string' &&
                  typeof subtask.completed === 'boolean',
              )
            : [],
        }))
    } catch {
      return []
    }
  })
  const [newTodo, setNewTodo] = useState('')
  const [filter, setFilter] = useState('all')
  const [breakingDownIds, setBreakingDownIds] = useState(() => new Set())
  const activeCount = todos.filter((todo) => !todo.completed).length
  const visibleTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  useEffect(() => {
    try {
      localStorage.setItem(TODO_STORAGE_KEY, JSON.stringify(todos))
    } catch {
      // Storage can be unavailable or full; keep the in-memory todo list usable.
    }
  }, [todos])

  function addTodo(event) {
    event.preventDefault()
    const text = newTodo.trim()

    if (!text) return

    setTodos((currentTodos) => [
      ...currentTodos,
      { id: crypto.randomUUID(), text, completed: false, subtasks: [] },
    ])
    setNewTodo('')
  }

  function toggleTodo(todoId) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === todoId ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  function deleteTodo(todoId) {
    setTodos((currentTodos) =>
      currentTodos.filter((todo) => todo.id !== todoId),
    )
  }

  async function handleBreakdown(todoId, taskText) {
    setBreakingDownIds((currentIds) => new Set(currentIds).add(todoId))

    try {
      const subtaskTexts = await breakDownTask(taskText)
      setTodos((currentTodos) =>
        currentTodos.map((todo) =>
          todo.id === todoId && todo.subtasks.length === 0
            ? {
                ...todo,
                subtasks: subtaskTexts.map((text) => ({
                  id: crypto.randomUUID(),
                  text,
                  completed: false,
                })),
              }
            : todo,
        ),
      )
    } finally {
      setBreakingDownIds((currentIds) => {
        const nextIds = new Set(currentIds)
        nextIds.delete(todoId)
        return nextIds
      })
    }
  }

  function toggleSubtask(todoId, subtaskId) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === todoId
          ? {
              ...todo,
              subtasks: todo.subtasks.map((subtask) =>
                subtask.id === subtaskId
                  ? { ...subtask, completed: !subtask.completed }
                  : subtask,
              ),
            }
          : todo,
      ),
    )
  }

  return (
    <main className="todo-page">
      <section className="todo-app" aria-labelledby="todo-title">
        <p className="eyebrow">A LITTLE MORE FOCUS</p>
        <h1 id="todo-title">Today<span>.</span></h1>
        <p className="intro">Make room for what matters.</p>

        <form className="todo-form" onSubmit={addTodo}>
          <label className="visually-hidden" htmlFor="new-todo">
            Add a task
          </label>
          <input
            id="new-todo"
            type="text"
            value={newTodo}
            onChange={(event) => setNewTodo(event.target.value)}
            placeholder="What needs doing?"
            autoComplete="off"
          />
          <button type="submit" aria-label="Add task">
            <span aria-hidden="true">+</span>
          </button>
        </form>

        <div className="todo-toolbar">
          <div className="todo-filters" role="group" aria-label="Filter tasks">
            {['all', 'active', 'completed'].map((filterOption) => (
              <button
                className={filter === filterOption ? 'filter-button selected' : 'filter-button'}
                type="button"
                key={filterOption}
                onClick={() => setFilter(filterOption)}
                aria-pressed={filter === filterOption}
              >
                {filterOption[0].toUpperCase() + filterOption.slice(1)}
              </button>
            ))}
          </div>
          <p className="active-count" aria-live="polite">
            {activeCount} {activeCount === 1 ? 'item' : 'items'} left
          </p>
        </div>

        {visibleTodos.length > 0 ? (
          <ul className="todo-list">
            {visibleTodos.map((todo) => (
              <li className="todo-item" key={todo.id}>
                <div className="todo-row">
                  <label className="todo-label">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                    />
                    <span className="checkbox-mark" aria-hidden="true" />
                    <span className={todo.completed ? 'todo-text completed' : 'todo-text'}>
                      {todo.text}
                    </span>
                  </label>
                  <button
                    className="delete-button"
                    type="button"
                    onClick={() => deleteTodo(todo.id)}
                    aria-label={`Delete ${todo.text}`}
                    title="Delete task"
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                </div>
                <div className="todo-item-actions">
                  <button
                    className="smart-breakdown-button"
                    type="button"
                    onClick={() => handleBreakdown(todo.id, todo.text)}
                    disabled={breakingDownIds.has(todo.id) || todo.subtasks.length > 0}
                    aria-busy={breakingDownIds.has(todo.id)}
                  >
                    {breakingDownIds.has(todo.id)
                      ? 'Breaking down...'
                      : 'Smart Breakdown'}
                  </button>
                </div>
                {todo.subtasks.length > 0 && (
                  <ul className="subtask-list" aria-label={`Subtasks for ${todo.text}`}>
                    {todo.subtasks.map((subtask) => (
                      <li className="subtask-item" key={subtask.id}>
                        <label className="todo-label subtask-label">
                          <input
                            type="checkbox"
                            checked={subtask.completed}
                            onChange={() => toggleSubtask(todo.id, subtask.id)}
                          />
                          <span className="checkbox-mark" aria-hidden="true" />
                          <span className={subtask.completed ? 'todo-text completed' : 'todo-text'}>
                            {subtask.text}
                          </span>
                        </label>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty-state">
            {todos.length === 0
              ? 'Your list is clear. Add a task to begin.'
              : `No ${filter} tasks to show.`}
          </p>
        )}
      </section>
    </main>
  )
}

export default App
