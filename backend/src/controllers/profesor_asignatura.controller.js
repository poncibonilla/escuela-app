const { validationResult } = require('express-validator');
const {
  asignarMateriasCursos,
  getAsignacionesByUsuario,
} = require('../models/profesor_asignatura.model');

const asignar = async (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(422).json({ errores: errores.array() });
  }

  const { usuario_id, asignaturas_cursos } = req.body;

  if (!usuario_id || !Array.isArray(asignaturas_cursos)) {
    return res.status(400).json({ error: 'Datos inválidos' });
  }

  try {
    await asignarMateriasCursos(usuario_id, asignaturas_cursos);
    res.status(200).json({ message: 'Asignaciones guardadas correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

const obtenerAsignaciones = async (req, res) => {
  const { usuarioId } = req.params;
  try {
    const asignaciones = await getAsignacionesByUsuario(usuarioId);
    res.json(asignaciones);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

module.exports = {
  asignar,
  obtenerAsignaciones,
};
