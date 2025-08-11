const express = require("express");
const router = express.Router();

const { verifyAuth } = require("../middlewares/authMiddleware");
const { permitirRol } = require("../middlewares/roleMiddleware");

const usuarioController = require("../controllers/usuarioController");
const Usuario = require("../models/usuario.model");

// Todas las rutas requieren autenticación
router.use(verifyAuth);

// Dashboard administrador
router.get("/admin-dashboard", async (req, res) => {
  console.log("ID usuario desde req.user:", req.user.id);
  const user = await Usuario.findById(req.user.id);
  res.json({ message: `Bienvenido, ${user?.nombre}` });
});

// Rutas con roles permitidos

// Admin(1) y Profesor(2) para gestionar estudiantes
router.get("/estudiantes", permitirRol([1, 2]), usuarioController.getUsuariosEstudiantes);

// Admin(1), Profesor(2) para gestionar profesores
router.get("/profesores", permitirRol([1, 2]), usuarioController.getUsuariosProfesores);

// Admin(1), Profesor(2), Secretaria(4) para lista profesores - ejemplo ruta extra
router.get("/usuarios/profesores", permitirRol([2]), usuarioController.getUsuariosProfesores);

// CRUD usuarios - solo Admin(1)
router.get("/", permitirRol([1]), usuarioController.listarUsuarios);
router.get("/:id", permitirRol([1]), usuarioController.obtenerUsuario);
router.post("/", permitirRol([1]), usuarioController.crearUsuario);
router.put("/:id", permitirRol([1]), usuarioController.actualizarUsuario);
router.delete("/:id", permitirRol([1]), usuarioController.eliminarUsuario);

module.exports = router;
