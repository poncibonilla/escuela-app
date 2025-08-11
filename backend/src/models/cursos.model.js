const db = require('../config/db');

// Obtener todos los cursos con sus asignaturas
const getAllCursos = async () => {
  const [rows] = await db.execute(`
    SELECT 
      c.id AS curso_id,
      c.nombre AS curso_nombre,
      c.descripcion,
      c.nivel,
      c.paralelo,
      c.turno,
      a.id AS asignatura_id,
      a.nombre AS asignatura_nombre
    FROM curso c
    LEFT JOIN curso_asignaturas ca ON c.id = ca.curso_id
    LEFT JOIN asignatura a ON ca.asignatura_id = a.id
    ORDER BY c.id;
  `);

  // Agrupar resultados para evitar repetición
  const cursos = {};
  rows.forEach(row => {
    if (!cursos[row.curso_id]) {
      cursos[row.curso_id] = {
        id: row.curso_id,
        nombre: row.curso_nombre,
        descripcion: row.descripcion,
        nivel: row.nivel,
        paralelo: row.paralelo,
        turno: row.turno,
        asignaturas: []
      };
    }
    if (row.asignatura_id) {
      cursos[row.curso_id].asignaturas.push({
        id: row.asignatura_id,
        nombre: row.asignatura_nombre
      });
    }
  });

  return Object.values(cursos);
};

// Obtener curso por ID
const getCursoById = async (id) => {
  const [rows] = await db.execute(`
    SELECT 
      c.id AS curso_id,
      c.nombre AS curso_nombre,
      c.descripcion,
      c.nivel,
      c.paralelo,
      c.turno,
      a.id AS asignatura_id,
      a.nombre AS asignatura_nombre
    FROM curso c
    LEFT JOIN curso_asignaturas ca ON c.id = ca.curso_id
    LEFT JOIN asignatura a ON ca.asignatura_id = a.id
    WHERE c.id = ?;
  `, [id]);

  if (rows.length === 0) return null;

  const curso = {
    id: rows[0].curso_id,
    nombre: rows[0].curso_nombre,
    descripcion: rows[0].descripcion,
    nivel: rows[0].nivel,
    paralelo: rows[0].paralelo,
    turno: rows[0].turno,
    asignaturas: []
  };

  rows.forEach(row => {
    if (row.asignatura_id) {
      curso.asignaturas.push({
        id: row.asignatura_id,
        nombre: row.asignatura_nombre
      });
    }
  });

  return curso;
};

// Crear curso
const createCurso = async (curso) => {
  const { nombre, descripcion, nivel, paralelo, turno } = curso;
  const [result] = await db.execute(
    `INSERT INTO curso (nombre, descripcion, nivel, paralelo, turno) VALUES (?, ?, ?, ?, ?)`,
    [nombre, descripcion, nivel, paralelo, turno]
  );
  return { id: result.insertId };
};

// Actualizar curso
const updateCurso = async (id, curso) => {
  const { nombre, descripcion, nivel, paralelo, turno } = curso;
  const [result] = await db.execute(
    `UPDATE curso SET nombre = ?, descripcion = ?, nivel = ?, paralelo = ?, turno = ? WHERE id = ?`,
    [nombre, descripcion, nivel, paralelo, turno, id]
  );
  return result;
};

// Eliminar curso
const deleteCurso = async (id) => {
  const [result] = await db.execute(`DELETE FROM curso WHERE id = ?`, [id]);
  return result;
};

// Asignar asignaturas a un curso
const asignarAsignaturas = async (cursoId, asignaturaIds) => {
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    // Eliminar asignaturas previas
    await connection.execute(`DELETE FROM curso_asignaturas WHERE curso_id = ?`, [cursoId]);

    // Insertar nuevas asignaturas
    const values = asignaturaIds.map(aid => [cursoId, aid]);
    if (values.length > 0) {
      await connection.query(`INSERT INTO curso_asignaturas (curso_id, asignatura_id) VALUES ?`, [values]);
    }

    await connection.commit();
  } catch (err) {
    await connection.rollback();
    throw err;
  } finally {
    connection.release();
  }
};

module.exports = {
  getAllCursos,
  getCursoById,
  createCurso,
  updateCurso,
  deleteCurso,
  asignarAsignaturas
};
