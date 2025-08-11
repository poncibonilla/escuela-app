const pool = require('../config/db');

const getAll = async () => {
  const [rows] = await pool.query('SELECT * FROM gestion_academica ORDER BY id DESC');
  return rows;
};

const getById = async (id) => {
  const [rows] = await pool.query('SELECT * FROM gestion_academica WHERE id = ?', [id]);
  return rows[0];
};

const create = async ({ nombre, fecha_inicio, fecha_fin }) => {
  const [result] = await pool.query(
    'INSERT INTO gestion_academica (nombre, fecha_inicio, fecha_fin) VALUES (?, ?, ?)',
    [nombre, fecha_inicio, fecha_fin]
  );
  return { id: result.insertId, nombre, fecha_inicio, fecha_fin };
};

const update = async (id, { nombre, fecha_inicio, fecha_fin }) => {
  await pool.query(
    'UPDATE gestion_academica SET nombre = ?, fecha_inicio = ?, fecha_fin = ? WHERE id = ?',
    [nombre, fecha_inicio, fecha_fin, id]
  );
  return getById(id);
};

const remove = async (id) => {
  const [result] = await pool.query('DELETE FROM gestion_academica WHERE id = ?', [id]);
  return result.affectedRows > 0;
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
