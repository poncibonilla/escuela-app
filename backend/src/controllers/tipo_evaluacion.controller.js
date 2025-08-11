const TipoEvaluacion = require('../models/tipo_evaluacion.model');

const getAll = async (req, res) => {
  try {
    const [rows] = await TipoEvaluacion.getAll();
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener tipos de evaluación' });
  }
};

const getById = async (req, res) => {
  try {
    const [rows] = await TipoEvaluacion.getById(req.params.id);
    if (rows.length === 0) return res.status(404).json({ message: 'Tipo no encontrado' });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener tipo de evaluación' });
  }
};

const create = async (req, res) => {
  try {
    const { codigo, nombre, descripcion, nota_examen, fecha_examen } = req.body;
    const [result] = await TipoEvaluacion.create({ codigo, nombre, descripcion, nota_examen, fecha_examen });
    res.status(201).json({ id: result.insertId, codigo, nombre, descripcion, nota_examen, fecha_examen });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear tipo de evaluación' });
  }
};

const update = async (req, res) => {
  try {
    const id = req.params.id;
    const { codigo, nombre, descripcion, nota_examen, fecha_examen } = req.body;

    const [existing] = await TipoEvaluacion.getById(id);
    if (existing.length === 0) return res.status(404).json({ message: 'Tipo no encontrado' });

    await TipoEvaluacion.update(id, { codigo, nombre, descripcion, nota_examen, fecha_examen });
    res.json({ id, codigo, nombre, descripcion, nota_examen, fecha_examen });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar tipo de evaluación' });
  }
};

const remove = async (req, res) => {
  try {
    const id = req.params.id;
    const [existing] = await TipoEvaluacion.getById(id);
    if (existing.length === 0) return res.status(404).json({ message: 'Tipo no encontrado' });

    await TipoEvaluacion.delete(id);
    res.json({ message: 'Tipo eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar tipo de evaluación' });
  }
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
