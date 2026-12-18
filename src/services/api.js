const API_URL = 'http://localhost:3001/api';

export const api = {
  getAll: async (recurso) => {
    const res = await fetch(`${API_URL}/${recurso}`);
    if (!res.ok) throw new Error(`Error al obtener ${recurso}`);
    return res.json();
  },
  create: async (recurso, data) => {
    const res = await fetch(`${API_URL}/${recurso}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`Error al crear en ${recurso}`);
    return res.json();
  },
  update: async (recurso, id, data) => {
    const res = await fetch(`${API_URL}/${recurso}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`Error al actualizar en ${recurso}`);
    return res.json();
  },
  remove: async (recurso, id) => {
    const res = await fetch(`${API_URL}/${recurso}/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error(`Error al eliminar en ${recurso}`);
    return res.json();
  },
};