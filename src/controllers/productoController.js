// ============================================
// controllers/productoController.js
// Lógica de negocio — separa rutas del modelo
// Estándar: camelCase para funciones
// ============================================

const ProductoModel = require('../models/ProductoModel');

/**
 * GET /api/productos
 * Retorna todos los productos
 */
const obtenerProductos = async (req, res) => {
  try {
    const productos = await ProductoModel.obtenerTodos();
    res.json({ ok: true, datos: productos });
  } catch (error) {
    console.error('Error al obtener productos:', error.message);
    res.status(500).json({ ok: false, mensaje: 'Error interno del servidor' });
  }
};

/**
 * GET /api/productos/:id
 * Retorna un producto por ID
 */
const obtenerProductoPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const producto = await ProductoModel.obtenerPorId(id);

    if (!producto) {
      return res.status(404).json({ ok: false, mensaje: 'Producto no encontrado' });
    }

    res.json({ ok: true, datos: producto });
  } catch (error) {
    console.error('Error al obtener producto:', error.message);
    res.status(500).json({ ok: false, mensaje: 'Error interno del servidor' });
  }
};

/**
 * POST /api/productos
 * Crea un nuevo producto
 */
const crearProducto = async (req, res) => {
  try {
    const { nombre, descripcion, precio, stock, idCategoria } = req.body;

    // Validación básica
    if (!nombre || !precio || stock === undefined) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Campos requeridos: nombre, precio, stock'
      });
    }

    const resultado = await ProductoModel.crearProducto({
      nombre, descripcion, precio, stock, idCategoria
    });

    res.status(201).json({
      ok: true,
      mensaje: 'Producto creado exitosamente',
      idInsertado: resultado.insertId
    });
  } catch (error) {
    console.error('Error al crear producto:', error.message);
    res.status(500).json({ ok: false, mensaje: 'Error interno del servidor' });
  }
};

/**
 * PUT /api/productos/:id
 * Actualiza un producto existente
 */
const actualizarProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, precio, stock, idCategoria } = req.body;

    const productoExiste = await ProductoModel.obtenerPorId(id);
    if (!productoExiste) {
      return res.status(404).json({ ok: false, mensaje: 'Producto no encontrado' });
    }

    const resultado = await ProductoModel.actualizarProducto(id, {
      nombre, descripcion, precio, stock, idCategoria
    });

    res.json({
      ok: true,
      mensaje: 'Producto actualizado exitosamente',
      filasAfectadas: resultado.affectedRows
    });
  } catch (error) {
    console.error('Error al actualizar producto:', error.message);
    res.status(500).json({ ok: false, mensaje: 'Error interno del servidor' });
  }
};

/**
 * DELETE /api/productos/:id
 * Elimina un producto por ID
 */
const eliminarProducto = async (req, res) => {
  try {
    const { id } = req.params;

    const productoExiste = await ProductoModel.obtenerPorId(id);
    if (!productoExiste) {
      return res.status(404).json({ ok: false, mensaje: 'Producto no encontrado' });
    }

    await ProductoModel.eliminarProducto(id);

    res.json({ ok: true, mensaje: 'Producto eliminado exitosamente' });
  } catch (error) {
    console.error('Error al eliminar producto:', error.message);
    res.status(500).json({ ok: false, mensaje: 'Error interno del servidor' });
  }
};

module.exports = {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto
};
