const modalidadModel = require('../models/modalidad.model');

// Obtener todas las modalidades
const getAllModalidades = async (req, res) => {
  try {
    const modalidades = await modalidadModel.getAllModalidades();
    res.json(modalidades);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener modalidades' });
  }
};

// Crear modalidad
const createModalidad = async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;
    await modalidadModel.createModalidad({ nombre, descripcion });
    res.status(201).json({ message: 'Modalidad creada correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al crear modalidad' });
  }
};

// Obtener modalidad por ID
const getModalidadById = async (req, res) => {
  try {
    const { id } = req.params;
    const modalidad = await modalidadModel.getModalidadById(id);
    if (!modalidad) {
      return res.status(404).json({ error: 'Modalidad no encontrada' });
    }
    res.json(modalidad);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener modalidad' });
  }
};

// Actualizar modalidad
const updateModalidad = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion } = req.body;
    const result = await modalidadModel.updateModalidad(id, { nombre, descripcion });
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Modalidad no encontrada' });
    }
    res.json({ message: 'Modalidad actualizada correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al actualizar modalidad' });
  }
};

// Eliminar modalidad
const deleteModalidad = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await modalidadModel.deleteModalidad(id);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Modalidad no encontrada' });
    }
    res.json({ message: 'Modalidad eliminada correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al eliminar modalidad' });
  }
};

module.exports = {
  getAllModalidades,
  createModalidad,
  getModalidadById,
  updateModalidad,
  deleteModalidad,
};
