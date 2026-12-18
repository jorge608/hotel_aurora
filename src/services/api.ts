const API_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:3001/api').replace(/\/$/, '')

async function request<T>(resource: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}/${resource}`, options)
  const body = await response.json().catch(() => null)

  if (!response.ok) {
    const message = body && typeof body.error === 'string' ? body.error : `Error HTTP ${response.status}`
    throw new Error(message)
  }

  return body as T
}

export const api = {
  getAll<T>(resource: string): Promise<T> {
    return request<T>(resource)
  },
  create<T>(resource: string, data: unknown): Promise<T> {
    return request<T>(resource, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
  },
  update<T>(resource: string, id: string | number, data: unknown): Promise<T> {
    return request<T>(`${resource}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
  },
  remove<T>(resource: string, id: string | number): Promise<T> {
    return request<T>(`${resource}/${id}`, { method: 'DELETE' })
  },
}
