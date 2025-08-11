const { validationResult } = require('express-validator');
const Estudiante = require('../models/estudiantes.model');

// Controlador corregido para filtrar estudiantes por 'q' (query)
const getEstudiantes = async (req, res) => {
  try {
    const q = req.query.q || ""; 

    const estudiantes = await Estudiante.getAllEstudiantes(q);

    res.json(estudiantes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener estudiantes" });
  }
};


// Obtener un estudiante por ID
const getEstudiante = async (req, res) => {
  try {
    const estudiante = await Estudiante.getEstudianteById(req.params.id);
    if (!estudiante) {
      return res.status(404).json({ error: 'Estudiante no encontrado' });
    }
    res.json(estudiante);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener estudiante' });
  }
};

// Crear estudiante
const createEstudiante = async (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(422).json({ errores: errores.array() });
  }
  try {
    // Normalizar estado a minúscula
    if (req.body.estado) {
      req.body.estado = req.body.estado.toLowerCase();
    }
    await Estudiante.createEstudiante(req.body);
    res.status(201).json({ mensaje: 'Estudiante agregado correctamente' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al agregar estudiante' });
  }
};

// Actualizar estudiante
const updateEstudiante = async (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(422).json({ errores: errores.array() });
  }

  try {
    // Normalizar estado a minúscula
    if (req.body.estado) {
      req.body.estado = req.body.estado.toLowerCase();
    }
    const result = await Estudiante.updateEstudiante(req.params.id, req.body);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Estudiante no encontrado para actualizar' });
    }
    res.json({ mensaje: 'Estudiante actualizado correctamente' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al actualizar estudiante' });
  }
};

// Eliminar estudiante
const deleteEstudiante = async (req, res) => {
  try {
    const result = await Estudiante.deleteEstudiante(req.params.id);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Estudiante no encontrado para eliminar' });
    }
    res.json({ mensaje: 'Estudiante eliminado correctamente' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al eliminar estudiante' });
  }
};

module.exports = {
  getEstudiantes,
  getEstudiante,
  createEstudiante,
  updateEstudiante,
  deleteEstudiante
};
