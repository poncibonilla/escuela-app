// Nueva version del modelo estudiantes para devolver IDs y nombres
const db = require("../config/db");

// Obtener todos los estudiantes devolviendo IDs y nombres
const getAllEstudiantes = async (q = "") => {
  const searchQuery = `%${q}%`;

  const [rows] = await db.query(
    `
    SELECT e.id, e.nombre, e.apellido_paterno, e.apellido_materno, e.CI, e.fecha_nacimiento, e.genero, e.email,
           e.direccion, e.telefono, e.photo, e.fecha_creacion, e.estado,
           e.curso_id, c.nombre AS curso_nombre,
           e.usuario_id, u.nombre AS usuario_nombre,
           e.modalidad_id, m.nombre AS modalidad_nombre
    FROM estudiante e
    JOIN curso c ON e.curso_id = c.id
    LEFT JOIN usuarios u ON e.usuario_id = u.id
    LEFT JOIN modalidad_estudiante m ON e.modalidad_id = m.id
    WHERE 
      e.nombre LIKE ? OR
      e.apellido_paterno LIKE ? OR
      e.apellido_materno LIKE ? OR
      e.CI LIKE ?
    `,
    [searchQuery, searchQuery, searchQuery, searchQuery]
  );

  return rows;
};

// Crear estudiante usando IDs
const createEstudiante = async (data) => {
  const {
    nombre,
    apellido_paterno,
    apellido_materno,
    CI,
    fecha_nacimiento,
    genero,
    email,
    curso_id,
    usuario_id,
    modalidad_id,
    direccion,
    telefono,
    photo,
    estado,
  } = data;

  await db.query(
    `INSERT INTO estudiante 
    (nombre, apellido_paterno, apellido_materno, CI, fecha_nacimiento, genero, email, curso_id, usuario_id, modalidad_id, direccion, telefono, photo, estado)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      nombre,
      apellido_paterno,
      apellido_materno,
      CI,
      fecha_nacimiento,
      genero,
      email,
      curso_id,
      usuario_id,
      modalidad_id,
      direccion,
      telefono,
      photo,
      estado || "activo",
    ]
  );
};

// Obtener un estudiante con IDs y nombres
const getEstudianteById = async (id) => {
  const [rows] = await db.query(
    `
    SELECT e.*, 
           c.nombre AS curso_nombre,
           u.nombre AS usuario_nombre,
           m.nombre AS modalidad_nombre
    FROM estudiante e
    JOIN curso c ON e.curso_id = c.id
    LEFT JOIN usuarios u ON e.usuario_id = u.id
    LEFT JOIN modalidad_estudiante m ON e.modalidad_id = m.id
    WHERE e.id = ?`,
    [id]
  );
  return rows[0];
};

// Actualizar estudiante con IDs (corrigiendo estado en minúsculas)
const updateEstudiante = async (id, data) => {
  const {
    nombre,
    apellido_paterno,
    apellido_materno,
    CI,
    fecha_nacimiento,
    genero,
    email,
    curso_id,
    usuario_id,
    modalidad_id,
    direccion,
    telefono,
    photo,
    estado,
  } = data;

  // Normaliza el estado a minúsculas para coincidir con el ENUM ('activo', 'inactivo')
  const estadoNormalizado = estado ? estado.toLowerCase() : "activo";

  const [result] = await db.query(
    `UPDATE estudiante
     SET nombre = ?, apellido_paterno = ?, apellido_materno = ?, CI = ?, fecha_nacimiento = ?, genero = ?, email = ?, curso_id = ?, usuario_id = ?, modalidad_id = ?, direccion = ?, telefono = ?, photo = ?, estado = ?
     WHERE id = ?`,
    [
      nombre,
      apellido_paterno,
      apellido_materno,
      CI,
      fecha_nacimiento,
      genero,
      email,
      curso_id,
      usuario_id,
      modalidad_id,
      direccion,
      telefono,
      photo,
      estadoNormalizado,
      id,
    ]
  );

  return result;
};

// Eliminar estudiante
const deleteEstudiante = async (id) => {
  await db.query(`DELETE FROM estudiante WHERE id = ?`, [id]);
};

module.exports = {
  getAllEstudiantes,
  createEstudiante,
  getEstudianteById,
  updateEstudiante,
  deleteEstudiante,
};
