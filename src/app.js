// ============================================
// app.js — Punto de entrada de la aplicación
// TechNova Colombia — Sistema de Ventas
// ============================================

const express            = require('express');
const path               = require('path');
const { verificarConexion } = require('./config/database');
const productoRoutes     = require('./routes/productoRoutes');

require('dotenv').config();

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middlewares ──────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

// ── Rutas API ────────────────────────────────
app.use('/api/productos', productoRoutes);

// ── Ruta raíz → interfaz web ─────────────────
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// ── Ruta no encontrada ───────────────────────
app.use((req, res) => {
  res.status(404).json({ ok: false, mensaje: 'Ruta no encontrada' });
});

// ── Iniciar servidor ─────────────────────────
const iniciarServidor = async () => {
  await verificarConexion();
  app.listen(PORT, () => {
    console.log(`🚀 TechNova Colombia corriendo en http://localhost:${PORT}`);
    console.log(`📦 API disponible en http://localhost:${PORT}/api/productos`);
  });
};

iniciarServidor();
