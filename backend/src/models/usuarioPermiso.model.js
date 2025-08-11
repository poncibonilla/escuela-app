const db = require("../config/db");

const UsuarioPermiso = {
  
  //Elimina todos los permisos de un usuario. 
  async deleteByUsuarioId(usuarioId) {
    try {
      const [result] = await db.query(
        "DELETE FROM usuario_permisos WHERE usuario_id = ?",
        [usuarioId]
      );
      return result.affectedRows; 
    } catch (error) {
      console.error("❌ Error en deleteByUsuarioId:", error);
      throw error;
    }
  },

   //Asigna un permiso a un usuario.
  async assignPermiso(usuarioId, permisoId) {
    try {
      const [result] = await db.query(
        "INSERT INTO usuario_permisos (usuario_id, permiso_id) VALUES (?, ?)",
        [usuarioId, permisoId]
      );
      return result.insertId;
    } catch (error) {
      console.error("❌ Error en assignPermiso:", error);
      throw error;
    }
  },

   //Obtiene todos los permisos asignados a un usuario.
  async getByUsuarioId(usuarioId) {
    try {
      const [rows] = await db.query(
        `SELECT p.id, p.nombre 
         FROM permisos p
         INNER JOIN usuario_permisos up ON p.id = up.permiso_id
         WHERE up.usuario_id = ?`,
        [usuarioId]
      );
      return rows;
    } catch (error) {
      console.error("❌ Error en getByUsuarioId:", error);
      throw error;
    }
  },
};

module.exports = UsuarioPermiso;
