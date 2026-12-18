const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', mensaje: 'Backend de Hotel Aurora funcionando' });
});

// ================= HABITACIONES =================
app.get('/api/habitaciones', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM habitaciones ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/habitaciones', async (req, res) => {
  const { numero, tipo, descripcion, precio_noche, capacidad, estado, imagen_url } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO habitaciones (numero, tipo, descripcion, precio_noche, capacidad, estado, imagen_url) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [numero, tipo, descripcion, precio_noche, capacidad || 2, estado || 'disponible', imagen_url]
    );
    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/habitaciones/:id', async (req, res) => {
  const { numero, tipo, descripcion, precio_noche, capacidad, estado, imagen_url } = req.body;
  try {
    await pool.query(
      'UPDATE habitaciones SET numero=?, tipo=?, descripcion=?, precio_noche=?, capacidad=?, estado=?, imagen_url=? WHERE id=?',
      [numero, tipo, descripcion, precio_noche, capacidad, estado, imagen_url, req.params.id]
    );
    res.json({ mensaje: 'Habitación actualizada' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/habitaciones/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM habitaciones WHERE id=?', [req.params.id]);
    res.json({ mensaje: 'Habitación eliminada' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= SERVICIOS =================
app.get('/api/servicios', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM servicios ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/servicios', async (req, res) => {
  const { nombre, descripcion, precio, horario, imagen_url } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO servicios (nombre, descripcion, precio, horario, imagen_url) VALUES (?, ?, ?, ?, ?)',
      [nombre, descripcion, precio, horario, imagen_url]
    );
    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/servicios/:id', async (req, res) => {
  const { nombre, descripcion, precio, horario, imagen_url } = req.body;
  try {
    await pool.query(
      'UPDATE servicios SET nombre=?, descripcion=?, precio=?, horario=?, imagen_url=? WHERE id=?',
      [nombre, descripcion, precio, horario, imagen_url, req.params.id]
    );
    res.json({ mensaje: 'Servicio actualizado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/servicios/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM servicios WHERE id=?', [req.params.id]);
    res.json({ mensaje: 'Servicio eliminado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= BAR =================
app.get('/api/bar', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM bar ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/bar', async (req, res) => {
  const { nombre, categoria, descripcion, precio, disponible, imagen_url } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO bar (nombre, categoria, descripcion, precio, disponible, imagen_url) VALUES (?, ?, ?, ?, ?, ?)',
      [nombre, categoria, descripcion, precio, disponible ?? true, imagen_url]
    );
    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/bar/:id', async (req, res) => {
  const { nombre, categoria, descripcion, precio, disponible, imagen_url } = req.body;
  try {
    await pool.query(
      'UPDATE bar SET nombre=?, categoria=?, descripcion=?, precio=?, disponible=?, imagen_url=? WHERE id=?',
      [nombre, categoria, descripcion, precio, disponible, imagen_url, req.params.id]
    );
    res.json({ mensaje: 'Producto del bar actualizado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/bar/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM bar WHERE id=?', [req.params.id]);
    res.json({ mensaje: 'Producto del bar eliminado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= RESERVAS =================
app.get('/api/reservas', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT r.*, h.numero AS habitacion_numero, h.tipo AS habitacion_tipo
      FROM reserva r
      JOIN habitaciones h ON r.habitacion_id = h.id
      ORDER BY r.id DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/reservas', async (req, res) => {
  const { cliente_nombre, cliente_email, cliente_telefono, habitacion_id, fecha_entrada, fecha_salida, total, estado } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO reserva (cliente_nombre, cliente_email, cliente_telefono, habitacion_id, fecha_entrada, fecha_salida, total, estado) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [cliente_nombre, cliente_email, cliente_telefono, habitacion_id, fecha_entrada, fecha_salida, total, estado || 'pendiente']
    );
    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/reservas/:id', async (req, res) => {
  const { cliente_nombre, cliente_email, cliente_telefono, habitacion_id, fecha_entrada, fecha_salida, total, estado } = req.body;
  try {
    await pool.query(
      'UPDATE reserva SET cliente_nombre=?, cliente_email=?, cliente_telefono=?, habitacion_id=?, fecha_entrada=?, fecha_salida=?, total=?, estado=? WHERE id=?',
      [cliente_nombre, cliente_email, cliente_telefono, habitacion_id, fecha_entrada, fecha_salida, total, estado, req.params.id]
    );
    res.json({ mensaje: 'Reserva actualizada' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/reservas/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM reserva WHERE id=?', [req.params.id]);
    res.json({ mensaje: 'Reserva eliminada' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor de Hotel Aurora corriendo en http://localhost:${PORT}`);
});