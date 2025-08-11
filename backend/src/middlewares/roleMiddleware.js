// roleMiddleware.js
exports.permitirRol = (rolesPermitidos) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: "No autenticado" });
    }
    const rolUsuario = Number(req.user.rol_id);
    const roles = Array.isArray(rolesPermitidos)
      ? rolesPermitidos.map(Number)
      : [Number(rolesPermitidos)];

    if (roles.includes(rolUsuario)) {
      return next();
    }
    return res.status(403).json({ error: "No tienes permiso para realizar esta acción" });
  };
};


exports.verifyProfesorRole = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: 'No autorizado' });
  }
  // Permitir rol 1 (Admin) y rol 2 (Profesor)
  if (req.user.rol_id === 2 || req.user.rol_id === 1) {
    return next();
  }
  return res.status(403).json({ message: 'Acceso denegado: solo profesores o administradores' });
};
