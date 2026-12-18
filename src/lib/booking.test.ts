import { describe, expect, it } from 'vitest'
import { ROOMS } from '../data/hotel'
import { nightsBetween, totalPrice, validateBooking, type BookingForm } from './booking'

const base: BookingForm = {
  name: 'Ana Quispe', email: 'ana@correo.com', phone: '987654321',
  roomId: 'andina', checkIn: '2027-01-10', checkOut: '2027-01-13', guests: 2,
}
const room = ROOMS[0]

describe('reservas', () => {
  it('calcula noches y total', () => {
    expect(nightsBetween('2027-01-10', '2027-01-13')).toBe(3)
    expect(totalPrice(room, 3)).toBe(660)
  })
  it('rechaza salida anterior a llegada', () => {
    expect(nightsBetween('2027-01-13', '2027-01-10')).toBe(0)
    expect(validateBooking({ ...base, checkOut: '2027-01-09' }, room, '2027-01-01').checkOut).toBeDefined()
  })
  it('acepta una reserva válida', () => {
    expect(validateBooking(base, room, '2027-01-01')).toEqual({})
  })
  it('valida correo y capacidad', () => {
    const e = validateBooking({ ...base, email: 'mal', guests: 5 }, room, '2027-01-01')
    expect(e.email).toBeDefined()
    expect(e.guests).toBeDefined()
  })
})
