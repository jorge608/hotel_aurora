CREATE DATABASE IF NOT EXISTS hotel_aurora CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE hotel_aurora;

-- Tabla: habitaciones
CREATE TABLE IF NOT EXISTS habitaciones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    numero VARCHAR(10) NOT NULL UNIQUE,
    tipo VARCHAR(50) NOT NULL,
    descripcion TEXT,
    precio_noche DECIMAL(10, 2) NOT NULL,
    capacidad INT NOT NULL DEFAULT 2,
    estado ENUM('disponible', 'ocupada', 'mantenimiento') DEFAULT 'disponible',
    imagen_url VARCHAR(500),
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla: servicios
CREATE TABLE IF NOT EXISTS servicios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10, 2) NOT NULL,
    horario VARCHAR(50) DEFAULT '08:00 - 22:00',
    imagen_url VARCHAR(500),
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla: bar
CREATE TABLE IF NOT EXISTS bar (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    categoria ENUM('Coctel', 'Bebida', 'Snack', 'Vino', 'Sin Alcohol') DEFAULT 'Coctel',
    descripcion TEXT,
    precio DECIMAL(10, 2) NOT NULL,
    disponible BOOLEAN DEFAULT TRUE,
    imagen_url VARCHAR(500),
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla: reserva
CREATE TABLE IF NOT EXISTS reserva (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente_nombre VARCHAR(120) NOT NULL,
    cliente_email VARCHAR(120) NOT NULL,
    cliente_telefono VARCHAR(30),
    habitacion_id INT NOT NULL,
    fecha_entrada DATE NOT NULL,
    fecha_salida DATE NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    estado ENUM('pendiente', 'confirmada', 'cancelada', 'finalizada') DEFAULT 'pendiente',
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (habitacion_id) REFERENCES habitaciones(id) ON DELETE CASCADE
);

-- Datos de ejemplo: Habitaciones
INSERT INTO habitaciones (numero, tipo, descripcion, precio_noche, capacidad, estado, imagen_url) VALUES
('101', 'Suite Aurora', 'Vista panorámica al mar, cama King Size, jacuzzi privado y balcón colorido.', 180.00, 2, 'disponible', 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80'),
('102', 'Deluxe Tropical', 'Decoración vibrante, dos camas dobles, Wi-Fi de alta velocidad y minibar.', 125.00, 4, 'disponible', 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80'),
('201', 'Penthouse Sunset', 'Terraza privada con piscina infinita, sala de estar y desayuno incluido.', 320.00, 4, 'disponible', 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80'),
('202', 'Estándar Coral', 'Acogedora habitación con diseño moderno, aire acondicionado y Smart TV.', 85.00, 2, 'ocupada', 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1000&q=80');

-- Datos de ejemplo: Servicios
INSERT INTO servicios (nombre, descripcion, precio, horario, imagen_url) VALUES
('Spa & Masajes Tropicales', 'Relajación total con aromaterapia, sauna y masajes con piedras calientes.', 75.00, '09:00 - 21:00', 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1000&q=80'),
('Piscina Infinita', 'Acceso a la piscina climatizada con vista al horizonte y camastros.', 0.00, '07:00 - 23:00', 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=80'),
('Restaurante Buffet Aurora', 'Desayuno, almuerzo y cena con gastronomía internacional y local.', 35.00, '07:00 - 22:30', 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80'),
('Gimnasio Panorámico', 'Máquinas de última generación con vista a los jardines del hotel.', 0.00, '06:00 - 22:00', 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80');

-- Datos de ejemplo: Bar
INSERT INTO bar (nombre, categoria, descripcion, precio, disponible, imagen_url) VALUES
('Mojito Aurora', 'Coctel', 'Ron blanco, hierbabuena fresca, lima, soda y un toque de maracuyá.', 12.00, TRUE, 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=1000&q=80'),
('Piña Colada Sunset', 'Coctel', 'Crema de coco, jugo de piña natural, ron añejo y granadina.', 14.00, TRUE, 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80'),
('Tabla de Tapas del Chef', 'Snack', 'Selección de quesos artesanales, jamón serrano, aceitunas y pan rústico.', 22.00, TRUE, 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=1000&q=80'),
('Limonada de Frutos Rojos', 'Sin Alcohol', 'Refrescante mezcla de limón, fresas, moras y hielo frappé.', 7.00, TRUE, 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1000&q=80');

-- Datos de ejemplo: Reserva
INSERT INTO reserva (cliente_nombre, cliente_email, cliente_telefono, habitacion_id, fecha_entrada, fecha_salida, total, estado) VALUES
('María González', 'maria@example.com', '+51 987654321', 1, '2026-12-20', '2026-12-23', 540.00, 'confirmada'),
('Carlos Mendoza', 'carlos@example.com', '+51 912345678', 2, '2026-12-22', '2026-12-25', 375.00, 'pendiente');