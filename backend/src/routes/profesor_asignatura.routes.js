const express = require("express");
const router = express.Router();

const { asignar, obtenerAsignaciones } = require("../controllers/profesor_asignatura.controller");

const { validarAsignar, validarUsuarioIdParam } = require("../validators/profesor_asignaturaValidator");

const { validationResult } = require("express-validator");

// Middleware genérico para manejar errores de validación
const validarRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errores: errors.array() });
  }
  next();
};

// POST: Asignar materias y cursos a un profesor
router.post("/profesor_asignatura", validarAsignar, validarRequest, asignar);

// GET: Obtener asignaciones de un profesor por su ID
router.get(
  "/profesor_asignatura/:usuarioId",
  validarUsuarioIdParam,
  validarRequest,
  obtenerAsignaciones
);

module.exports = router;
