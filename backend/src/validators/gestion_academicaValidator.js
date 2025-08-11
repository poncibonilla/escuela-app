const { body, param } = require('express-validator');

const nombreValidator = body('nombre')
  .trim()
  .notEmpty().withMessage('El nombre es obligatorio')
  .isLength({ min: 4, max: 4 }).withMessage('El nombre debe tener exactamente 4 caracteres')
  .isInt({ min: 1900, max: 2100 }).withMessage('El nombre debe ser un año válido entre 1900 y 2100');

  const fechaInicioValidator = body('fecha_inicio')
  .notEmpty().withMessage('La fecha de inicio es obligatoria')
  .isISO8601().withMessage('La fecha de inicio debe ser una fecha válida');

const fechaFinValidator = body('fecha_fin')
  .notEmpty().withMessage('La fecha de fin es obligatoria')
  .isISO8601().withMessage('La fecha de fin debe ser una fecha válida')
  .custom((value, { req }) => {
    if (new Date(value) <= new Date(req.body.fecha_inicio)) {
      throw new Error('La fecha de fin debe ser posterior a la fecha de inicio');
    }
    return true;
  });

const idParamValidator = param('id')
  .isInt({ gt: 0 }).withMessage('El ID debe ser un número entero positivo');

const createGestionValidators = [
  nombreValidator,
  fechaInicioValidator,
  fechaFinValidator,
];

const updateGestionValidators = [
  idParamValidator,
  ...createGestionValidators,
];

const deleteGestionValidator = [idParamValidator];

const getGestionByIdValidator = [idParamValidator];

module.exports = {
  createGestionValidators,
  updateGestionValidators,
  deleteGestionValidator,
  getGestionByIdValidator,
};
