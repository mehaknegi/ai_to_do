import { useState } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [newTodo, setNewTodo] = useState('')
  const [filter, setFilter] = useState('all')
  const activeCount = todos.filter((todo) => !todo.completed).length
  const visibleTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  function addTodo(event) {
    event.preventDefault()
    const text = newTodo.trim()

    if (!text) return

    setTodos((currentTodos) => [
      ...currentTodos,
      { id: crypto.randomUUID(), text, completed: false },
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
          <div className="todo-filters" aria-label="Filter tasks">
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
