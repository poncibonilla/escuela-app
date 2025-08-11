// src/middlewares/checkRole.js
module.exports = (roles = [], permisos = []) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Usuario no autenticado' });
    }

    // Validar roles si se especifican
    if (roles.length > 0 && !roles.includes(req.user.rol)) {
      return res.status(403).json({ error: 'Acceso denegado: Rol no autorizado' });
    }

    // Validar permisos si se especifican
    if (permisos.length > 0) {
      const tienePermiso = permisos.some((p) => req.user.permisos.includes(p));
      if (!tienePermiso) {
        return res.status(403).json({ error: 'Acceso denegado: Permiso no autorizado' });
      }
    }

    next();
  };
};
