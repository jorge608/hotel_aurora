import express from 'express'
import cors from 'cors'
import mysql from 'mysql2/promise'

const app = express()

const allowedOrigins = (process.env.CORS_ORIGIN || '*').split(',').map((s) => s.trim())
app.use(cors({ origin: allowedOrigins }))
app.use(express.json())

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'db',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'hotel_aurora',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

const wrap = (fn) => (req, res) =>
  fn(req, res).catch((err) => {
    console.error(err)
    res.status(500).json({ error: 'Error interno del servidor' })
  })

app.get('/api/health', wrap(async (_req, res) => {
  await pool.query('SELECT 1')
  res.json({ ok: true })
}))

app.get('/api/habitaciones', wrap(async (_req, res) => {
  const [rows] = await pool.query('SELECT * FROM habitaciones ORDER BY id')
  res.json(rows)
}))

app.get('/api/reservas', wrap(async (_req, res) => {
  const [rows] = await pool.query(
    `SELECT r.*, h.tipo AS habitacion_tipo, h.numero AS habitacion_numero
     FROM reservas r
     LEFT JOIN habitaciones h ON h.id = r.habitacion_id
     ORDER BY r.id DESC`
  )
  res.json(rows)
}))

app.post('/api/reservas', wrap(async (req, res) => {
  const {
    cliente_nombre, cliente_email, cliente_telefono,
    habitacion_id, fecha_entrada, fecha_salida, total, estado = 'pendiente',
  } = req.body

  if (!cliente_nombre || !cliente_email || !habitacion_id || !fecha_entrada || !fecha_salida || total == null) {
    return res.status(400).json({ error: 'Faltan campos obligatorios' })
  }

  const [result] = await pool.query(
    `INSERT INTO reservas
       (cliente_nombre, cliente_email, cliente_telefono,
        habitacion_id, fecha_entrada, fecha_salida, total, estado)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [cliente_nombre, cliente_email, cliente_telefono ?? '', habitacion_id,
     fecha_entrada, fecha_salida, total, estado]
  )
  res.status(201).json({ id: result.insertId })
}))

const PORT = Number(process.env.PORT || 3001)
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Hotel Aurora API escuchando en 0.0.0.0:${PORT}`)
})