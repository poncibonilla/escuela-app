const UsuarioPermiso = require("../models/usuarioPermiso.model");

 //Asigna una lista de permisos a un usuario.
 
const asignarPermisos = async (req, res) => {
  const { permisos } = req.body;
  const { id } = req.params;

  // Validar que permisos sea un array
  if (!Array.isArray(permisos) || permisos.length === 0) {
    return res
      .status(400)
      .json({
        error:
          "La lista de permisos debe ser un array con al menos un permiso.",
      });
  }

  try {
    // Eliminar permisos previos
    await UsuarioPermiso.deleteByUsuarioId(id);

    // Insertar permisos nuevos
    for (const permisoId of permisos) {
      await UsuarioPermiso.assignPermiso(id, permisoId);
    }

    res.status(200).json({ message: "Permisos actualizados correctamente." });
  } catch (error) {
    console.error("❌ Error al asignar permisos:", error);
    res.status(500).json({ error: "Error interno al actualizar permisos." });
  }
};


 //Obtiene todos los permisos de un usuario.
 
const obtenerPermisosUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const permisos = await UsuarioPermiso.getByUsuarioId(id);

    // ANTES devolvías 404 aquí
    // AHORA devolvemos 200 con array vacío
    return res.status(200).json(permisos || []);
  } catch (error) {
    console.error("❌ Error al obtener permisos:", error);
    res.status(500).json({ error: "Error interno al obtener permisos." });
  }
};

module.exports = {
  asignarPermisos,
  obtenerPermisosUsuario,
};
