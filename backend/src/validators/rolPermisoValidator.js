const { body, param } = require('express-validator');

const rolPermisoValidator = {
  assign: [
    body('rol_id')
      .notEmpty().withMessage('El rol_id es requerido')
      .isInt().withMessage('El rol_id debe ser un número entero'),
    body('permiso_id')
      .notEmpty().withMessage('El permiso_id es requerido')
      .isInt().withMessage('El permiso_id debe ser un número entero'),
  ],

  remove: [
    param('id')
      .isInt().withMessage('El ID debe ser un número entero'),
  ],
};

module.exports = rolPermisoValidator;
