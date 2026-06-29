// ============================================
// routes/productoRoutes.js
// Define los endpoints REST para productos
// ============================================

const express = require('express');
const router  = express.Router();

const {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto
} = require('../controllers/productoController');

// GET    /api/productos       → READ todos
// POST   /api/productos       → CREATE
router.route('/')
  .get(obtenerProductos)
  .post(crearProducto);

// GET    /api/productos/:id   → READ uno
// PUT    /api/productos/:id   → UPDATE
// DELETE /api/productos/:id   → DELETE
router.route('/:id')
  .get(obtenerProductoPorId)
  .put(actualizarProducto)
  .delete(eliminarProducto);

module.exports = router;
