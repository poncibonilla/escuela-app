// verificarPermisos.js
module.exports = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ error: "No autenticado" });
  }

  const rolUsuario = Number(req.user.rol_id || req.user.rol);
  const rolesPermitidos = [2]; // roles permitidos

  if (rolesPermitidos.includes(rolUsuario)) {
    return next();
  }

  return res.status(403).json({ error: "No tienes permiso para realizar esta acción" });
};
