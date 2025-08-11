const { body, validationResult } = require('express-validator');

const tipoEvaluacionValidationRules = () => {
  return [
    body('codigo')
      .notEmpty().withMessage('Código es requerido')
      .isLength({ max: 20 }).withMessage('Código máximo 20 caracteres'),
    body('nombre')
      .notEmpty().withMessage('Nombre es requerido')
      .isLength({ max: 100 }).withMessage('Nombre máximo 100 caracteres'),
    body('descripcion')
      .optional()
      .isLength({ max: 255 }).withMessage('Descripción máximo 255 caracteres'),
    body('nota_examen')
      .isFloat({ min: 0, max: 100 }).withMessage('Nota examen debe ser número entre 0 y 100'),
    body('fecha_examen')
      .isISO8601().toDate().withMessage('Fecha examen debe ser una fecha válida'),
  ];
};

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errores: errors.array() });
  }
  next();
};

module.exports = {
  tipoEvaluacionValidationRules,
  validate,
};
