const express = require("express");
const router = express.Router();
const rolController = require("../controllers/rolController");
const { validarRol } = require("../validators/rolValidator");
const { verifyAuth } = require("../middlewares/authMiddleware");
const { permitirRol } = require("../middlewares/roleMiddleware");

// GET público , Obtener lista de roles (requiere autenticación)
router.get("/", verifyAuth, rolController.listarRoles);

// POST,  Crear un rol solo para Admin (rol_id = 1)
router.post("/", verifyAuth, permitirRol(1), validarRol, rolController.crearRol);

// Actualizar rol (solo admin)
router.put("/:id", verifyAuth, permitirRol(1), validarRol, rolController.actualizarRol);

// Eliminar rol (solo admin)
router.delete("/:id", verifyAuth, permitirRol(1), rolController.eliminarRol);

module.exports = router;
