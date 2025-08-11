const { validationResult } = require('express-validator');
const gestionModel = require('../models/gestion_academica.model');

const getAllGestion = async (req, res) => {
  try {
    const gestiones = await gestionModel.getAll();
    res.json(gestiones);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const getGestionById = async (req, res) => {
  const { id } = req.params;
  try {
    const gestion = await gestionModel.getById(id);
    if (!gestion) return res.status(404).json({ error: 'Gestión académica no encontrada' });
    res.json(gestion);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const createGestion = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });

  const { nombre, fecha_inicio, fecha_fin } = req.body;

  try {
    const nuevaGestion = await gestionModel.create({ nombre, fecha_inicio, fecha_fin });
    res.status(201).json(nuevaGestion);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error creando la gestión académica' });
  }
};

const updateGestion = async (req, res) => {
  const { id } = req.params;
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });

  const { nombre, fecha_inicio, fecha_fin } = req.body;

  try {
    const gestionExistente = await gestionModel.getById(id);
    if (!gestionExistente) return res.status(404).json({ error: 'Gestión académica no encontrada' });

    const gestionActualizada = await gestionModel.update(id, { nombre, fecha_inicio, fecha_fin });
    res.json(gestionActualizada);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error actualizando la gestión académica' });
  }
};

const deleteGestion = async (req, res) => {
  const { id } = req.params;
  try {
    const eliminado = await gestionModel.remove(id);
    if (!eliminado) return res.status(404).json({ error: 'Gestión académica no encontrada' });
    res.json({ message: 'Gestión académica eliminada correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error eliminando la gestión académica' });
  }
};

module.exports = {
  getAllGestion,
  getGestionById,
  createGestion,
  updateGestion,
  deleteGestion,
};
