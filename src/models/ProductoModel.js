// ============================================
// models/ProductoModel.js
// Clase: PascalCase  |  Métodos: camelCase
// Patrón DAO — todas las operaciones SQL aquí
// ============================================

const { pool } = require('../config/database');

class ProductoModel {

  /**
   * CREATE — Inserta un nuevo producto en la BD
   * @param {Object} producto - { nombre, descripcion, precio, stock, idCategoria }
   * @returns {Object} resultado con insertId
   */
  static async crearProducto(producto) {
    const query = `
      INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
      VALUES (?, ?, ?, ?, ?)
    `;
    const valores = [
      producto.nombre,
      producto.descripcion,
      producto.precio,
      producto.stock,
      producto.idCategoria
    ];
    const [resultado] = await pool.execute(query, valores);
    return resultado;
  }

  /**
   * READ — Obtiene todos los productos con su categoría
   * @returns {Array} lista de productos
   */
  static async obtenerTodos() {
    const query = `
      SELECT p.id_producto, p.nombre, p.descripcion,
             p.precio, p.stock, c.nombre AS categoria,
             p.creado_en
      FROM productos p
      LEFT JOIN categorias c ON p.id_categoria = c.id_categoria
      ORDER BY p.id_producto DESC
    `;
    const [filas] = await pool.execute(query);
    return filas;
  }

  /**
   * READ — Obtiene un producto por ID
   * @param {number} idProducto
   * @returns {Object|null} producto encontrado o null
   */
  static async obtenerPorId(idProducto) {
    const query = `
      SELECT p.*, c.nombre AS categoria
      FROM productos p
      LEFT JOIN categorias c ON p.id_categoria = c.id_categoria
      WHERE p.id_producto = ?
    `;
    const [filas] = await pool.execute(query, [idProducto]);
    return filas[0] || null;
  }

  /**
   * UPDATE — Actualiza un producto existente
   * @param {number} idProducto
   * @param {Object} producto - campos a actualizar
   * @returns {Object} resultado con affectedRows
   */
  static async actualizarProducto(idProducto, producto) {
    const query = `
      UPDATE productos
      SET nombre = ?, descripcion = ?, precio = ?, stock = ?, id_categoria = ?
      WHERE id_producto = ?
    `;
    const valores = [
      producto.nombre,
      producto.descripcion,
      producto.precio,
      producto.stock,
      producto.idCategoria,
      idProducto
    ];
    const [resultado] = await pool.execute(query, valores);
    return resultado;
  }

  /**
   * DELETE — Elimina un producto por ID
   * @param {number} idProducto
   * @returns {Object} resultado con affectedRows
   */
  static async eliminarProducto(idProducto) {
    const query = 'DELETE FROM productos WHERE id_producto = ?';
    const [resultado] = await pool.execute(query, [idProducto]);
    return resultado;
  }
}

module.exports = ProductoModel;
