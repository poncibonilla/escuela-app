const { body, param } = require('express-validator');

const permisoValidator = {
  // Validación para crear un permiso
  create: [
    body('nombre')
      .notEmpty().withMessage('El nombre es obligatorio')
      .isString().withMessage('El nombre debe ser un texto')
      .isLength({ max: 100 }).withMessage('El nombre no puede exceder 100 caracteres'),
    body('descripcion')
      .notEmpty().withMessage('La descripción es obligatoria')
      .isString().withMessage('La descripción debe ser un texto')
      .isLength({ max: 255 }).withMessage('La descripción no puede exceder 255 caracteres'),
  ],

  // Validación para actualizar un permiso
  update: [
    param('id')
      .isInt().withMessage('El ID debe ser un número entero'),
    body('nombre')
      .optional()
      .isString().withMessage('El nombre debe ser un texto')
      .isLength({ max: 100 }).withMessage('El nombre no puede exceder 100 caracteres'),
    body('descripcion')
      .optional()
      .isString().withMessage('La descripción debe ser un texto')
      .isLength({ max: 255 }).withMessage('La descripción no puede exceder 255 caracteres'),
  ],

  // Validación para el parámetro ID
  idParam: [
    param('id')
      .isInt().withMessage('El ID debe ser un número entero'),
  ],
};

module.exports = permisoValidator;
