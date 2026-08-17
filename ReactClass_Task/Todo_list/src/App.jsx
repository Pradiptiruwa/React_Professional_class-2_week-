import { useState } from 'react'

function App() {
  const [tasks, setTasks] = useState([])
  const [taskText, setTaskText] = useState('')

  function addTask(event) {
    event.preventDefault()
    const text = taskText.trim()

    if (!text) return

    setTasks([...tasks, { id: Date.now(), text, completed: false }])
    setTaskText('')
  }

  function toggleTask(id) {
    setTasks(tasks.map((task) => (
      task.id === id ? { ...task, completed: !task.completed } : task
    )))
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const remainingTasks = tasks.filter((task) => !task.completed).length

  return (
    <main className="todo-app">
      <section className="todo-card" aria-labelledby="todo-heading">
        <h1 id="todo-heading">My To-Do List</h1>
        <p className="subtitle">Stay organized, one task at a time.</p>

        <form className="task-form" onSubmit={addTask}>
          <label className="visually-hidden" htmlFor="new-task">New task</label>
          <input
            id="new-task"
            value={taskText}
            onChange={(event) => setTaskText(event.target.value)}
            placeholder="What do you need to do?"
          />
          <button type="submit">Add</button>
        </form>

        {tasks.length === 0 ? (
          <p className="empty-message">No tasks yet. Add your first task above!</p>
        ) : (
          <ul className="task-list">
            {tasks.map((task) => (
              <li className="task-item" key={task.id}>
                <label className={task.completed ? 'completed' : ''}>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                  />
                  <span>{task.text}</span>
                </label>
                <button
                  className="delete-button"
                  type="button"
                  onClick={() => deleteTask(task.id)}
                  aria-label={`Delete ${task.text}`}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}

        <p className="task-count">
          {remainingTasks} {remainingTasks === 1 ? 'task' : 'tasks'} remaining
        </p>
      </section>
    </main>
  )
}

export default App
