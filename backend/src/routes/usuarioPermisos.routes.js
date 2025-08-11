const express = require("express");
const { validationResult } = require("express-validator");
const router = express.Router();

const usuarioPermisoController = require("../controllers/usuarioPermiso.controller");
const { verifyAuth } = require("../middlewares/authMiddleware");
const validarPermisos = require("../validators/usuarioPermiso.validator");

// Asignar permisos a un usuario
router.put(
  "/:id/permisos",
  verifyAuth,
  validarPermisos,  // ✅ Usamos el array sin spread
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ errores: errors.array() });
    }
    next();
  },
  usuarioPermisoController.asignarPermisos
);

// Obtener permisos de un usuario
router.get(
  "/:id/permisos",
  verifyAuth,
  usuarioPermisoController.obtenerPermisosUsuario
);

module.exports = router;
