const db = require('../config/db');

const RolPermiso = {
  // Obtener todas las relaciones
  getAll: async () => {
    const [rows] = await db.query(`
      SELECT rp.id, rp.rol_id, rp.permiso_id, r.nombre AS rol_nombre, p.nombre AS permiso_nombre
      FROM rol_permisos rp
      LEFT JOIN roles r ON rp.rol_id = r.id
      LEFT JOIN permisos p ON rp.permiso_id = p.id
    `);
    return rows;
  },

  // Obtener una relación por ID
  getById: async (id) => {
    const [rows] = await db.query(
      'SELECT * FROM rol_permisos WHERE id = ?',
      [id]
    );
    return rows[0];
  },

  // Verificar si existe una relación específica (rol_id + permiso_id)
  exists: async (rol_id, permiso_id) => {
    const [rows] = await db.query(
      'SELECT id FROM rol_permisos WHERE rol_id = ? AND permiso_id = ?',
      [rol_id, permiso_id]
    );
    return rows.length > 0;
  },

  // Crear una relación
  create: async (data) => {
    const { rol_id, permiso_id } = data;
    const [result] = await db.query(
      'INSERT INTO rol_permisos (rol_id, permiso_id) VALUES (?, ?)',
      [rol_id, permiso_id]
    );
    return { id: result.insertId, ...data };
  },

  // Actualizar una relación (en caso de necesitarlo)
  update: async (id, data) => {
    const { rol_id, permiso_id } = data;
    await db.query(
      'UPDATE rol_permisos SET rol_id = ?, permiso_id = ? WHERE id = ?',
      [rol_id, permiso_id, id]
    );
    return { id, ...data };
  },

  // Eliminar una relación
  delete: async (id) => {
    await db.query('DELETE FROM rol_permisos WHERE id = ?', [id]);
  },
};

module.exports = RolPermiso;
