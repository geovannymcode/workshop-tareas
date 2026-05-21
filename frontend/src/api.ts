const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export interface Task {
  id: string
  title: string
  completed: boolean
  createdAt: string
}

export async function fetchTasks(): Promise<Task[]> {
  const response = await fetch(`${API_URL}/tasks`)
  if (!response.ok) {
    throw new Error('Error al cargar tareas')
  }
  return response.json()
}

export async function createTask(title: string): Promise<Task> {
  const response = await fetch(`${API_URL}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  })
  if (!response.ok) {
    throw new Error('Error al crear tarea')
  }
  return response.json()
}

export async function toggleTask(id: string): Promise<Task> {
  const response = await fetch(`${API_URL}/tasks/${id}/toggle`, {
    method: 'PATCH',
  })
  if (!response.ok) {
    throw new Error('Error al actualizar tarea')
  }
  return response.json()
}