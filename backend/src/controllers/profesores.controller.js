const { validationResult } = require('express-validator');
const Profesor = require('../models/profesores.model');

// Obtener todos los profesores
const getProfesores = async (req, res) => {
  try {
    const q = req.query.q || "";
    const profesores = await Profesor.getAllProfesores(q);
    res.json(profesores);
  } catch (err) {
    console.error("Error en getProfesores:", err); // <- Esto imprime el error
    res.status(500).json({ error: 'Error al obtener profesores', details: err.message });
  }
};


// Obtener un profesor por ID
const getProfesor = async (req, res) => {
  try {
    const profesor = await Profesor.getProfesorById(req.params.id);
    if (!profesor) {
      return res.status(404).json({ error: 'Profesor no encontrado' });
    }
    res.json(profesor);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener profesor' });
  }
};

// Crear profesor
const createProfesor = async (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(422).json({ errores: errores.array() });
  }

  try {
    await Profesor.createProfesor(req.body);
    res.status(201).json({ mensaje: 'Profesor creado correctamente' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al crear profesor' });
  }
};

// Actualizar profesor
const updateProfesor = async (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(422).json({ errores: errores.array() });
  }

  try {
    const result = await Profesor.updateProfesor(req.params.id, req.body);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Profesor no encontrado para actualizar' });
    }
    res.json({ mensaje: 'Profesor actualizado correctamente' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al actualizar profesor' });
  }
};

// Eliminar profesor
const deleteProfesor = async (req, res) => {
  try {
    const result = await Profesor.deleteProfesor(req.params.id);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Profesor no encontrado para eliminar' });
    }
    res.json({ mensaje: 'Profesor eliminado correctamente' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al eliminar profesor' });
  }
};

module.exports = {
  getProfesores,
  getProfesor,
  createProfesor,
  updateProfesor,
  deleteProfesor
};
