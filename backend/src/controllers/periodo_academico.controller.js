const PeriodoAcademico = require('../models/periodo_academico.model');

// Listar todos
exports.getPeriodos = async (req, res) => {
  try {
    const data = await PeriodoAcademico.getAll();
    res.json(data);
  } catch (err) {
    console.error('Error al obtener periodos:', err);
    res.status(500).json({ message: 'Error al obtener periodos académicos' });
  }
};

// Obtener por ID
exports.getPeriodoById = async (req, res) => {
  try {
    const periodo = await PeriodoAcademico.getById(req.params.id);
    if (!periodo) {
      return res.status(404).json({ message: 'Periodo no encontrado' });
    }
    res.json(periodo);
  } catch (err) {
    console.error('Error al obtener periodo:', err);
    res.status(500).json({ message: 'Error al obtener periodo académico' });
  }
};

// Crear
exports.createPeriodo = async (req, res) => {
  try {
    const nuevoPeriodo = await PeriodoAcademico.create(req.body);
    res.status(201).json(nuevoPeriodo);
  } catch (err) {
    console.error('Error al crear periodo:', err);
    res.status(500).json({ message: 'Error al crear periodo académico' });
  }
};

// Actualizar
exports.updatePeriodo = async (req, res) => {
  try {
    const id = req.params.id;
    const existente = await PeriodoAcademico.getById(id);

    if (!existente) {
      return res.status(404).json({ message: 'Periodo no encontrado' });
    }

    const actualizado = await PeriodoAcademico.update(id, req.body);
    res.json(actualizado);
  } catch (err) {
    console.error('Error al actualizar periodo:', err);
    res.status(500).json({ message: 'Error al actualizar periodo académico' });
  }
};

// Eliminar
exports.deletePeriodo = async (req, res) => {
  try {
    const id = req.params.id;
    const existente = await PeriodoAcademico.getById(id);

    if (!existente) {
      return res.status(404).json({ message: 'Periodo no encontrado' });
    }

    await PeriodoAcademico.remove(id);
    res.json({ message: 'Periodo eliminado correctamente' });
  } catch (err) {
    console.error('Error al eliminar periodo:', err);
    res.status(500).json({ message: 'Error al eliminar periodo académico' });
  }
};
