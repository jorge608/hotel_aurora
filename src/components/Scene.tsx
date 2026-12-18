import { useId } from 'react'
import type { SceneKind } from '../data/hotel'

const SKY: Record<SceneKind, [string, string]> = {
  fachada: ['#1b3a4b', '#f2a65a'],
  piscina: ['#6fb9c9', '#eaf5f1'],
  habitacion: ['#2a3b52', '#f0c9a0'],
  restaurante: ['#3b2a3f', '#e8a05d'],
  spa: ['#2f4f4f', '#bcd6c8'],
  terraza: ['#37506b', '#f7c58a'],
}

function Foreground({ kind }: { kind: SceneKind }) {
  switch (kind) {
    case 'fachada':
      return (
        <g>
          <rect x="110" y="165" width="180" height="115" fill="#f4efe6" />
          <rect x="100" y="155" width="200" height="14" fill="#143640" />
          {[130, 170, 210, 250].flatMap((x) => [180, 215].map((y) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="22" height="22" fill="#f6c667" opacity=".9" />
          )))}
          <rect x="185" y="245" width="30" height="35" fill="#143640" />
        </g>
      )
    case 'piscina':
      return (
        <g>
          <rect x="0" y="230" width="400" height="70" fill="#3fa7bd" />
          {[245, 258, 271].map((y) => <rect key={y} x="30" y={y} width="340" height="2" fill="#fff" opacity=".35" />)}
          <rect x="40" y="215" width="50" height="8" rx="4" fill="#f4efe6" />
          <rect x="310" y="215" width="50" height="8" rx="4" fill="#f4efe6" />
        </g>
      )
    case 'habitacion':
      return (
        <g>
          <rect x="250" y="70" width="110" height="100" fill="none" stroke="#f4efe6" strokeWidth="6" />
          <rect x="60" y="205" width="230" height="60" rx="6" fill="#f4efe6" />
          <rect x="60" y="170" width="230" height="40" rx="6" fill="#143640" />
          <rect x="80" y="190" width="60" height="22" rx="8" fill="#fff" />
          <rect x="160" y="190" width="60" height="22" rx="8" fill="#fff" />
        </g>
      )
    case 'restaurante':
      return (
        <g>
          {[100, 200, 300].map((x) => (
            <g key={x}>
              <line x1={x} y1="0" x2={x} y2="110" stroke="#f4efe6" strokeWidth="2" />
              <circle cx={x} cy="120" r="12" fill="#f6c667" />
              <ellipse cx={x} cy="235" rx="38" ry="10" fill="#f4efe6" />
              <rect x={x - 3} y="238" width="6" height="42" fill="#f4efe6" />
            </g>
          ))}
        </g>
      )
    case 'spa':
      return (
        <g>
          <ellipse cx="200" cy="262" rx="60" ry="12" fill="#f4efe6" />
          <ellipse cx="200" cy="246" rx="44" ry="10" fill="#d9d2c4" />
          <ellipse cx="200" cy="232" rx="28" ry="8" fill="#f4efe6" />
          <rect x="90" y="240" width="14" height="30" rx="2" fill="#fff" />
          <circle cx="97" cy="234" r="5" fill="#f6c667" />
        </g>
      )
    case 'terraza':
      return (
        <g>
          <rect x="0" y="225" width="400" height="75" fill="#6b4a3a" />
          <rect x="0" y="215" width="400" height="8" fill="#f4efe6" />
          {Array.from({ length: 14 }, (_, i) => <rect key={i} x={10 + i * 30} y="185" width="5" height="32" fill="#f4efe6" />)}
          <rect x="260" y="245" width="60" height="8" rx="3" fill="#f4efe6" />
        </g>
      )
  }
}

export default function Scene({ kind, label, rising = false }: { kind: SceneKind; label: string; rising?: boolean }) {
  const id = useId()
  const [top, bottom] = SKY[kind]
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${id})`} />
      <circle className={rising ? 'sun sun-rising' : 'sun'} cx="300" cy="140" r="32" fill="#fff1c9" opacity=".92" />
      <path d="M0 210 L70 150 L130 200 L210 120 L290 205 L350 160 L400 200 V300 H0Z" fill="#1f4a55" opacity=".55" />
      <path d="M0 240 L90 190 L170 235 L260 180 L340 230 L400 205 V300 H0Z" fill="#143640" />
      <Foreground kind={kind} />
    </svg>
  )
}
