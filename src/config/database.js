// ============================================
// config/database.js
// Conexión a MySQL — equivalente a JDBC en Java
// Estándar: camelCase para variables y métodos
// ============================================

const mysql = require('mysql2/promise');
require('dotenv').config();

const dbConfig = {
  host:               process.env.DB_HOST     || 'localhost',
  user:               process.env.DB_USER     || 'root',
  password:           process.env.DB_PASSWORD || '',
  database:           process.env.DB_NAME     || 'tecnova_db',
  port:               process.env.DB_PORT     || 3306,
  waitForConnections: true,
  connectionLimit:    10,
  queueLimit:         0
};

const pool = mysql.createPool(dbConfig);

/**
 * Verifica que la conexión a la BD funcione al iniciar la app
 */
const verificarConexion = async () => {
  try {
    const conexion = await pool.getConnection();
    console.log('✅ Conexión a MySQL establecida correctamente');
    conexion.release();
  } catch (error) {
    console.error('❌ Error al conectar con MySQL:', error.message);
    process.exit(1);
  }
};

module.exports = { pool, verificarConexion };
