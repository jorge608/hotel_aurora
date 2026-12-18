import { useMemo, useState, type ChangeEvent, type FormEvent } from 'react'
import { type Room } from '../data/hotel'
import { api } from '../services/api'
import type { ApiStatus } from '../App'
import {
  nightsBetween, totalPrice, validateBooking,
  type BookingErrors, type BookingForm, type Reservation,
} from '../lib/booking'

const today = () => new Date().toISOString().slice(0, 10)

interface CreatedReservation {
  id: number
}

export default function Booking({
  rooms,
  roomId,
  onRoomChange,
  apiStatus,
}: {
  rooms: Room[]
  roomId: string
  onRoomChange: (id: string) => void
  apiStatus: ApiStatus
}) {
  const [form, setForm] = useState<Omit<BookingForm, 'roomId'>>({
    name: '', email: '', phone: '', checkIn: '', checkOut: '', guests: 2,
  })
  const [errors, setErrors] = useState<BookingErrors>({})
  const [done, setDone] = useState<Reservation | null>(null)
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const room = rooms.find((r) => r.id === roomId)
  const nights = nightsBetween(form.checkIn, form.checkOut)
  const total = useMemo(() => (room ? totalPrice(room, nights) : 0), [room, nights])

  const set = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target
    setForm((f) => ({ ...f, [name]: type === 'number' ? Number(value) : value }))
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const found = validateBooking({ ...form, roomId }, room, today())
    setErrors(found)
    if (Object.keys(found).length > 0) return
    if (apiStatus !== 'ready' || !room || !/^\d+$/.test(room.id)) {
      setSubmitError('No se pudo conectar con MySQL. Intenta nuevamente cuando el servidor esté disponible.')
      return
    }

    setSubmitting(true)
    setSubmitError('')

    try {
      const created = await api.create<CreatedReservation>('reservas', {
        cliente_nombre: form.name,
        cliente_email: form.email,
        cliente_telefono: form.phone,
        habitacion_id: Number(room.id),
        fecha_entrada: form.checkIn,
        fecha_salida: form.checkOut,
        total,
        estado: 'pendiente',
      })

      window.dispatchEvent(new Event('reservations:changed'))

      setDone({
        ...form,
        roomId,
        code: `AUR-${created.id}`,
        nights,
        total,
        createdAt: new Date().toISOString(),
      })
    } catch (error) {
      setSubmitError(error instanceof Error
        ? `La reserva no pudo registrarse en MySQL: ${error.message}`
        : 'La reserva no pudo registrarse en MySQL.')
    } finally {
      setSubmitting(false)
    }
  }

  const err = (k: keyof BookingForm) => errors[k] && <span className="error" role="alert">{errors[k]}</span>

  if (done) {
    return (
      <section id="reservas" className="section booking">
        <h2>Reserva confirmada</h2>
        <p className="lead">
          Código <strong>{done.code}</strong>: {room?.name}, {done.nights} noche(s) del {done.checkIn} al {done.checkOut}.
          Total S/ {done.total.toLocaleString('es-PE')}. Enviaremos los detalles a {done.email}.
        </p>
        <div className="actions">
          <button className="btn" onClick={() => setDone(null)}>Hacer otra reserva</button>
          <a className="btn btn-ghost btn-ghost-dark" href="#reservas-lista">Ver todas las reservas</a>
        </div>
      </section>
    )
  }

  return (
    <section id="reservas" className="section booking">
      <span className="eyebrow">Reserva segura</span>
      <h2>Tu próxima estancia está a un paso</h2>
      <p className="lead">Completa tus datos y confirma el total antes de enviar tu solicitud.</p>
      {apiStatus === 'fallback' && (
        <p className="save-notice" role="status">No se pudo conectar con MySQL. La reserva no se puede registrar hasta que el servidor esté disponible.</p>
      )}
      {submitError && <p className="save-notice" role="alert">{submitError}</p>}
      <form onSubmit={submit} noValidate className="form">
        <label>Nombre completo<input name="name" value={form.name} onChange={set} autoComplete="name" />{err('name')}</label>
        <label>Correo<input name="email" type="email" value={form.email} onChange={set} autoComplete="email" />{err('email')}</label>
        <label>Teléfono<input name="phone" type="tel" value={form.phone} onChange={set} autoComplete="tel" />{err('phone')}</label>
        <label>Habitación
          <select value={roomId} onChange={(e) => onRoomChange(e.target.value)}>
            {rooms.map((r) => <option key={r.id} value={r.id}>{r.name} (S/ {r.price})</option>)}
          </select>
        </label>
        <label>Llegada<input name="checkIn" type="date" min={today()} value={form.checkIn} onChange={set} />{err('checkIn')}</label>
        <label>Salida<input name="checkOut" type="date" min={form.checkIn || today()} value={form.checkOut} onChange={set} />{err('checkOut')}</label>
        <label>Huéspedes<input name="guests" type="number" min={1} max={room?.capacity ?? 4} value={form.guests} onChange={set} />{err('guests')}</label>
        <div className="summary" aria-live="polite">
          {nights > 0 && room
            ? <>{nights} noche(s) × S/ {room.price} = <strong>S/ {total.toLocaleString('es-PE')}</strong></>
            : 'Elige las fechas para ver el total.'}
        </div>
        <button className="btn" type="submit" disabled={apiStatus !== 'ready' || submitting}>
          {submitting ? 'Registrando...' : 'Confirmar reserva'}
        </button>
      </form>
      <p className="meta">
        <a href="#reservas-lista">Ver todas las reservas</a>
      </p>
    </section>
  )
}