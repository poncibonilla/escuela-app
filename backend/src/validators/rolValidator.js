const { body } = require("express-validator");

exports.validarRol = [
  body("nombre").notEmpty().withMessage("El nombre es obligatorio"),
  body("descripcion").notEmpty().withMessage("La descripción es obligatoria")
];
