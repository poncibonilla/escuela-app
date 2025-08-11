const { body } = require("express-validator");

const validarPermisos = [
  body("permisos")
    .isArray()
    .withMessage("Los permisos deben ser un array"),

  body("permisos.*")
    .isInt({ min: 1 })
    .withMessage("Cada permiso debe ser un ID numérico válido"),
];

module.exports = validarPermisos;
