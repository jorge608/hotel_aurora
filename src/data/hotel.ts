import andinaImage from '../assets/images.jpeg'
import heroImage from '../assets/images (1).jpeg'
import poolImage from '../assets/images (2).jpeg'
import valleImage from '../assets/images (3).jpeg'
import familiarImage from '../assets/images (4).jpeg'
import restaurantImage from '../assets/images (5).jpeg'
import barImage from '../assets/images (6).jpeg'
import loungeImage from '../assets/images (7).jpeg'
import terraceImage from '../assets/images (8).jpeg'
import spaImage from '../assets/46e774c2.jpg'
import amanecerImage from '../assets/e6d3c7d15ff9133263649c7b33daeb56.jpg'

export type SceneKind = 'fachada' | 'piscina' | 'habitacion' | 'restaurante' | 'spa' | 'terraza'

export interface Room {
  id: string
  name: string
  description: string
  price: number // soles por noche
  capacity: number
  size: number // m²
  amenities: string[]
  scene: SceneKind
  image: string
}

export const ROOMS: Room[] = [
  { id: 'andina', name: 'Habitación Andina', description: 'Cama queen, escritorio y baño con ducha de lluvia. Ideal para viajes cortos.', price: 220, capacity: 2, size: 22, amenities: ['Wi-Fi', 'Calefacción', 'TV 43"'], scene: 'habitacion', image: andinaImage },
  { id: 'valle', name: 'Superior Vista al Valle', description: 'Ventanal con vista a las montañas y rincón de lectura junto a la ventana.', price: 340, capacity: 3, size: 30, amenities: ['Wi-Fi', 'Minibar', 'Balcón'], scene: 'terraza', image: valleImage },
  { id: 'familiar', name: 'Familiar Aurora', description: 'Dos ambientes con dos camas dobles y sala. Pensada para familias de hasta cuatro.', price: 480, capacity: 4, size: 42, amenities: ['Wi-Fi', 'Cocineta', 'Sala'], scene: 'fachada', image: familiarImage },
  { id: 'amanecer', name: 'Suite Amanecer', description: 'Cama king, bañera de hidromasaje y terraza privada orientada al este.', price: 720, capacity: 2, size: 58, amenities: ['Wi-Fi', 'Hidromasaje', 'Terraza privada'], scene: 'spa', image: amanecerImage },
]

export const SERVICES = [
  { title: 'Desayuno andino', text: 'Panes de la casa, frutas de temporada y café de altura, de 6:00 a 10:30.' },
  { title: 'Piscina climatizada', text: 'Abierta todo el año, con terraza y vista al valle.' },
  { title: 'Spa y sauna', text: 'Masajes con aceites locales. Reserva tu turno en recepción.' },
  { title: 'Restaurante', text: 'Cocina regional con productos de huertos cercanos.' },
  { title: 'Traslado al aeropuerto', text: 'Servicio privado con reserva previa de 24 horas.' },
  { title: 'Wi-Fi de fibra óptica', text: 'Conexión estable en habitaciones y áreas comunes.' },
  { title: 'Recepción 24 horas', text: 'Atención a cualquier hora, check-in flexible.' },
  { title: 'Excursiones guiadas', text: 'Rutas culturales y de naturaleza con guías locales.' },
]

export const HERO_IMAGE = heroImage

export const GALLERY: { kind: SceneKind; title: string; image: string }[] = [
  { kind: 'fachada', title: 'Fachada al amanecer', image: heroImage },
  { kind: 'piscina', title: 'Piscina climatizada', image: poolImage },
  { kind: 'habitacion', title: 'Habitación Andina', image: andinaImage },
  { kind: 'restaurante', title: 'Restaurante', image: restaurantImage },
  { kind: 'spa', title: 'Spa y sauna', image: spaImage },
  { kind: 'terraza', title: 'Terraza con vista', image: terraceImage },
  { kind: 'restaurante', title: 'Bar Aurora', image: barImage },
  { kind: 'terraza', title: 'Salón de descanso', image: loungeImage },
]
