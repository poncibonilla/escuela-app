const { validationResult } = require('express-validator');
const Curso = require('../models/cursos.model');

// Obtener todos los cursos con asignaturas
const getCursos = async (req, res) => {
  try {
    const cursos = await Curso.getAllCursos();
    return res.status(200).json(cursos);
  } catch (err) {
    console.error("Error en getCursos:", err);
    return res.status(500).json({ error: 'Error al obtener los cursos' });
  }
};

const createCurso = async (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(422).json({ errores: errores.array() });
  }

  const { asignaturas, ...cursoData } = req.body;

  try {
    const nuevoCurso = await Curso.createCurso(cursoData);

    if (!nuevoCurso || !nuevoCurso.id) {
      return res.status(500).json({ error: 'No se pudo crear el curso' });
    }

    if (Array.isArray(asignaturas) && asignaturas.length > 0) {
      await Curso.asignarAsignaturas(nuevoCurso.id, asignaturas);
    }

    return res.status(201).json({
      mensaje: 'Curso creado correctamente',
      id: nuevoCurso.id
    });
  } catch (err) {
    console.error("Error en createCurso:", err);
    return res.status(500).json({ error: 'Error al crear curso' });
  }
};

const updateCurso = async (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(422).json({ errores: errores.array() });
  }

  const { asignaturas, ...cursoData } = req.body;

  try {
    const result = await Curso.updateCurso(req.params.id, cursoData);

    if (!result || result.affectedRows === 0) {
      return res.status(404).json({ error: 'Curso no encontrado para actualizar' });
    }

    if (Array.isArray(asignaturas)) {
      await Curso.asignarAsignaturas(req.params.id, asignaturas);
    }

    return res.status(200).json({ mensaje: 'Curso actualizado correctamente' });
  } catch (err) {
    console.error("Error en updateCurso:", err);
    return res.status(500).json({ error: 'Error al actualizar curso' });
  }
};


// Eliminar curso
const deleteCurso = async (req, res) => {
  try {
    const result = await Curso.deleteCurso(req.params.id);

    if (!result || result.affectedRows === 0) {
      return res.status(404).json({ error: 'Curso no encontrado para eliminar' });
    }

    return res.status(200).json({ mensaje: 'Curso eliminado correctamente' });
  } catch (err) {
    console.error("Error en deleteCurso:", err);
    return res.status(500).json({ error: 'Error al eliminar curso' });
  }
};

// Asignar asignaturas a un curso
const asignarAsignaturas = async (req, res) => {
  const { cursoId } = req.params;
  const { asignaturaIds } = req.body;

  if (!Array.isArray(asignaturaIds) || asignaturaIds.length === 0) {
    return res.status(400).json({ error: 'Debe enviar un arreglo de asignaturaIds válido' });
  }

  try {
    const curso = await Curso.getCursoById(cursoId);
    if (!curso) {
      return res.status(404).json({ error: 'Curso no encontrado' });
    }

    await Curso.asignarAsignaturas(cursoId, asignaturaIds);
    return res.status(200).json({ mensaje: 'Asignaturas asignadas correctamente' });
  } catch (err) {
    console.error('Error en asignarAsignaturas:', err);
    return res.status(500).json({ error: 'Error al asignar asignaturas' });
  }
};

module.exports = {
  getCursos,
  createCurso,
  updateCurso,
  deleteCurso,
  asignarAsignaturas
};
