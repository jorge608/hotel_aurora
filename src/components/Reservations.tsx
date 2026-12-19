import { useCallback, useEffect, useState } from 'react'
import { api } from '../services/api'
import { mapDbReservation, type DbReservation, type Reservation } from '../lib/booking'
import type { Room } from '../data/hotel'
import type { ApiStatus } from '../App'

export default function Reservations({
  rooms,
  apiStatus,
}: {
  rooms: Room[]
  apiStatus: ApiStatus
}) {
  const [list, setList] = useState<Reservation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const roomName = useCallback(
    (id: string) => rooms.find((r) => r.id === id)?.name ?? `Habitación #${id}`,
    [rooms],
  )

  const refresh = useCallback(() => {
    if (apiStatus !== 'ready') {
      setLoading(false)
      setList([])
      return
    }
    setLoading(true)
    setError('')
    api.getAll<DbReservation[]>('reservas')
      .then((data) => {
        const rows = Array.isArray(data) ? data : []
        setList(rows.map((row) => mapDbReservation(row, roomName(String(row.habitacion_id)))))
      })
      .catch((err) => {
        console.error('Error cargando reservas:', err)
        setError('No se pudieron cargar las reservas desde MySQL.')
      })
      .finally(() => setLoading(false))
  }, [apiStatus, roomName])

  useEffect(() => {
    refresh()
    const onChanged = () => refresh()
    window.addEventListener('reservations:changed', onChanged)
    return () => window.removeEventListener('reservations:changed', onChanged)
  }, [refresh])

  return (
    <section id="reservas-lista" className="section reservations">
      <span className="eyebrow">Tu historial</span>
      <h2>Mis reservas</h2>
      <p className="lead">Reservas registradas en el sistema.</p>

      {apiStatus === 'fallback' && (
        <p className="save-notice" role="status">
          No se pudo conectar con MySQL. La lista de reservas no está disponible.
        </p>
      )}

      {error && <p className="save-notice" role="alert">{error}</p>}

      {loading && apiStatus === 'ready' && <p className="meta">Cargando reservas…</p>}

      {!loading && apiStatus === 'ready' && list.length === 0 && (
        <p className="meta">Todavía no hay reservas. ¡Haz la tuya!</p>
      )}

      {list.length > 0 && (
        <ul className="reservations-list">
          {list.map((r) => (
            <li key={r.code} className="reservation-card">
              <div className="reservation-head">
                <strong>{r.code}</strong>
                <span className="reservation-total">S/ {r.total.toLocaleString('es-PE')}</span>
              </div>
              <p className="reservation-name">{roomName(r.roomId)}</p>
              <p className="meta">
                {r.checkIn} → {r.checkOut} · {r.nights} noche(s)
              </p>
              <p className="meta">{r.name} · {r.email}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}