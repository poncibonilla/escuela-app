//controllers/asignatura.controller.js
const Asignatura = require('../models/asignatura.model');

// Obtener todas las asignaturas (con búsqueda)
const getAllAsignaturas = async (req, res) => {
  try {
    const q = req.query.q || "";
    const asignaturas = await Asignatura.getAllAsignaturas(q);
    res.json(asignaturas);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener asignaturas', detalle: err.message });
  }
};

// Obtener por ID
const getAsignaturaById = async (req, res) => {
  try {
    const id = req.params.id;
    const asignatura = await Asignatura.getAsignaturaById(id);
    if (!asignatura) {
      return res.status(404).json({ error: 'Asignatura no encontrada' });
    }
    res.json(asignatura);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener asignatura', detalle: err.message });
  }
};

// Crear
const createAsignatura = async (req, res) => {
  try {
    const nuevaAsignatura = await Asignatura.createAsignatura(req.body);
    res.status(201).json(nuevaAsignatura);
  } catch (err) {
    res.status(500).json({ error: 'Error al crear asignatura', detalle: err.message });
  }
};

// Actualizar
const updateAsignatura = async (req, res) => {
  try {
    const id = req.params.id;
    const existente = await Asignatura.getAsignaturaById(id);
    if (!existente) {
      return res.status(404).json({ error: 'Asignatura no encontrada' });
    }
    const actualizada = await Asignatura.updateAsignatura(id, req.body);
    res.json(actualizada);
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar asignatura', detalle: err.message });
  }
};

// Eliminar
const deleteAsignatura = async (req, res) => {
  try {
    const id = req.params.id;
    const existente = await Asignatura.getAsignaturaById(id);
    if (!existente) {
      return res.status(404).json({ error: 'Asignatura no encontrada' });
    }
    await Asignatura.deleteAsignatura(id);
    res.json({ mensaje: 'Asignatura eliminada correctamente' });
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar asignatura', detalle: err.message });
  }
};

module.exports = {
  getAllAsignaturas,
  getAsignaturaById,
  createAsignatura,
  updateAsignatura,
  deleteAsignatura
};

