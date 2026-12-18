import { useEffect, useState } from 'react'
import Booking from './components/Booking'
import Reservations from './components/Reservations'
import { Footer, Gallery, Header, Hero, Rooms, Services, TrustStrip } from './components/Sections'
import { ROOMS, type Room } from './data/hotel'
import { api } from './services/api'

interface DatabaseRoom {
  id: number
  numero: string
  tipo: string
  descripcion: string | null
  precio_noche: number | string
  capacidad: number | string
  estado: string
  imagen_url: string | null
}

export type ApiStatus = 'loading' | 'ready' | 'fallback'

export default function App() {
  const [roomId, setRoomId] = useState(ROOMS[0].id)
  const [rooms, setRooms] = useState<Room[]>(ROOMS)
  const [apiStatus, setApiStatus] = useState<ApiStatus>('loading')

  useEffect(() => {
    let active = true

    api.getAll<DatabaseRoom[]>('habitaciones')
      .then((data) => {
        if (!active) return
        if (!Array.isArray(data) || data.length === 0) {
          setApiStatus('fallback')
          return
        }

        const mappedRooms: Room[] = data.map((item, index) => ({
          id: String(item.id),
          name: item.tipo,
          description: item.descripcion || ROOMS[index % ROOMS.length].description,
          price: Number(item.precio_noche),
          capacity: Number(item.capacidad) || 2,
          size: ROOMS[index % ROOMS.length].size,
          amenities: ROOMS[index % ROOMS.length].amenities,
          scene: ROOMS[index % ROOMS.length].scene,
          image: item.imagen_url || ROOMS[index % ROOMS.length].image,
        }))

        setRooms(mappedRooms)
        setRoomId(String(data[0].id))
        setApiStatus('ready')
      })
      .catch((err) => {
        console.error('Error conectando con MySQL desde App.tsx:', err)
        if (active) setApiStatus('fallback')
      })

    return () => {
      active = false
    }
  }, [])

  const reserve = (room: Room) => {
    setRoomId(room.id)
    document.getElementById('reservas')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Rooms rooms={rooms} onReserve={reserve} />
        <Services />
        <Gallery />
        <Booking
          rooms={rooms}
          roomId={roomId}
          onRoomChange={setRoomId}
          apiStatus={apiStatus}
        />
        <Reservations rooms={rooms} apiStatus={apiStatus} />
      </main>
      <Footer />
    </>
  )
}