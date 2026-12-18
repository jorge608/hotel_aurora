import { useState } from 'react'
import { GALLERY, HERO_IMAGE, SERVICES, type Room } from '../data/hotel'

const money = (n: number) => `S/ ${n.toLocaleString('es-PE')}`

export function Header() {
  return (
    <header className="topbar">
      <a className="brand" href="#inicio"><span>Hotel</span> Aurora</a>
      <nav aria-label="Principal">
        <a href="#habitaciones">Habitaciones</a>
        <a href="#servicios">Servicios</a>
        <a href="#galeria">Galería</a>
        <a href="#reservas-lista">Mis reservas</a>
        <a className="btn btn-small" href="#reservas">Reservar</a>
      </nav>
    </header>
  )
}

export function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-bg"><img src={HERO_IMAGE} alt="Hotel Aurora junto al mar al atardecer" /></div>
      <div className="hero-copy">
        <span className="eyebrow">Reserva directa · Mejor tarifa garantizada</span>
        <h1>Tu estancia empieza aquí</h1>
        <p>Habitaciones con diseño, piscina climatizada y desayuno incluido. Reserva en línea en menos de un minuto.</p>
        <div className="actions">
          <a className="btn" href="#reservas">Reservar ahora</a>
          <a className="btn btn-ghost" href="#habitaciones">Ver habitaciones</a>
          <a className="btn btn-ghost" href="#reservas-lista">Ver todas las reservas</a>
        </div>
      </div>
    </section>
  )
}

export function TrustStrip() {
  return (
    <div className="trust-strip" aria-label="Beneficios de reserva directa">
      <span><b>Mejor tarifa</b> al reservar aquí</span>
      <span><b>Desayuno incluido</b> todas las mañanas</span>
      <span><b>Atención 24/7</b> durante tu estancia</span>
    </div>
  )
}

export function Rooms({ rooms, onReserve }: { rooms: Room[]; onReserve: (room: Room) => void }) {
  return (
    <section id="habitaciones" className="section">
      <h2>Habitaciones</h2>
      <p className="lead">Precio por noche, desayuno incluido.</p>
      <div className="rooms">
        {rooms.map((r) => (
          <article key={r.id} className="room">
            <div className="room-img"><img src={r.image} alt={r.name} loading="lazy" /></div>
            <div className="room-body">
              <h3>{r.name}</h3>
              <p>{r.description}</p>
              <p className="meta">{r.size} m² · hasta {r.capacity} huéspedes</p>
              <ul className="tags">{r.amenities.map((a) => <li key={a}>{a}</li>)}</ul>
              <div className="room-foot">
                <strong>{money(r.price)}<small> / noche</small></strong>
                <button className="btn btn-small" onClick={() => onReserve(r)}>Reservar</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Services() {
  return (
    <section id="servicios" className="section dark">
      <span className="eyebrow eyebrow-light">Todo incluido en tu estancia</span>
      <h2>Servicios pensados para que solo te preocupes por disfrutar</h2>
      <p className="lead">Descanso, bienestar y atención personal durante las 24 horas.</p>
      <dl className="services">
        {SERVICES.map((s) => (
          <div key={s.title}>
            <dt>{s.title}</dt>
            <dd>{s.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section id="galeria" className="section">
      <h2>Galería</h2>
      <p className="lead">Toca una imagen para verla en grande.</p>
      <div className="gallery">
        {GALLERY.map((g, i) => (
          <button key={g.title} className={`shot shot-${i}`} onClick={() => setOpen(i)} aria-label={`Ampliar: ${g.title}`}>
            <img src={g.image} alt={g.title} loading="lazy" />
            <span>{g.title}</span>
          </button>
        ))}
      </div>
      {open !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={GALLERY[open].title}
          onClick={() => setOpen(null)} onKeyDown={(e) => e.key === 'Escape' && setOpen(null)}>
          <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
            <img src={GALLERY[open].image} alt={GALLERY[open].title} />
            <p>{GALLERY[open].title}</p>
            <button className="btn btn-small" autoFocus onClick={() => setOpen(null)}>Cerrar</button>
          </div>
        </div>
      )}
    </section>
  )
}

export function Footer() {
  const version = import.meta.env.VITE_APP_VERSION ?? 'dev'
  return (
    <footer className="footer">
      <div>
        <strong>Hotel Aurora</strong>
        <p>Av. del Valle 123, Cusco, Perú</p>
        <p>Recepción 24 horas · {import.meta.env.VITE_HOTEL_PHONE ?? '+51 984 000 000'}</p>
      </div>
      <p className="meta">Versión {version}</p>
    </footer>
  )
}
