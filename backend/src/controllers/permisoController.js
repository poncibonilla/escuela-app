const Permiso = require('../models/permisoModel');

module.exports = {
  // Obtener todos los permisos
  getAll: async (req, res) => {
    try {
      const permisos = await Permiso.getAll();
      res.json(permisos);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al obtener los permisos' });
    }
  },

  // Obtener un permiso por ID
  getById: async (req, res) => {
    try {
      const { id } = req.params;
      const permiso = await Permiso.getById(id);

      if (!permiso) return res.status(404).json({ error: 'Permiso no encontrado' });

      res.json(permiso);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al obtener el permiso' });
    }
  },

  // Crear un nuevo permiso
  create: async (req, res) => {
    const { nombre, descripcion } = req.body;

    try {
      const exists = await Permiso.exists(nombre);
      if (exists) {
        return res.status(409).json({ error: 'El permiso ya existe' });
      }

      const permiso = await Permiso.create({ nombre, descripcion });
      res.status(201).json(permiso);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al crear el permiso' });
    }
  },

  // Actualizar permiso
  update: async (req, res) => {
    const { id } = req.params;
    const { nombre, descripcion } = req.body;

    try {
      const permiso = await Permiso.getById(id);
      if (!permiso) return res.status(404).json({ error: 'Permiso no encontrado' });

      const updated = await Permiso.update(id, { nombre, descripcion });
      res.json(updated);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al actualizar el permiso' });
    }
  },

  // Eliminar permiso
  remove: async (req, res) => {
    const { id } = req.params;

    try {
      const permiso = await Permiso.getById(id);
      if (!permiso) return res.status(404).json({ error: 'Permiso no encontrado' });

      await Permiso.delete(id);
      res.json({ message: 'Permiso eliminado correctamente' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al eliminar el permiso' });
    }
  },
};
