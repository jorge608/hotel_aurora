export interface BookingForm {
  name: string
  email: string
  phone: string
  checkIn: string
  checkOut: string
  guests: number
  roomId: string
}

export type BookingErrors = Partial<Record<keyof BookingForm, string>>

export interface Reservation {
  code: string
  name: string
  email: string
  phone: string
  checkIn: string
  checkOut: string
  guests: number
  roomId: string
  nights: number
  total: number
  createdAt: string
}

/** Reserva tal como la devuelve MySQL (tabla `reservas`) */
export interface DbReservation {
  id: number
  cliente_nombre: string
  cliente_email: string
  cliente_telefono: string
  habitacion_id: number
  fecha_entrada: string
  fecha_salida: string
  total: number | string
  estado: string
  created_at?: string
}

export const nightsBetween = (checkIn: string, checkOut: string): number => {
  if (!checkIn || !checkOut) return 0
  const a = new Date(checkIn).getTime()
  const b = new Date(checkOut).getTime()
  if (Number.isNaN(a) || Number.isNaN(b)) return 0
  return Math.max(0, Math.round((b - a) / 86_400_000))
}

export const totalPrice = (room: { price: number }, nights: number): number =>
  room.price * Math.max(0, nights)

export const validateBooking = (
  form: BookingForm,
  room: { capacity: number } | undefined,
  today: string,
): BookingErrors => {
  const e: BookingErrors = {}
  if (form.name.trim().length < 3) e.name = 'Ingresa tu nombre completo.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Correo inválido.'
  if (!/^[\d\s+()-]{6,}$/.test(form.phone)) e.phone = 'Teléfono inválido.'
  if (!form.checkIn) e.checkIn = 'Elige la fecha de llegada.'
  else if (form.checkIn < today) e.checkIn = 'La llegada no puede ser en el pasado.'
  if (!form.checkOut) e.checkOut = 'Elige la fecha de salida.'
  else if (form.checkOut <= form.checkIn) e.checkOut = 'La salida debe ser posterior a la llegada.'
  if (!Number.isFinite(form.guests) || form.guests < 1) e.guests = 'Mínimo 1 huésped.'
  else if (room && form.guests > room.capacity) e.guests = `Máximo ${room.capacity} huéspedes.`
  return e
}

/** Convierte una fila de MySQL en el shape `Reservation` que usa la UI */
export const mapDbReservation = (row: DbReservation, _roomName = 'Habitación'): Reservation => {
  const nights = nightsBetween(row.fecha_entrada, row.fecha_salida)
  return {
    code: `AUR-${row.id}`,
    name: row.cliente_nombre,
    email: row.cliente_email,
    phone: row.cliente_telefono,
    checkIn: row.fecha_entrada,
    checkOut: row.fecha_salida,
    guests: 1,
    roomId: String(row.habitacion_id),
    nights,
    total: Number(row.total),
    createdAt: row.created_at ?? new Date().toISOString(),
  }
}