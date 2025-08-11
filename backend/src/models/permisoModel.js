const db = require('../config/db');

const Permiso = {

   // Obtener permisos asociados a un rol por su id
  getByRoleId: async (rol_id) => {
    const [rows] = await db.query(
      `SELECT p.nombre FROM permisos p
       JOIN rol_permisos rp ON p.id = rp.permiso_id
       WHERE rp.rol_id = ?`,
      [rol_id]
    );
    return rows; // retorna array de permisos con propiedad 'nombre'
  },
  
  getAll: async () => {
    const [rows] = await db.query('SELECT * FROM permisos');
    return rows;
  },

  getById: async (id) => {
    const [rows] = await db.query('SELECT * FROM permisos WHERE id = ?', [id]);
    return rows[0];
  },

  exists: async (nombre) => {
    const [rows] = await db.query('SELECT id FROM permisos WHERE nombre = ?', [nombre]);
    return rows.length > 0;
  },

  create: async (data) => {
    const { nombre, descripcion } = data;
    const [result] = await db.query(
      'INSERT INTO permisos (nombre, descripcion) VALUES (?, ?)',
      [nombre, descripcion]
    );
    return { id: result.insertId, ...data };
  },

  update: async (id, data) => {
    const { nombre, descripcion } = data;
    await db.query(
      'UPDATE permisos SET nombre = ?, descripcion = ? WHERE id = ?',
      [nombre, descripcion, id]
    );
    return { id, ...data };
  },

  delete: async (id) => {
    await db.query('DELETE FROM permisos WHERE id = ?', [id]);
  }
};

module.exports = Permiso;
