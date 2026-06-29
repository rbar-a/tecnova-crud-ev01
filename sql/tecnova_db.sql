-- ============================================
-- Base de Datos: TechNova Colombia
-- ============================================

CREATE DATABASE IF NOT EXISTS tecnova_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE tecnova_db;

CREATE TABLE IF NOT EXISTS categorias (
  id_categoria INT AUTO_INCREMENT PRIMARY KEY,
  nombre       VARCHAR(100) NOT NULL,
  descripcion  TEXT,
  creado_en    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS productos (
  id_producto  INT AUTO_INCREMENT PRIMARY KEY,
  nombre       VARCHAR(150) NOT NULL,
  descripcion  TEXT,
  precio       DECIMAL(10,2) NOT NULL,
  stock        INT NOT NULL DEFAULT 0,
  id_categoria INT,
  creado_en    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_categoria) REFERENCES categorias(id_categoria)
);

CREATE TABLE IF NOT EXISTS clientes (
  id_cliente INT AUTO_INCREMENT PRIMARY KEY,
  nombre     VARCHAR(150) NOT NULL,
  email      VARCHAR(150) UNIQUE NOT NULL,
  telefono   VARCHAR(20),
  creado_en  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO categorias (nombre, descripcion) VALUES
  ('Computadores', 'Equipos de cómputo y laptops'),
  ('Periféricos', 'Mouse, teclados, monitores'),
  ('Accesorios', 'Cables, memorias, adaptadores');

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria) VALUES
  ('Laptop Dell Inspiron 15', 'Intel Core i5, 8GB RAM, 256GB SSD', 2800000, 10, 1),
  ('Mouse Logitech MX Master', 'Inalámbrico, ergonómico, 4000 DPI', 180000, 25, 2),
  ('Teclado Mecánico Redragon', 'RGB, switches azules, USB', 220000, 15, 2),
  ('Memoria USB 64GB Kingston', 'USB 3.0, lectura 100MB/s', 45000, 50, 3);

INSERT INTO clientes (nombre, email, telefono) VALUES
  ('Juan Pérez', 'juan.perez@email.com', '3001234567'),
  ('María García', 'maria.garcia@email.com', '3109876543');
