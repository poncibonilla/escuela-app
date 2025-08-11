const { body } = require('express-validator');

exports.createPeriodoValidator = [
  body('gestion_id')
    .notEmpty().withMessage('La gestión académica es obligatoria')
    .isInt().withMessage('El ID de gestión debe ser un número entero'),
  body('nombre')
    .notEmpty().withMessage('El nombre del periodo es obligatorio')
    .isLength({ max: 100 }).withMessage('Máximo 100 caracteres'),
  body('fecha_inicio')
    .notEmpty().withMessage('La fecha de inicio es obligatoria')
    .isISO8601().withMessage('Formato de fecha inválido'),
  body('fecha_fin')
    .notEmpty().withMessage('La fecha de fin es obligatoria')
    .isISO8601().withMessage('Formato de fecha inválido'),
];
