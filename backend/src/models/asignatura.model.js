//models/asignatura.model.js
const db = require('../config/db');

// Obtener todas las asignaturas con búsqueda opcional
const getAllAsignaturas = async (q = "") => {
  const search = `%${q}%`;
  const [rows] = await db.query(
    `SELECT id, nombre, descripcion 
     FROM asignatura 
     WHERE nombre LIKE ? OR descripcion LIKE ?`,
    [search, search]
  );
  return rows;
};

// Obtener asignatura por ID
const getAsignaturaById = async (id) => {
  const [rows] = await db.query(
    'SELECT id, nombre, descripcion FROM asignatura WHERE id = ?',
    [id]
  );
  return rows[0];
};

// Crear nueva asignatura
const createAsignatura = async ({ nombre, descripcion }) => {
  const [result] = await db.query(
    'INSERT INTO asignatura (nombre, descripcion) VALUES (?, ?)',
    [nombre, descripcion]
  );
  return { id: result.insertId, nombre, descripcion };
};

// Actualizar asignatura
const updateAsignatura = async (id, { nombre, descripcion }) => {
  await db.query(
    'UPDATE asignatura SET nombre = ?, descripcion = ? WHERE id = ?',
    [nombre, descripcion, id]
  );
  return { id, nombre, descripcion };
};

// Eliminar asignatura
const deleteAsignatura = async (id) => {
  await db.query('DELETE FROM asignatura WHERE id = ?', [id]);
};

module.exports = {
  getAllAsignaturas,
  getAsignaturaById,
  createAsignatura,
  updateAsignatura,
  deleteAsignatura
};

