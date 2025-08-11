const db = require('../config/db');

// Obtener todas las modalidades
const getAllModalidades = async () => {
  const [rows] = await db.query(`
    SELECT id, nombre, descripcion 
    FROM modalidad_estudiante
  `);
  return rows;
};

// Crear modalidad
const createModalidad = async (data) => {
  const { nombre, descripcion } = data;
  await db.query(
    `INSERT INTO modalidad_estudiante (nombre, descripcion) VALUES (?, ?)`,
    [nombre, descripcion]
  );
};

// Obtener modalidad por ID
const getModalidadById = async (id) => {
  const [rows] = await db.query(`
    SELECT id, nombre, descripcion
    FROM modalidad_estudiante
    WHERE id = ?
  `, [id]);
  return rows[0];
};

// Actualizar modalidad
const updateModalidad = async (id, data) => {
  const { nombre, descripcion } = data;
  const [result] = await db.query(
    `UPDATE modalidad_estudiante SET nombre = ?, descripcion = ? WHERE id = ?`,
    [nombre, descripcion, id]
  );
  return result;
};

// Eliminar modalidad
const deleteModalidad = async (id) => {
  const [result] = await db.query(`DELETE FROM modalidad_estudiante WHERE id = ?`, [id]);
  return result;
};

module.exports = {
  getAllModalidades,
  createModalidad,
  getModalidadById,
  updateModalidad,
  deleteModalidad
};
