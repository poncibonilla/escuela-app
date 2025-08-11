const db = require('../config/db');

// Obtener todos los periodos
exports.getAll = async () => {
  const [rows] = await db.query(`
    SELECT pa.*, g.nombre AS gestion_nombre
    FROM periodo_academico pa
    JOIN gestion_academica g ON pa.gestion_id = g.id
    ORDER BY pa.id DESC
  `);
  return rows;
};

// Obtener un periodo por ID
exports.getById = async (id) => {
  const [rows] = await db.query(`SELECT * FROM periodo_academico WHERE id = ?`, [id]);
  return rows[0];
};

// Crear un nuevo periodo
exports.create = async (data) => {
  const { gestion_id, nombre, fecha_inicio, fecha_fin } = data;
  const [result] = await db.query(
    `INSERT INTO periodo_academico (gestion_id, nombre, fecha_inicio, fecha_fin)
     VALUES (?, ?, ?, ?)`,
    [gestion_id, nombre, fecha_inicio, fecha_fin]
  );
  return { id: result.insertId, ...data };
};

// Actualizar un periodo
exports.update = async (id, data) => {
  const { gestion_id, nombre, fecha_inicio, fecha_fin } = data;
  await db.query(
    `UPDATE periodo_academico
     SET gestion_id = ?, nombre = ?, fecha_inicio = ?, fecha_fin = ?
     WHERE id = ?`,
    [gestion_id, nombre, fecha_inicio, fecha_fin, id]
  );
  return { id, ...data };
};

// Eliminar un periodo
exports.remove = async (id) => {
  await db.query(`DELETE FROM periodo_academico WHERE id = ?`, [id]);
  return true;
};
