const { body } = require('express-validator');

const validarEstudiante = [
  body('nombre')
    .notEmpty().withMessage('El nombre es obligatorio'),

  body('apellido_paterno')
    .notEmpty().withMessage('El apellido paterno es obligatorio'),

  body('CI')
    .notEmpty().withMessage('El CI es obligatorio'),

  body('fecha_nacimiento')
    .notEmpty().withMessage('La fecha de nacimiento es obligatoria'),

  body('genero')
    .notEmpty().withMessage('El género es obligatorio')
    .isIn(['Masculino', 'Femenino', 'Otro']).withMessage('El género no es válido'),

  body('curso_id')
    .notEmpty().withMessage('El curso es obligatorio'),

  body('modalidad_id')
    .notEmpty().withMessage('La modalidad es obligatoria'),

  body('estado')
    .notEmpty().withMessage('El estado es obligatorio')
    .isIn(['activo', 'inactivo']).withMessage('Estado inválido'),
];

module.exports = validarEstudiante;  