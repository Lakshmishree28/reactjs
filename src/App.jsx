import { useState } from 'react'
import './App.css'

function App() {
  const [task, setTask] = useState("")
  const [todo, setTodo] = useState([])

  const addtodo = () => {
    const trimmed = task.trim()
    if (!trimmed) return
    setTodo((data) => [...data, { id: crypto.randomUUID(), text: trimmed }])
    setTask("")
  }

  const deletetodo = (id) => {
    setTodo((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <>
      <div>
        <h1>To-Do</h1>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addtodo}>Add</button>
        <ul>
          {todo.map((t) => (
            <li key={t.id}>
              {t.text}
              <button onClick={() => deletetodo(t.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default App
