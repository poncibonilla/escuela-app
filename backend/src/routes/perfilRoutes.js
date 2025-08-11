const express = require("express");
const router = express.Router();
const { verifyAuth } = require("../middlewares/authMiddleware");
const usuarioController = require("../controllers/usuarioController");

// Perfil del usuario autenticado
router.get("/", verifyAuth, usuarioController.obtenerPerfil);

// Actualizar perfil del usuario autenticado
router.put("/", verifyAuth, usuarioController.actualizarPerfil);

// Cambiar contraseña
router.put("/cambiar-password", verifyAuth, usuarioController.cambiarPassword);

module.exports = router;
