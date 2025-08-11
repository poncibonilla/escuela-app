const db = require('../config/db');

const asignarMateriasCursos = async (usuarioId, asignaturasCursos) => {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    // Borrar asignaciones previas del profesor (usuario con rol profesor)
    await connection.execute(
      `DELETE FROM profesor_asignatura WHERE usuario_id = ?`,
      [usuarioId]
    );

    // Insertar las nuevas asignaciones
    if (asignaturasCursos.length > 0) {
      const values = asignaturasCursos.map(ac => [
        usuarioId,
        ac.asignatura_id,
        ac.curso_id
      ]);
      await connection.query(
        `INSERT INTO profesor_asignatura (usuario_id, asignatura_id, curso_id) VALUES ?`,
        [values]
      );
    }

    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

const getAsignacionesByUsuario = async (usuarioId) => {
  const [rows] = await db.execute(
    `SELECT 
      pa.id AS asignacion_id, 
      pa.usuario_id,
      u.nombre AS nombre_profesor,
      a.nombre AS nombre_asignatura,
      c.nombre AS nombre_curso
    FROM profesor_asignatura pa
    JOIN usuarios u ON pa.usuario_id = u.id
    JOIN asignatura a ON pa.asignatura_id = a.id
    JOIN curso c ON pa.curso_id = c.id
    WHERE pa.usuario_id = ? AND u.rol_id = 2
    ORDER BY pa.id`,
    [usuarioId]
  );
  return rows;
};

module.exports = {
  asignarMateriasCursos,
  getAsignacionesByUsuario,
};
