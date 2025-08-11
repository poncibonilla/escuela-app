const db = require('../config/db');

const TipoEvaluacion = {
  getAll: () => db.query('SELECT * FROM tipo_evaluacion ORDER BY id'),
  getById: (id) => db.query('SELECT * FROM tipo_evaluacion WHERE id = ?', [id]),
  create: ({ codigo, nombre, descripcion, nota_examen, fecha_examen }) =>
    db.query(
      `INSERT INTO tipo_evaluacion (codigo, nombre, descripcion, nota_examen, fecha_examen)
       VALUES (?, ?, ?, ?, ?)`,
      [codigo, nombre, descripcion, nota_examen, fecha_examen]
    ),
  update: (id, { codigo, nombre, descripcion, nota_examen, fecha_examen }) =>
    db.query(
      `UPDATE tipo_evaluacion SET codigo=?, nombre=?, descripcion=?, nota_examen=?, fecha_examen=?
       WHERE id = ?`,
      [codigo, nombre, descripcion, nota_examen, fecha_examen, id]
    ),
  delete: (id) => db.query('DELETE FROM tipo_evaluacion WHERE id = ?', [id]),
};

module.exports = TipoEvaluacion;
