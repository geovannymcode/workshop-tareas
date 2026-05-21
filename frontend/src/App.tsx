import { useState, useEffect } from 'react'
import { type Task, fetchTasks, createTask, toggleTask } from './api'
import './App.css'

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [newTitle, setNewTitle] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadTasks()
  }, [])

  async function loadTasks() {
    try {
      setLoading(true)
      const data = await fetchTasks()
      setTasks(data)
      setError(null)
    } catch (err) {
      setError('No se pudieron cargar las tareas. ¿Está corriendo el backend?')
    } finally {
      setLoading(false)
    }
  }

  async function handleCreate() {
    if (!newTitle.trim()) return
    try {
      const created = await createTask(newTitle)
      setTasks([...tasks, created])
      setNewTitle('')
    } catch (err) {
      setError('Error al crear la tarea')
    }
  }

  async function handleToggle(id: string) {
    try {
      const updated = await toggleTask(id)
      setTasks(tasks.map((t) => (t.id === id ? updated : t)))
    } catch (err) {
      setError('Error al actualizar la tarea')
    }
  }

  return (
    <div className="container">
      <h1>Mis Tareas</h1>

      <div className="form">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="¿Qué tienes que hacer?"
          onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
        />
        <button onClick={handleCreate}>Agregar</button>
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {loading ? (
        <p className="empty">Cargando...</p>
      ) : tasks.length === 0 ? (
        <p className="empty">No tienes tareas. ¡Crea la primera!</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li
              key={task.id}
              className={`task-item ${task.completed ? 'completed' : ''}`}
            >
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => handleToggle(task.id)}
              />
              <span className="task-title">{task.title}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default App