const RolPermiso = require('../models/rolPermisoModel');

module.exports = {
  // Obtener todas las relaciones rol-permisos
  getAll: async (req, res) => {
    try {
      const data = await RolPermiso.getAll();
      res.json(data);
    } catch (error) {
      console.error('Error al obtener rol-permisos:', error);
      res.status(500).json({ error: 'Error al obtener rol-permisos' });
    }
  },

  // Obtener una relación por ID
  getById: async (req, res) => {
    try {
      const { id } = req.params;
      const relation = await RolPermiso.getById(id);

      if (!relation) {
        return res.status(404).json({ error: 'Relación rol-permiso no encontrada' });
      }

      res.json(relation);
    } catch (error) {
      console.error('Error al obtener la relación rol-permiso:', error);
      res.status(500).json({ error: 'Error al obtener la relación rol-permiso' });
    }
  },

  // Asignar un permiso a un rol
  assign: async (req, res) => {
    const { rol_id, permiso_id } = req.body;

    if (!rol_id || !permiso_id) {
      return res.status(400).json({ error: 'Campos requeridos: rol_id, permiso_id' });
    }

    try {
      // Verificar si la relación ya existe
      const exists = await RolPermiso.exists(rol_id, permiso_id);
      if (exists) {
        return res.status(409).json({ error: 'La relación rol-permiso ya existe' });
      }

      const relation = await RolPermiso.create({ rol_id, permiso_id });
      res.status(201).json(relation);
    } catch (error) {
      console.error('Error al asignar permiso al rol:', error);
      res.status(500).json({ error: 'Error al asignar permiso al rol' });
    }
  },

  // Actualizar relación rol-permiso (opcional)
  update: async (req, res) => {
    const { id } = req.params;
    const { rol_id, permiso_id } = req.body;

    if (!rol_id || !permiso_id) {
      return res.status(400).json({ error: 'Campos requeridos: rol_id, permiso_id' });
    }

    try {
      const relation = await RolPermiso.getById(id);
      if (!relation) {
        return res.status(404).json({ error: 'Relación rol-permiso no encontrada' });
      }

      // Verificar duplicados
      const exists = await RolPermiso.exists(rol_id, permiso_id);
      if (exists && (relation.rol_id !== rol_id || relation.permiso_id !== permiso_id)) {
        return res.status(409).json({ error: 'La relación rol-permiso ya existe' });
      }

      const updated = await RolPermiso.update(id, { rol_id, permiso_id });
      res.json(updated);
    } catch (error) {
      console.error('Error al actualizar la relación rol-permiso:', error);
      res.status(500).json({ error: 'Error al actualizar la relación rol-permiso' });
    }
  },

  // Eliminar relación rol-permiso
  remove: async (req, res) => {
    try {
      const { id } = req.params;
      const relation = await RolPermiso.getById(id);

      if (!relation) {
        return res.status(404).json({ error: 'Relación rol-permiso no encontrada' });
      }

      await RolPermiso.delete(id);
      res.json({ message: 'Relación eliminada correctamente' });
    } catch (error) {
      console.error('Error al eliminar la relación rol-permiso:', error);
      res.status(500).json({ error: 'Error al eliminar la relación rol-permiso' });
    }
  },
};
