//validators/asignaturaValidator.js
const { body } = require('express-validator');

const validateAsignatura = [
  body('nombre')
    .notEmpty().withMessage('El nombre es obligatorio')
    .isLength({ min: 2 }).withMessage('El nombre debe tener al menos 2 caracteres'),

  body('descripcion')
    .notEmpty().withMessage('La descripción es obligatoria')
    .isLength({ min: 5 }).withMessage('La descripción debe tener al menos 5 caracteres')
];

module.exports = { validateAsignatura };
