import React, { useEffect, useState } from 'react';
import { api } from '../services/api';

const tabs = [
  { id: 'habitaciones', label: 'Habitaciones', color: 'linear-gradient(135deg, #ff6b6b, #feca57)' },
  { id: 'servicios', label: 'Servicios', color: 'linear-gradient(135deg, #48dbfb, #1dd1a1)' },
  { id: 'bar', label: 'Bar & Cocteles', color: 'linear-gradient(135deg, #ff9ff3, #f368e0)' },
  { id: 'reservas', label: 'Reservas', color: 'linear-gradient(135deg, #5f27cd, #341f97)' },
];

export default function HotelAuroraCRUD() {
  const [activeTab, setActiveTab] = useState('habitaciones');
  const [items, setItems] = useState([]);
  const [habitaciones, setHabitaciones] = useState([]);
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(true);

  const cargarDatos = async (tab) => {
    try {
      const data = await api.getAll(tab);
      setItems(data);
      if (tab === 'reservas') {
        const habs = await api.getAll('habitaciones');
        setHabitaciones(habs);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const data = await api.getAll(activeTab);
        if (cancelled) return;
        setItems(data);
        if (activeTab === 'reservas') {
          const habs = await api.getAll('habitaciones');
          if (!cancelled) setHabitaciones(habs);
        }
      } catch (err) {
        console.error(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [activeTab]);

  const handleTabChange = (tabId) => {
    setForm({});
    setLoading(true);
    setActiveTab(tabId);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.create(activeTab, form);
      setForm({});
      cargarDatos(activeTab);
    } catch (err) {
      alert('Error al guardar: ' + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar este registro?')) return;
    try {
      await api.remove(activeTab, id);
      cargarDatos(activeTab);
    } catch (err) {
      alert('Error al eliminar: ' + err.message);
    }
  };

  const currentTabColor = tabs.find((t) => t.id === activeTab)?.color;

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(120deg, #ff9a9e 0%, #fad0c4 25%, #a18cd1 60%, #fbc2eb 100%)',
      padding: '2rem',
      fontFamily: 'system-ui, sans-serif',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <header style={{
          background: 'rgba(255,255,255,0.25)',
          backdropFilter: 'blur(12px)',
          borderRadius: '20px',
          padding: '1.5rem 2rem',
          marginBottom: '2rem',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          textAlign: 'center',
        }}>
          <h1 style={{ margin: 0, color: '#fff', fontSize: '2.5rem', textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>
            Hotel Aurora — Panel CRUD
          </h1>
          <p style={{ color: '#fff', margin: '0.5rem 0 0', fontWeight: 500 }}>
            Gestiona habitaciones, servicios, bar y reservas en tiempo real
          </p>
        </header>

        {/* Navegación por pestañas */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem', justifyContent: 'center' }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              style={{
                padding: '0.8rem 1.8rem',
                border: 'none',
                borderRadius: '50px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '1rem',
                color: '#fff',
                background: activeTab === tab.id ? tab.color : 'rgba(255,255,255,0.35)',
                boxShadow: activeTab === tab.id ? '0 8px 20px rgba(0,0,0,0.2)' : 'none',
                transform: activeTab === tab.id ? 'scale(1.05)' : 'scale(1)',
                transition: 'all 0.2s ease',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Formulario para ingresar datos */}
        <form onSubmit={handleSubmit} style={{
          background: 'rgba(255,255,255,0.9)',
          borderRadius: '20px',
          padding: '1.5rem',
          marginBottom: '2rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        }}>
          {activeTab === 'habitaciones' && (
            <>
              <input required placeholder="Número (ej. 301)" value={form.numero || ''} onChange={(e) => setForm({ ...form, numero: e.target.value })} />
              <input required placeholder="Tipo (ej. Suite)" value={form.tipo || ''} onChange={(e) => setForm({ ...form, tipo: e.target.value })} />
              <input required type="number" step="0.01" placeholder="Precio noche" value={form.precio_noche || ''} onChange={(e) => setForm({ ...form, precio_noche: e.target.value })} />
              <input required type="number" placeholder="Capacidad" value={form.capacidad || ''} onChange={(e) => setForm({ ...form, capacidad: e.target.value })} />
              <input placeholder="URL imagen real" value={form.imagen_url || ''} onChange={(e) => setForm({ ...form, imagen_url: e.target.value })} />
              <input placeholder="Descripción" value={form.descripcion || ''} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} />
            </>
          )}

          {activeTab === 'servicios' && (
            <>
              <input required placeholder="Nombre del servicio" value={form.nombre || ''} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
              <input required type="number" step="0.01" placeholder="Precio" value={form.precio || ''} onChange={(e) => setForm({ ...form, precio: e.target.value })} />
              <input placeholder="Horario (ej. 09:00 - 21:00)" value={form.horario || ''} onChange={(e) => setForm({ ...form, horario: e.target.value })} />
              <input placeholder="URL imagen real" value={form.imagen_url || ''} onChange={(e) => setForm({ ...form, imagen_url: e.target.value })} />
              <input placeholder="Descripción" value={form.descripcion || ''} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} />
            </>
          )}

          {activeTab === 'bar' && (
            <>
              <input required placeholder="Nombre del producto" value={form.nombre || ''} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
              <select value={form.categoria || 'Coctel'} onChange={(e) => setForm({ ...form, categoria: e.target.value })}>
                <option value="Coctel">Coctel</option>
                <option value="Bebida">Bebida</option>
                <option value="Snack">Snack</option>
                <option value="Vino">Vino</option>
                <option value="Sin Alcohol">Sin Alcohol</option>
              </select>
              <input required type="number" step="0.01" placeholder="Precio" value={form.precio || ''} onChange={(e) => setForm({ ...form, precio: e.target.value })} />
              <input placeholder="URL imagen real" value={form.imagen_url || ''} onChange={(e) => setForm({ ...form, imagen_url: e.target.value })} />
              <input placeholder="Descripción" value={form.descripcion || ''} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} />
            </>
          )}

          {activeTab === 'reservas' && (
            <>
              <input required placeholder="Nombre del cliente" value={form.cliente_nombre || ''} onChange={(e) => setForm({ ...form, cliente_nombre: e.target.value })} />
              <input required type="email" placeholder="Email" value={form.cliente_email || ''} onChange={(e) => setForm({ ...form, cliente_email: e.target.value })} />
              <input placeholder="Teléfono" value={form.cliente_telefono || ''} onChange={(e) => setForm({ ...form, cliente_telefono: e.target.value })} />
              <select required value={form.habitacion_id || ''} onChange={(e) => setForm({ ...form, habitacion_id: e.target.value })}>
                <option value="">Selecciona habitación</option>
                {habitaciones.map((h) => (
                  <option key={h.id} value={h.id}>#{h.numero} - {h.tipo} (${h.precio_noche})</option>
                ))}
              </select>
              <input required type="date" value={form.fecha_entrada || ''} onChange={(e) => setForm({ ...form, fecha_entrada: e.target.value })} />
              <input required type="date" value={form.fecha_salida || ''} onChange={(e) => setForm({ ...form, fecha_salida: e.target.value })} />
              <input required type="number" step="0.01" placeholder="Total $" value={form.total || ''} onChange={(e) => setForm({ ...form, total: e.target.value })} />
            </>
          )}

          <button type="submit" style={{
            background: currentTabColor,
            color: '#fff',
            border: 'none',
            borderRadius: '10px',
            padding: '0.7rem 1.2rem',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}>
            + Agregar
          </button>
        </form>

        {/* Tarjetas con imágenes reales */}
        {loading ? (
          <p style={{ textAlign: 'center', color: '#fff', fontSize: '1.2rem' }}>Cargando datos...</p>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
            gap: '1.5rem',
          }}>
            {items.map((item) => (
              <div key={item.id} style={{
                background: '#fff',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 10px 25px rgba(0,0,0,0.12)',
                display: 'flex',
                flexDirection: 'column',
              }}>
                {item.imagen_url && (
                  <img
                    src={item.imagen_url}
                    alt={item.nombre || item.tipo}
                    style={{ width: '100%', height: '190px', objectFit: 'cover' }}
                  />
                )}
                <div style={{ padding: '1.2rem', flex: 1 }}>
                  <h3 style={{ margin: '0 0 0.5rem', color: '#222' }}>
                    {activeTab === 'habitaciones' && `Hab. ${item.numero} — ${item.tipo}`}
                    {activeTab === 'servicios' && item.nombre}
                    {activeTab === 'bar' && item.nombre}
                    {activeTab === 'reservas' && item.cliente_nombre}
                  </h3>
                  <p style={{ margin: '0 0 0.8rem', color: '#555', fontSize: '0.9rem' }}>
                    {activeTab === 'reservas'
                      ? `Habitación #${item.habitacion_numero} (${item.habitacion_tipo}) • ${item.fecha_entrada?.slice(0, 10)} al ${item.fecha_salida?.slice(0, 10)}`
                      : item.descripcion}
                  </p>
                  <strong style={{ color: '#e84393', fontSize: '1.1rem' }}>
                    ${item.precio_noche ?? item.precio ?? item.total}
                  </strong>
                </div>
                <button
                  onClick={() => handleDelete(item.id)}
                  style={{
                    background: '#ff4757',
                    color: '#fff',
                    border: 'none',
                    padding: '0.7rem',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                  }}
                >
                  Eliminar
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}