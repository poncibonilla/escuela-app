const { validationResult } = require("express-validator");
const db = require("../config/db");
const Rol = require("../models/rol.model");

exports.listarRoles = async (req, res) => {
  try {
    const roles = await Rol.findAll();
    res.json(roles);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener roles" });
  }
};

exports.crearRol = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });

  try {
    const { nombre, descripcion } = req.body;
    const id = await Rol.create(nombre, descripcion);
    res.status(201).json({ message: "Rol creado", id });
  } catch (err) {
    res.status(500).json({ error: "Error al crear rol" });
  }
};

exports.actualizarRol = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });

  const { id } = req.params;
  const { nombre, descripcion } = req.body;

  try {
    const actualizado = await Rol.update(id, nombre, descripcion);
    if (!actualizado)
      return res.status(404).json({ error: "Rol no encontrado" });

    res.json({ message: "Rol actualizado correctamente" });
  } catch (err) {
    res.status(500).json({ error: "Error al actualizar rol" });
  }
};

// En rolController.js
exports.eliminarRol = async (req, res) => {
  const { id } = req.params;

  const [usuarios] = await db.query("SELECT COUNT(*) as total FROM usuarios WHERE rol_id = ?", [id]);
  if (usuarios[0].total > 0) {
    return res.status(400).json({ error: "No se puede eliminar un rol que está en uso" });
  }

  await Rol.delete(id);
  res.json({ message: "Rol eliminado" });
};