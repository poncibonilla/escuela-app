const db = require('../config/db');

// Obtener todos los profesores con datos del usuario y solo rol "Profesor"
const getAllProfesores = async (q) => {
  const search = q ? `%${q}%` : "%";
  const [rows] = await db.query(`
    SELECT p.id, p.CI, p.usuario_id, p.fecha_registro,
           u.nombre AS usuario, u.email, u.estado
    FROM profesor p
    JOIN usuarios u ON p.usuario_id = u.id
    JOIN roles r ON u.rol_id = r.id
    WHERE r.nombre = 'Profesor' AND u.nombre LIKE ?
  `, [search]);
  return rows;
};

// Crear profesor
const createProfesor = async (data) => {
  const { CI, usuario_id  } = data;
  await db.query(
    `INSERT INTO profesor (usuario_id, CI) VALUES (?, ?)`,
    [usuario_id, CI]
  );
};

// Obtener profesor por ID
const getProfesorById = async (id) => {
  const [rows] = await db.query(`
    SELECT p.id, p.CI, p.usuario_id, p.fecha_registro, u.nombre AS usuario, u.email
    FROM profesor p
    JOIN usuario u ON p.usuario_id = u.id
    WHERE p.id = ?`,
    [id]
  );
  return rows[0];
};

// Actualizar profesor
const updateProfesor = async (id, data) => {
  const { CI, usuario_id } = data;
  const [result] = await db.query(
    `UPDATE profesor SET CI = ?, usuario_id = ? WHERE id = ?`,
    [CI, usuario_id, id]
  );
  return result;
};

// Eliminar profesor
const deleteProfesor = async (id) => {
  const [result] = await db.query(`DELETE FROM profesor WHERE id = ?`, [id]);
  return result;
};

module.exports = {
  getAllProfesores,
  createProfesor,
  getProfesorById,
  updateProfesor,
  deleteProfesor
};
